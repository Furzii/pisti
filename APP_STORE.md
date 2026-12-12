# Pişti Kahvesi — App Store paketi

Bu klasör, oyunun iPhone/iPad uygulamasıdır (Capacitor). Xcode projesi `ios/` içinde hazır;
uygulama ikonu, açılış ekranı ve oyun dosyaları (yazı tipleri dahil) içine konmuştur.

## 1. Gerekenler
- Bir Mac + Xcode 16 ya da üstü
- Apple Developer Program üyeliği (yıllık 99 $)
- Node.js 20+ ve CocoaPods (`sudo gem install cocoapods`)

## 2. Derleme (Mac'te)
```
npm install
python3 build-www.py      # yalnızca ../web klasörü de yanındaysa; yoksa atla, www/ zaten hazır
npx cap sync ios
npx cap open ios
```
Xcode'da: **App** hedefi → Signing & Capabilities → Team'ini seç. Bundle Identifier şu an
`com.furzii.pisti` (diğer uygulamalarınla aynı düzende).
Sonra Product → Archive → Distribute App → App Store Connect.

## 3. App Store Connect'e girilecekler
- **Ad:** Pişti Kahvesi
- **Alt başlık:** Canlı online pişti, 2-4 kişi
- **Kategori:** Oyunlar → Kart (ikincil: Masa)
- **Anahtar kelimeler:** pişti,pisti,kart oyunu,batak,okey,101,kahve,online,eşli,türk
- **Destek URL:** https://pisti-kahvesi.vercel.app/support.html
- **Gizlilik politikası URL:** https://pisti-kahvesi.vercel.app/privacy.html
- **Açıklama:**

  Kahvehane masasında gerçek oyuncularla canlı pişti! Şehrini seç, salonuna gir, çiplerini ortaya koy.
  Pişti yaptığında karakterin ayağa kalkar ve kartı ağır çekimde masaya çarpar.

  • 2, 3 ya da 4 kişilik masalar; 4 kişide tekli ya da eşli
  • İstanbul, Ankara, İzmir, Trabzon ve daha fazla şehir sunucusu
  • Çipli salonlar: Mahalle Kahvesi'nden Ağalar Salonu'na
  • Her gün bedava çay parası; her oyunda herkes çip kazanır
  • Masa boşsa botlar oturur, beklemeden oynarsın
  • Arkadaşını bağlantıyla masana çağır
  • Yeni başlayanlar için adım adım “Nasıl oynanır”

  Çipler yalnızca oyun içindir; gerçek paraya çevrilemez. Oyun gerçek parayla kumar içermez.

- **Ekran görüntüleri:** `store/` klasöründe 6 adet 1290×2796 (6,7"/6,9" iPhone) görüntü hazır.
  Bunlar örnek verilerle (uydurma oyuncu adlarıyla) çekildi. iPad için de yayımlayacaksan
  13" iPad görüntüsü ayrıca gerekir.
- **İkon:** `store/icon-1024.png`

## 4. İnceleme (App Review) için notlar
- **Giriş:** “Misafir olarak oyna” ile hesap açmadan girilir; inceleme ekibine bunu yaz.
- **Hesap silme:** Profil → Hesabımı sil (kural 5.1.1(v) için zorunlu, var).
- **Apple ile giriş:** Yalnızca e-posta + misafir girişi olduğu için zorunlu değil. Açarsan
  Supabase'de Apple sağlayıcısını ve Xcode'da “Sign in with Apple” yetkisini eklemen gerekir.
- **Yaş derecelendirme anketi:** “Simulated Gambling” sorusu çipli masalar yüzünden çıkacak;
  dürüstçe işaretle. Bu, yaş sınırını yükseltebilir.
- **Uygulama gizliliği (App Privacy):** Toplanan veriler: e-posta (yalnızca kayıt olanlarda),
  kullanıcı kimliği, takma ad, oyun içi veriler. Reklam/izleme yok (reklam eklersen güncelle).
- **Şifreleme:** Info.plist'te `ITSAppUsesNonExemptEncryption = false` ayarlı.
- **Destek sayfası:** support.html'de iletişim adresi yok; App Store Connect'e kendi destek
  e-postanı gir, istersen sayfaya da ekleyelim.

## 5. Reklam ve çip satışı (kuruldu)
**Ödüllü reklam (AdMob)** — hesabında "Pişti Kahvesi" iOS uygulaması ve "Odullu Cip" ödüllü reklam birimi açıldı.
- Uygulama kimliği: `ca-app-pub-3511772785221578~9185914700` (Info.plist'e yazıldı)
- Reklam birimi: `ca-app-pub-3511772785221578/2511473953`
- Kural: reklam başına 500 çip, günde en fazla 8 reklam (sunucuda sayılır).
- Kendi cihazında denerken gerçek reklamlara tıklama; AdMob → Ayarlar → Test cihazları'na cihazını ekle.
- Uygulama App Store'da yayımlanınca AdMob'da uygulamayı mağaza kaydına bağla ("İnceleme gerekli" uyarısı böyle kalkar).

**Çip paketleri (uygulama içi satın alma)** — App Store Connect'te uygulamayı `com.furzii.pisti` ile açtıktan sonra
Özellikler → Uygulama İçi Satın Almalar altında şu 5 **Tüketilebilir (Consumable)** ürünü ekle; fiyatı sen belirle:

| Ürün kimliği | Çip |
|---|---|
| com.furzii.pisti.cip10k | 10.000 |
| com.furzii.pisti.cip25k | 25.000 |
| com.furzii.pisti.cip100k | 100.000 |
| com.furzii.pisti.cip500k | 500.000 |
| com.furzii.pisti.cip2m | 2.000.000 |

- "Ücretli Uygulamalar" sözleşmesi (banka + vergi) onaylı olmalı, yoksa ürünler uygulamada görünmez.
- Uygulamanın sayısal **Apple ID**'sini (App Store Connect → Uygulama Bilgileri) Supabase → Edge Functions → Secrets'a
  `APPLE_APP_ID` adıyla ekle. Bu olmadan yalnızca test (sandbox) satın almaları kabul edilir, gerçek satın almalar reddedilir.
- Satın almayı yalnızca e-posta ile kayıtlı hesaplar yapabilir (misafir hesabı kaybolabildiği için).
- **Yayından önce mutlaka** bir sandbox test hesabıyla bir paket satın alıp çipin geldiğini doğrula: sunucudaki Apple imza
  doğrulaması gerçek bir satın almayla henüz denenmedi.
- App Privacy beyanında AdMob nedeniyle "Tanımlayıcılar / Kullanım verisi — Üçüncü taraf reklam" ve izleme (ATT) işaretlenmeli.
