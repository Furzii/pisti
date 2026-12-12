# App Store Connect: bahissiz sürümü yeniden incelemeye gönderir.
# GitHub Actions'ta ASC_KEY_P8 secret'ı ile çalışır. Her adım tekrar çalıştırılabilir.
import hashlib, json, os, sys, time, glob
import jwt, requests

KEY_ID = os.environ['ASC_KEY_ID']; ISSUER = os.environ['ASC_ISSUER_ID']
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP = '6846265646'; BUILD = os.environ.get('BUILD_NUMBER', '7'); SUBMIT = os.environ.get('SUBMIT', 'yes') == 'yes'
API = 'https://api.appstoreconnect.apple.com'

def tok():
    now = int(time.time())
    return jwt.encode({'iss': ISSUER, 'iat': now, 'exp': now + 1100, 'aud': 'appstoreconnect-v1'}, KEY, algorithm='ES256', headers={'kid': KEY_ID})

def call(m, path, body=None, ok=(200, 201, 204), quiet=False):
    r = requests.request(m, API + path if path.startswith('/') else path, headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}, data=json.dumps(body) if body is not None else None)
    if r.status_code not in ok:
        if not quiet: print('!!', m, path, r.status_code, r.text[:800])
        return None
    return r.json() if r.text else {}

def log(*a): print('•', *a, flush=True)

# 1) sürüm ve gönderim
ver = call('GET', f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=5')['data']
v = next(x for x in ver if x['attributes']['appStoreState'] not in ('READY_FOR_SALE',))
V = v['id']; log('sürüm', v['attributes']['versionString'], v['attributes']['appStoreState'])

subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP}&filter[platform]=IOS&limit=10')['data']
for s in subs: log('gönderim', s['id'], s['attributes']['state'])
open_sub = next((s for s in subs if s['attributes']['state'] in ('UNRESOLVED_ISSUES', 'READY_FOR_REVIEW')), None)

# 2) eski gönderimi iptal et (içindeki çip paketleriyle birlikte), sonra paketleri sil
if open_sub and SUBMIT:
    r = call('PATCH', f"/v1/reviewSubmissions/{open_sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': open_sub['id'], 'attributes': {'canceled': True}}})
    log('eski gönderim iptal edildi' if r is not None else 'eski gönderim iptal EDİLEMEDİ')
    for _ in range(12):
        st = call('GET', f"/v1/reviewSubmissions/{open_sub['id']}")['data']['attributes']['state']
        if st in ('CANCELING',): time.sleep(5); continue
        log('eski gönderim durumu', st); break
iaps = call('GET', f'/v1/apps/{APP}/inAppPurchasesV2?limit=50')['data']
for i in iaps:
    r = call('DELETE', f"/v2/inAppPurchases/{i['id']}", quiet=True)
    log('paket', i['attributes']['productId'], 'silindi' if r is not None else 'silinemedi (' + i['attributes']['state'] + ')')

# 3) yaş derecelendirmesi: sanal kumar yok
info = [x for x in call('GET', f'/v1/apps/{APP}/appInfos')['data'] if x['attributes'].get('appStoreState') != 'READY_FOR_SALE'][0]
N = 'NONE'
attrs = dict(advertising=True, alcoholTobaccoOrDrugUseOrReferences=N, contests=N, gambling=False, gamblingSimulated=N, gunsOrOtherWeapons=N,
             healthOrWellnessTopics=False, lootBox=False, medicalOrTreatmentInformation=N, messagingAndChat=False, parentalControls=False,
             profanityOrCrudeHumor=N, ageAssurance=False, sexualContentGraphicAndNudity=N, sexualContentOrNudity=N, horrorOrFearThemes=N,
             matureOrSuggestiveThemes=N, unrestrictedWebAccess=False, userGeneratedContent=False, violenceCartoonOrFantasy=N,
             violenceRealisticProlongedGraphicOrSadistic=N, violenceRealistic=N, socialMedia=False, sharedLocation=False, datingAndRelationships=False)
for _ in range(6):
    r = requests.patch(f"{API}/v1/ageRatingDeclarations/{info['id']}", headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'},
                       data=json.dumps({'data': {'type': 'ageRatingDeclarations', 'id': info['id'], 'attributes': attrs}}))
    if r.ok: log('yaş derecelendirmesi güncellendi'); break
    e = r.json()['errors'][0]; print('  ', e.get('detail'))
    import re
    m = re.search(r"attribute '(\w+)'", e.get('detail', ''))
    if m and 'REQUIRED' in e.get('code', ''): attrs[m.group(1)] = False
    else: sys.exit('yaş derecelendirmesi güncellenemedi')

# 4) metinler
DESC = """Kahvehane masasında canlı, online pişti! Şehrini seç, salonuna gir, kartını at. Pişti yaptığında karakterin ayağa kalkar ve kartı ağır çekimde masaya çarpar.

• 2, 3 ya da 4 kişilik masalar; 4 kişide tekli ya da eşli oyun
• İstanbul, Ankara, İzmir, Trabzon, Bursa, Antalya ve daha fazla şehir sunucusu
• Oynadıkça seviye atla, yeni salonların kilidini aç: Mahalle Kahvesi'nden Ağalar Salonu'na
• Her oyunda altın ve tecrübe kazan, liderlik tablosunda yüksel
• Masada boş yer kalırsa botlar oturur, beklemeden oynarsın
• Arkadaşını davet bağlantısıyla masana çağır
• Açılıştaki kapalı kartları alan oyuncu onları görür; kart saymayı seven için
• Yeni başlayanlar için adım adım "Nasıl oynanır" rehberi

Oyunda bahis yoktur: masaya hiçbir şey yatırılmaz. Altınlar oynayarak kazanılan bir puandır, satın alınamaz ve gerçek paraya çevrilemez."""
loc = call('GET', f'/v1/appStoreVersions/{V}/appStoreVersionLocalizations')['data'][0]
call('PATCH', f"/v1/appStoreVersionLocalizations/{loc['id']}", {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id'], 'attributes': {
    'description': DESC, 'promotionalText': 'Şehrini seç, masaya otur, piştiyi ağır çekimde masaya çarp!',
    'keywords': 'pişti,pisti,kart oyunu,iskambil,kahvehane,online,eşli,batak,okey,masa oyunu'}}})
log('açıklama güncellendi')
NOTES = ('Giriş: Açılış ekranında "Misafir olarak oyna" ile hesap açmadan girilir. Bir şehir seçin, "Mahalle Kahvesi" salonuna dokunun; '
         'masada boş yer varsa birkaç saniye içinde botlar oturur (ya da "Botlarla hemen başla"). Hesap silme: sağ üstte profil > Hesabımı sil.\n\n'
         'Önceki gönderimdeki çip/bahis sistemini tamamen kaldırdık: masalara hiçbir şey yatırılmaz, pot yoktur, kaybeden bir şey kaybetmez. '
         '"Altın" yalnızca oynayarak kazanılan bir puandır (liderlik tablosu için); satın alınamaz, harcanmaz, gerçek paraya çevrilemez. '
         'Üst salonlar seviyeyle (XP) açılır. Uygulama içi satın alma yoktur. İsteğe bağlı ödüllü reklam (AdMob) +500 altın puanı verir.')
rd = call('GET', f'/v1/appStoreVersions/{V}/appStoreReviewDetail')['data']
call('PATCH', f"/v1/appStoreReviewDetails/{rd['id']}", {'data': {'type': 'appStoreReviewDetails', 'id': rd['id'], 'attributes': {'notes': NOTES}}})
log('inceleme notu güncellendi')

# 5) ekran görüntüleri
def md5(p): return hashlib.md5(open(p, 'rb').read()).hexdigest()
sets = call('GET', f"/v1/appStoreVersionLocalizations/{loc['id']}/appScreenshotSets?limit=50")['data']
for s in sets:
    t = s['attributes']['screenshotDisplayType']
    folder = 'store/iphone' if 'IPHONE' in t else 'store/ipad' if 'IPAD' in t else None
    log('ekran seti', t, '->', folder)
    if not folder: continue
    for old in call('GET', f"/v1/appScreenshotSets/{s['id']}/appScreenshots?limit=50")['data']:
        call('DELETE', f"/v1/appScreenshots/{old['id']}")
    for p in sorted(glob.glob(folder + '/*.jpg')):
        size = os.path.getsize(p)
        res = call('POST', '/v1/appScreenshots', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(p), 'fileSize': size},
                   'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': s['id']}}}}})['data']
        data = open(p, 'rb').read()
        for op in res['attributes']['uploadOperations']:
            part = data[op['offset']:op['offset'] + op['length']]
            requests.request(op['method'], op['url'], headers={h['name']: h['value'] for h in op['requestHeaders']}, data=part).raise_for_status()
        call('PATCH', f"/v1/appScreenshots/{res['id']}", {'data': {'type': 'appScreenshots', 'id': res['id'], 'attributes': {'uploaded': True, 'sourceFileChecksum': md5(p)}}})
        log('  yüklendi', os.path.basename(p))

# 6) yapı
build = None
for _ in range(60):
    bs = call('GET', f'/v1/builds?filter[app]={APP}&filter[version]={BUILD}&limit=5')['data']
    if bs and bs[0]['attributes']['processingState'] == 'VALID': build = bs[0]; break
    log('yapı', BUILD, 'bekleniyor', bs[0]['attributes']['processingState'] if bs else 'henüz yok'); time.sleep(30)
if not build: sys.exit('yapı hazır değil')
call('PATCH', f'/v1/appStoreVersions/{V}/relationships/build', {'data': {'type': 'builds', 'id': build['id']}})
log('yapı', BUILD, 'sürüme bağlandı')

# 7) ekran görüntülerinin işlenmesini bekle, sonra gönder
for _ in range(30):
    pending = 0
    for s in sets:
        for sc in call('GET', f"/v1/appScreenshotSets/{s['id']}/appScreenshots?limit=50")['data']:
            st = (sc['attributes'].get('assetDeliveryState') or {}).get('state')
            if st != 'COMPLETE': pending += 1
            if st == 'FAILED': print('!! ekran görüntüsü hatası', sc['attributes'].get('assetDeliveryState'))
    if not pending: break
    log('işlenen ekran görüntüsü', pending); time.sleep(10)

if not SUBMIT: log('SUBMIT=no, gönderilmedi'); sys.exit(0)
sub = call('POST', '/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
call('POST', '/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}}, 'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': V}}}}})
r = call('PATCH', f"/v1/reviewSubmissions/{sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}})
log('yeni gönderim', 'gönderildi: ' + r['data']['attributes']['state'] if r else 'GÖNDERİLEMEDİ')
if not r: sys.exit(1)
