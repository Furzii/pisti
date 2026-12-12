import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';

const SB_URL = 'https://ubzntmrhhpnxxqopcsmp.supabase.co';
const SB_KEY = 'sb_publishable_BJCxcutKVXEaULQCxtzLHg_jz1UqcMQ';
const sb = createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const SITE = location.protocol.startsWith('http') ? location.origin : 'https://pisti-kahvesi.vercel.app';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const SUITS = { S: '♠', H: '♥', D: '♦', C: '♣' };
const SUITN = { S: 'maça', H: 'kupa', D: 'karo', C: 'sinek' };
const CR = /^[SHDC](A|[2-9]|10|J|Q|K)$/;
const rk = (c) => c.slice(1), red = (c) => c[0] === 'H' || c[0] === 'D';
const TURN_MS = 25000;
const fmt = (n) => Number(n || 0).toLocaleString('tr-TR');
const lvlOf = (xp) => Math.floor(Math.sqrt((xp || 0) / 100)) + 1;
const ROOMS = [
  { stake: 0, name: 'Mahalle Kahvesi', desc: 'Bedava masa, ısınma turu', r1: '#2f6b4a', r2: '#174a30' },
  { stake: 250, name: 'Çay Ocağı', desc: 'Yeni başlayanlara göre', r1: '#b0652a', r2: '#7a3d12' },
  { stake: 1000, name: 'Esnaf Lokali', desc: 'İşi bilenler burada', r1: '#1f7a8c', r2: '#0f4a5c' },
  { stake: 5000, name: 'Ustalar Masası', desc: 'Kart sayanların yeri', r1: '#7a2d6b', r2: '#451040' },
  { stake: 25000, name: 'Ağalar Salonu', desc: 'Büyük oynayanlara', r1: '#a8841f', r2: '#5c4408' },
];
const EMO = ['Pişti geliyor!', 'Helal olsun', 'Hadi be!', 'Şansa bak', '😂', '😡', '👏', 'Çaylar benden'];

const CITIES = [
  { id: 'istanbul', name: 'İstanbul', plate: '34', c1: '#7a1f2b', c2: '#e0412b', icon: 'mosque' },
  { id: 'ankara', name: 'Ankara', plate: '06', c1: '#2f335c', c2: '#8a7fd1', icon: 'columns' },
  { id: 'izmir', name: 'İzmir', plate: '35', c1: '#0c5f78', c2: '#58c4dd', icon: 'clock' },
  { id: 'trabzon', name: 'Trabzon', plate: '61', c1: '#5b1f3a', c2: '#3a7bd5', icon: 'hills' },
  { id: 'bursa', name: 'Bursa', plate: '16', c1: '#1f5a33', c2: '#7ccf8e', icon: 'mountain' },
  { id: 'antalya', name: 'Antalya', plate: '07', c1: '#a2481a', c2: '#ffb347', icon: 'sun' },
  { id: 'adana', name: 'Adana', plate: '01', c1: '#6e2410', c2: '#ff7a3d', icon: 'sun' },
  { id: 'diyarbakir', name: 'Diyarbakır', plate: '21', c1: '#3d2b1f', c2: '#b68b5a', icon: 'walls' },
  { id: 'eskisehir', name: 'Eskişehir', plate: '26', c1: '#33435a', c2: '#e2bd72', icon: 'columns' },
  { id: 'samsun', name: 'Samsun', plate: '55', c1: '#18466b', c2: '#5aa9e6', icon: 'waves' },
];
const ICONS = {
  mosque: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M10 70V30h3V8l2-6 2 6v22h3v40zM100 70V30h3V8l2-6 2 6v22h3v40zM28 70V48q0-22 32-26q32 4 32 26v22z"/><path fill="#0005" d="M58 22v-8h4v8z"/></svg>',
  columns: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M8 70V60h104v10zM14 60V26h8v34zM34 60V26h8v34zM54 60V26h8v34zM74 60V26h8v34zM94 60V26h8v34zM8 26l52-18 52 18z"/></svg>',
  clock: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M48 70V30h24v40zM44 30l16-18 16 18zM58 12V2h4v10z"/><circle cx="60" cy="42" r="7" fill="#fff4"/></svg>',
  hills: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M0 70L28 30l22 22 26-38 44 56z"/><path fill="#fff3" d="M60 70q10-24 30-30q-10 18-18 30z"/></svg>',
  mountain: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M0 70L50 6l70 64z"/><path fill="#fff6" d="M40 19l10-13 12 11-8 6-6-4z"/></svg>',
  sun: '<svg viewBox="0 0 120 70"><circle cx="78" cy="34" r="20" fill="#fff4"/><path fill="#0004" d="M0 70q30-14 60 0t60 0v0z"/><path fill="#0005" d="M26 70V30q-12-4-16 4q6-12 16-8q-2-12 10-14q-8 8-6 14q12-4 16 6q-10-6-16-2v40z"/></svg>',
  walls: '<svg viewBox="0 0 120 70"><path fill="#0005" d="M0 70V34h10v-8h8v8h12v-8h8v8h12v-8h8v8h12V20h8v-6h8v6h8v14h12v-8h8v8h6v36z"/></svg>',
  waves: '<svg viewBox="0 0 120 70"><path fill="none" stroke="#fff5" stroke-width="5" d="M0 40q15-12 30 0t30 0 30 0 30 0M0 56q15-12 30 0t30 0 30 0 30 0"/></svg>',
};

/* ---------------- ui helpers ---------------- */
function show(id) { $$('.screen').forEach((s) => (s.hidden = s.id !== id)); }
function toast(t, ms = 2600) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), ms); }
function openM(id) { $(id).hidden = false; }
function closeM(id) { $(id).hidden = true; }
document.addEventListener('click', (e) => { const c = e.target.closest('[data-close]'); if (c) c.closest('.modal').hidden = true; });
function segVal(id) { return $(`${id} .on`)?.dataset.v; }
function segBind(id, cb) { $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$(`${id} button`).forEach((x) => x.classList.toggle('on', x === b)); cb && cb(b.dataset.v); }); }
function confirmBox(title, text) {
  return new Promise((res) => {
    $('#cfTitle').textContent = title; $('#cfText').textContent = text; openM('#mConfirm');
    const yes = () => { cleanup(); closeM('#mConfirm'); res(true); };
    const obs = new MutationObserver(() => { if ($('#mConfirm').hidden) { cleanup(); res(false); } });
    const cleanup = () => { $('#cfYes').removeEventListener('click', yes); obs.disconnect(); };
    $('#cfYes').addEventListener('click', yes); obs.observe($('#mConfirm'), { attributes: true });
  });
}
async function api(action, body = {}) {
  const { data, error } = await sb.functions.invoke('pisti', { body: { action, ...body } });
  if (error) {
    let msg = 'Bağlantı sorunu';
    try { const j = await error.context.json(); msg = j.error || msg; } catch { /* not json */ }
    throw new Error(msg);
  }
  if (data?.me) setMe(data.me);
  return data;
}
function setMe(p) {
  if (!me.profile || !p) return;
  Object.assign(me.profile, p);
  $$('.coinN').forEach((e) => (e.textContent = fmt(me.profile.coins)));
  $('#meLvl').textContent = lvlOf(me.profile.xp);
  if (!$('#scrLobby').hidden) renderRooms();
}
async function refreshMe() {
  const { data } = await sb.from('pisti_profiles').select('coins,xp,games,wins,pistis,last_bonus').eq('id', me.uid).maybeSingle();
  if (data) setMe(data);
}

/* ---------------- sound ---------------- */
const sfx = {
  ctx: null, on: store.get('pisti-snd', '1') === '1',
  init() { try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); } catch { /* no audio */ } },
  ok() { return this.on && this.ctx; },
  noise(d) { const c = this.ctx, b = c.createBuffer(1, Math.max(1, (c.sampleRate * d) | 0), c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const n = c.createBufferSource(); n.buffer = b; return n; },
  card() { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, n = this.noise(0.09), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'highpass'; f.frequency.value = 1600; g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09); n.connect(f).connect(g).connect(c.destination); n.start(t); },
  sweep() { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, n = this.noise(0.3), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2500, t + 0.3); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.18, t + 0.08); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); n.connect(f).connect(g).connect(c.destination); n.start(t); },
  whoosh(d) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, n = this.noise(d), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(220, t); f.frequency.exponentialRampToValueAtTime(1400, t + d); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.22, t + d * 0.8); g.gain.exponentialRampToValueAtTime(0.001, t + d); n.connect(f).connect(g).connect(c.destination); n.start(t); },
  rise(d) { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(420, t + d); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.07, t + d * 0.9); g.gain.linearRampToValueAtTime(0.001, t + d); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; o.connect(f).connect(g).connect(c.destination); o.start(t); o.stop(t + d); },
  coin() { if (!this.ok()) return; const c = this.ctx, t = c.currentTime; [1320, 1760, 2090].forEach((fq, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fq; g.gain.setValueAtTime(0.09, t + i * 0.07); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.25); o.connect(g).connect(c.destination); o.start(t + i * 0.07); o.stop(t + i * 0.07 + 0.3); }); },
  win() { if (!this.ok()) return; const c = this.ctx, t = c.currentTime; [523, 659, 784, 1047, 1319].forEach((fq, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fq; g.gain.setValueAtTime(0.12, t + i * 0.11); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.11 + 0.5); o.connect(g).connect(c.destination); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.55); }); },
  ding() { if (!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.4); },
  thud(big) {
    if (!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(big ? 150 : 130, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.4); g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.55); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.6);
    const n = this.noise(0.3), f = c.createBiquadFilter(), g2 = c.createGain(); f.type = 'lowpass'; f.frequency.value = 900; g2.gain.setValueAtTime(0.9, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.3); n.connect(f).connect(g2).connect(c.destination); n.start(t);
    [0.06, 0.11].forEach((d) => { const o2 = c.createOscillator(), g3 = c.createGain(); o2.type = 'triangle'; o2.frequency.value = 2400 + Math.random() * 900; g3.gain.setValueAtTime(0.06, t + d); g3.gain.exponentialRampToValueAtTime(0.001, t + d + 0.12); o2.connect(g3).connect(c.destination); o2.start(t + d); o2.stop(t + d + 0.15); });
  },
};
document.addEventListener('pointerdown', () => sfx.init(), { once: false, passive: true });

/* ================= AUTH ================= */
let me = { uid: null, profile: null, anon: false };
let authSettings = null;
const pendingTable = new URLSearchParams(location.search).get('t');

async function loadAuthSettings() {
  try { const r = await fetch(`${SB_URL}/auth/v1/settings`, { headers: { apikey: SB_KEY } }); authSettings = await r.json(); } catch { authSettings = null; }
  $('#btnApple').hidden = !authSettings?.external?.apple;
}
function authMsg(t, ok) { $('#authMsg').textContent = t; $('#authMsg').classList.toggle('ok', !!ok); }

$('#btnGuest').addEventListener('click', async () => {
  authMsg('Giriş yapılıyor…', true);
  const { error } = await sb.auth.signInAnonymously();
  if (error) authMsg(/disabled/i.test(error.message) ? 'Misafir girişi sunucuda kapalı. E-posta ile devam edebilirsin.' : error.message);
});
$('#btnApple').addEventListener('click', async () => {
  const { error } = await sb.auth.signInWithOAuth({ provider: 'apple', options: { redirectTo: SITE + location.search } });
  if (error) authMsg(error.message);
});
$('#btnEmailShow').addEventListener('click', () => { $('#authMain').hidden = true; $('#authEmail').hidden = false; authMsg(''); $('#emIn').focus(); });
$('#btnBack1').addEventListener('click', () => { $('#authMain').hidden = false; $('#authEmail').hidden = true; authMsg(''); });
$('#authEmail').addEventListener('submit', async (e) => {
  e.preventDefault();
  authMsg('Giriş yapılıyor…', true);
  const { error } = await sb.auth.signInWithPassword({ email: $('#emIn').value.trim(), password: $('#pwIn').value });
  if (error) authMsg(/Invalid login/i.test(error.message) ? 'E-posta ya da şifre yanlış.' : /confirm/i.test(error.message) ? 'Önce e-postandaki onay bağlantısına tıkla.' : error.message);
});
$('#btnSignup').addEventListener('click', async () => {
  const email = $('#emIn').value.trim(), pw = $('#pwIn').value;
  if (!email || pw.length < 6) { authMsg('Geçerli bir e-posta ve en az 6 karakterli şifre gir.'); return; }
  authMsg('Kayıt oluşturuluyor…', true);
  const { data, error } = await sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: SITE } });
  if (error) { authMsg(/registered/i.test(error.message) ? 'Bu e-posta zaten kayıtlı, giriş yap.' : error.message); return; }
  if (!data.session) authMsg('Onay e-postası gönderdik. Bağlantıya tıklayıp geri dön.', true);
});

let booted = false;
sb.auth.onAuthStateChange((ev, session) => {
  if (session?.user && (!me.uid || me.uid !== session.user.id)) { me.uid = session.user.id; me.anon = !!session.user.is_anonymous; me.email = session.user.email; setTimeout(afterLogin, 0); }
  if (ev === 'SIGNED_OUT') { me = { uid: null }; leaveGameLocal(); show('scrAuth'); }
});

async function afterLogin() {
  const { data } = await sb.from('pisti_profiles').select('*').eq('id', me.uid).maybeSingle();
  if (!data) {
    $('#nameIn').value = me.email ? me.email.split('@')[0].slice(0, 16) : 'Misafir' + Math.floor(1000 + Math.random() * 9000);
    show('scrName');
    return;
  }
  me.profile = data;
  enterHome();
}
$('#btnNameOk').addEventListener('click', async () => {
  const name = $('#nameIn').value.trim().slice(0, 16);
  if (!name) { $('#nameMsg').textContent = 'Bir ad yaz.'; return; }
  const { data, error } = await sb.from('pisti_profiles').insert({ id: me.uid, name }).select().single();
  if (error) { $('#nameMsg').textContent = error.message; return; }
  me.profile = data;
  if (store.get('pisti-how', '') !== '1') { store.set('pisti-how', '1'); openM('#mHow'); }
  enterHome();
});
async function enterHome() {
  $('#meName').textContent = me.profile.name; setMe(me.profile);
  presenceJoin();
  if (pendingTable && !enterHome.used) { enterHome.used = true; history.replaceState(null, '', '/'); joinTable(pendingTable); return; }
  goCities();
  // came back while a game was still running? sit back down
  try {
    const { data } = await sb.from('pisti_tables').select('id,state').in('status', ['waiting', 'playing']).filter('state->players', 'cs', JSON.stringify([{ uid: me.uid }])).gt('updated_at', new Date(Date.now() - 10 * 60000).toISOString()).limit(1);
    const t = data?.[0];
    if (t && !t.state.players.find((p) => p.uid === me.uid)?.left && $('#scrGame').hidden) { joinTable(t.id); return; }
  } catch { /* lobby is fine */ }
  if (bonusReady() && !enterHome.bonus) { enterHome.bonus = true; openBonus(); }
}
function bonusReady() { const lb = me.profile?.last_bonus; return !lb || Date.now() - new Date(lb).getTime() > 20 * 3600e3; }
function openBonus() {
  const ok = bonusReady(), lb = me.profile?.last_bonus;
  $('#btnBonus').disabled = !ok;
  $('#btnBonus').textContent = ok ? 'Günlük çay parası: +1.000' : 'Bugünkü çay paranı aldın';
  $('#bonusNote').textContent = ok ? 'Bugünkü çay paran hazır.' : `Yenisi ${Math.max(1, Math.ceil((20 * 3600e3 - (Date.now() - new Date(lb).getTime())) / 3600e3))} saat sonra.`;
  shopInit(); renderShop();
  openM('#mBonus');
}
/* ---------------- shop: rewarded ads and chip packs (iPhone app only) ---------------- */
const NATIVE = !!window.Capacitor?.isNativePlatform?.();
const AD_UNIT = 'ca-app-pub-3511772785221578/2511473953';
const PACKS = [['com.furzii.pisti.cip10k', 10000], ['com.furzii.pisti.cip25k', 25000], ['com.furzii.pisti.cip100k', 100000], ['com.furzii.pisti.cip500k', 500000], ['com.furzii.pisti.cip2m', 2000000]];
const shop = { ready: false, adLeft: 8, products: [], busy: false };
async function shopApi(action, body = {}) {
  const { data, error } = await sb.functions.invoke('pisti-shop', { body: { action, ...body } });
  if (error) { let msg = 'Bağlantı sorunu'; let st = 0; try { st = error.context.status; msg = (await error.context.json()).error || msg; } catch { /* not json */ } const e = new Error(msg); e.status = st; throw e; }
  return data;
}
// a paid purchase whose chips could not be credited (connection dropped) is retried until the server answers
async function creditPurchase(jws) {
  store.set('pisti-pending', jws);
  try { const r = await shopApi('buy', { jws }); store.set('pisti-pending', ''); return r; }
  catch (e) { if (e.status === 409 || e.status === 400) store.set('pisti-pending', ''); throw e; }
}
async function shopInit() {
  if (!NATIVE || shop.ready) return; shop.ready = true;
  const P = window.Capacitor.Plugins;
  try { await P.AdMob.initialize({}); } catch { /* ads unavailable */ }
  try { shop.products = (await P.NativePurchases.getProducts({ productIdentifiers: PACKS.map((p) => p[0]) })).products || []; } catch { /* store unavailable */ }
  try { shop.adLeft = (await shopApi('ad_status')).left; } catch { /* keep default */ }
  const pend = store.get('pisti-pending', '');
  if (pend) { try { const r = await creditPurchase(pend); setMe({ coins: r.coins }); if (r.added) toast(`Yarım kalan satın alman tamamlandı: +${fmt(r.added)} çip`, 5000); } catch { /* next launch */ } }
  renderShop();
}
function renderShop() {
  $('#shopBox').hidden = !NATIVE; if (!NATIVE) return;
  $('#btnAd').textContent = shop.adLeft > 0 ? `Reklam izle: +500 çip (bugün ${shop.adLeft} hak)` : 'Bugünkü reklam hakkın bitti';
  $('#btnAd').disabled = shop.busy || shop.adLeft <= 0;
  $('#packList').innerHTML = PACKS.map(([id, n]) => { const p = shop.products.find((x) => x.identifier === id); return p ? `<button class="pack" data-id="${id}"><i class="coinI"></i><b>${fmt(n)}</b><span>${esc(p.priceString)}</span></button>` : ''; }).join('');
  $('#shopNote').textContent = !shop.products.length ? '' : me.anon ? 'Çip satın almak için önce e-posta ile kayıt ol; misafir hesabı cihaz değişince kaybolur.' : 'Ödeme App Store hesabından alınır.';
}
$('#btnAd').addEventListener('click', async () => {
  if (shop.busy) return; shop.busy = true; renderShop();
  const A = window.Capacitor.Plugins.AdMob;
  try {
    if (!shop.att) { shop.att = true; try { await A.requestTrackingAuthorization(); } catch { /* not needed */ } }
    await A.prepareRewardVideoAd({ adId: AD_UNIT });
    const rw = await A.showRewardVideoAd();
    if (rw) { const r = await shopApi('ad'); setMe({ coins: r.coins }); shop.adLeft = r.left; sfx.coin(); toast(`+${fmt(r.amount)} çip hesabına eklendi`); }
  } catch (e) { toast(e?.status ? e.message : 'Reklam şu an yüklenemedi, biraz sonra tekrar dene'); }
  shop.busy = false; renderShop();
});
$('#packList').addEventListener('click', async (ev) => {
  const b = ev.target.closest('.pack'); if (!b || shop.busy) return;
  if (me.anon) { toast('Çip satın almak için önce e-posta ile kayıt ol.'); return; }
  shop.busy = true; renderShop();
  try {
    const t = await window.Capacitor.Plugins.NativePurchases.purchaseProduct({ productIdentifier: b.dataset.id, quantity: 1, appAccountToken: me.uid });
    if (!t?.jwsRepresentation) throw new Error('Satın alma tamamlanamadı');
    const r = await creditPurchase(t.jwsRepresentation);
    setMe({ coins: r.coins }); sfx.win(); toast(`+${fmt(r.added)} çip hesabına eklendi`);
  } catch (e) { if (!/cancel/i.test(String(e?.message || e))) toast(e?.status ? e.message : 'Satın alma tamamlanamadı. Ödeme alındıysa çiplerin bir sonraki açılışta eklenir.', 5000); }
  shop.busy = false; renderShop();
});
$('#btnCoins1').addEventListener('click', openBonus);
$('#btnCoins2').addEventListener('click', openBonus);
$('#btnBonus').addEventListener('click', async () => {
  $('#btnBonus').disabled = true;
  try { const r = await api('bonus'); setMe({ coins: r.coins, last_bonus: new Date().toISOString() }); sfx.coin(); toast(`+${fmt(r.amount)} çip hesabına eklendi`); closeM('#mBonus'); }
  catch (e) { toast(e.message); me.profile.last_bonus = me.profile.last_bonus || new Date().toISOString(); openBonus(); }
});
$('#btnLeaders').addEventListener('click', async () => {
  $('#leadList').innerHTML = '<li><span>Yükleniyor…</span></li>'; openM('#mLeaders');
  const { data } = await sb.from('pisti_profiles').select('id,name,coins,xp').order('coins', { ascending: false }).limit(20);
  $('#leadList').innerHTML = (data || []).map((p) => `<li class="${p.id === me.uid ? 'me' : ''}"><i class="lvl">${lvlOf(p.xp)}</i><span>${esc(p.name)}</span><b class="coinChip"><i class="coinI"></i><b>${fmt(p.coins)}</b></b></li>`).join('') || '<li><span>Henüz kimse yok</span></li>';
});

/* ---------------- profile ---------------- */
$('#btnProfile').addEventListener('click', async () => {
  const { data } = await sb.from('pisti_profiles').select('*').eq('id', me.uid).maybeSingle();
  if (data) me.profile = data;
  setMe(me.profile);
  const xp = me.profile.xp || 0, L = lvlOf(xp), a = 100 * (L - 1) ** 2, b = 100 * L ** 2;
  $('#pLvl').textContent = L; $('#pLvlT').textContent = `Seviye ${L}`; $('#pXp').style.width = `${Math.round(((xp - a) / (b - a)) * 100)}%`;
  $('#pName').value = me.profile.name;
  $('#pStats').innerHTML = `<div><b>${me.profile.games}</b><small>oyun</small></div><div><b>${me.profile.wins}</b><small>galibiyet</small></div><div><b>${me.profile.pistis}</b><small>pişti</small></div>`;
  $('#pKind').textContent = me.anon ? 'Misafir hesabı: çıkış yaparsan bu hesaba geri dönemezsin.' : me.email ? `Giriş: ${me.email}` : 'Apple hesabıyla giriş yapıldı.';
  openM('#mProfile');
});
$('#btnPSave').addEventListener('click', async () => {
  const name = $('#pName').value.trim().slice(0, 16); if (!name) return;
  const { data, error } = await sb.from('pisti_profiles').update({ name }).eq('id', me.uid).select().single();
  if (error) return toast(error.message);
  Object.assign(me.profile, data); $('#meName').textContent = name; closeM('#mProfile'); toast('Kaydedildi');
});
$('#btnLogout').addEventListener('click', async () => {
  if (me.anon && !(await confirmBox('Çıkış yap', 'Misafir hesabından çıkarsan istatistiklerin kaybolur.'))) return;
  closeM('#mProfile'); await sb.auth.signOut();
});
$('#btnDelete').addEventListener('click', async () => {
  if (!(await confirmBox('Hesabı sil', 'Hesabın ve tüm istatistiklerin kalıcı olarak silinir. Bu geri alınamaz.'))) return;
  try { await api('delete_account'); closeM('#mProfile'); await sb.auth.signOut(); toast('Hesabın silindi'); } catch (e) { toast(e.message); }
});

/* ================= PRESENCE ================= */
let presence = null, onlineBy = {};
let myCity = null;
function presenceJoin() {
  if (presence) return;
  presence = sb.channel('pisti-online', { config: { presence: { key: me.uid } } });
  presence.on('presence', { event: 'sync' }, () => {
    const st = presence.presenceState(); onlineBy = {};
    for (const k in st) { const c = st[k][0]?.city; if (c) onlineBy[c] = (onlineBy[c] || 0) + 1; }
    if (!$('#scrCities').hidden) renderCities();
    if (!$('#scrLobby').hidden) $('#lbOnline').textContent = `${onlineBy[myCity] || 1} kişi çevrimiçi`;
  }).subscribe((s) => { if (s === 'SUBSCRIBED') presence.track({ city: myCity }); });
}
function setCity(c) { myCity = c; if (presence) presence.track({ city: c }).catch(() => {}); }

/* ================= CITIES ================= */
let tableCounts = {};
async function goCities() {
  show('scrCities'); setCity(null); stopLobby();
  renderCities();
  const since = new Date(Date.now() - 30 * 60000).toISOString();
  const { data } = await sb.from('pisti_tables').select('city,status').in('status', ['waiting', 'playing']).gt('updated_at', since);
  tableCounts = {};
  (data || []).forEach((r) => { const t = (tableCounts[r.city] ||= { w: 0, p: 0 }); r.status === 'waiting' ? t.w++ : t.p++; });
  renderCities();
}
function renderCities() {
  $('#cityGrid').innerHTML = CITIES.map((c) => {
    const t = tableCounts[c.id] || { w: 0, p: 0 }, on = onlineBy[c.id] || 0;
    return `<button class="city" data-c="${c.id}" style="--c1:${c.c1};--c2:${c.c2}"><span class="plateNo">${c.plate}</span>${ICONS[c.icon]}<b>${c.name}</b><small>${on} çevrimiçi · ${t.p} masa oyunda${t.w ? ` · ${t.w} bekliyor` : ''}</small></button>`;
  }).join('');
}
$('#cityGrid').addEventListener('click', (e) => { const b = e.target.closest('.city'); if (b) goLobby(b.dataset.c); });
$('#btnHow1').addEventListener('click', () => openM('#mHow'));
$('#btnHow2').addEventListener('click', () => openM('#mHow'));
$('#btnHow3').addEventListener('click', () => { closeM('#mMenu'); openM('#mHow'); });

/* ================= LOBBY ================= */
let lobbyCh = null, lobbyPoll = null, lobbyCity = null;
function stopLobby() { if (lobbyCh) sb.removeChannel(lobbyCh); lobbyCh = null; clearInterval(lobbyPoll); lobbyPoll = null; }
function goLobby(city) {
  stopLobby(); lobbyCity = city; setCity(city);
  const c = CITIES.find((x) => x.id === city);
  $('#lbCity').textContent = c.name; $('#lbPlate').textContent = c.plate; $('#lbOnline').textContent = `${onlineBy[city] || 1} kişi çevrimiçi`;
  show('scrLobby'); renderRooms(); loadTables(); refreshMe();
  let t = 0;
  lobbyCh = sb.channel('lobby-' + city).on('postgres_changes', { event: '*', schema: 'public', table: 'pisti_tables', filter: `city=eq.${city}` }, () => { clearTimeout(t); t = setTimeout(loadTables, 300); }).subscribe();
  lobbyPoll = setInterval(loadTables, 8000);
}
$('#btnBackCities').addEventListener('click', goCities);
function renderRooms() {
  const size = +segVal('#quickSize'), coins = me.profile?.coins || 0;
  $('#roomList').innerHTML = ROOMS.map((r) => {
    const lock = coins < r.stake;
    return `<button class="room${lock ? ' lock' : ''}" data-stake="${r.stake}" style="--r1:${r.r1};--r2:${r.r2}"><b>${r.name}</b><small>${r.desc}</small><span class="fee"><span>Giriş ${r.stake ? `<i class="coinI"></i>${fmt(r.stake)}` : 'bedava'}</span><span>Ödül <i class="coinI"></i>${fmt(r.stake ? r.stake * size : 100)}</span></span><span class="go">${lock ? 'Çip yetmiyor' : 'Oyna'}</span></button>`;
  }).join('');
}
segBind('#quickSize', (v) => { $('#quickTeams').hidden = v !== '4'; renderRooms(); });
segBind('#quickTeams');
let quickBusy = false;
$('#roomList').addEventListener('click', async (e) => {
  const b = e.target.closest('.room'); if (!b || quickBusy) return;
  if (b.classList.contains('lock')) { toast('Bu salon için çipin yetmiyor. Günlük çay paranı al ya da bedava masada oyna.'); return; }
  quickBusy = true; sfx.init();
  const size = +segVal('#quickSize');
  try { const r = await api('quick', { city: lobbyCity, size, stake: +b.dataset.stake, teams: size === 4 && segVal('#quickTeams') === '1' }); openGame(r); } catch (err) { toast(err.message); }
  quickBusy = false;
});
async function loadTables() {
  const since = new Date(Date.now() - 30 * 60000).toISOString();
  const { data, error } = await sb.from('pisti_tables').select('id,name,size,teams,target,stake,status,state').eq('city', lobbyCity).in('status', ['waiting', 'playing']).gt('updated_at', since).order('status', { ascending: false }).order('created_at', { ascending: true }).limit(60);
  if (error) { $('#tableList').innerHTML = `<div class="empty">${esc(error.message)}</div>`; return; }
  if (!data.length) { $('#tableList').innerHTML = '<div class="empty">Şu an açık masa yok. Yukarıdan bir salon seç, hemen başla.</div>'; return; }
  $('#tableList').innerHTML = data.map((t) => {
    const pl = t.state.players || [], wait = t.status === 'waiting';
    return `<div class="tbl"><div class="tn"><b>${esc(t.name)}</b><small>${t.size} kişi · ${t.teams ? 'eşli' : 'tekli'} · ${t.target} puan · ${t.stake ? `<i class="coinI"></i> ${fmt(t.stake)}` : 'bedava'} · ${pl.map((p) => esc(p.name)).join(', ')}</small></div><div class="seats">${Array.from({ length: t.size }, (_, i) => `<i class="${i < pl.length ? 'f' : ''}"></i>`).join('')}</div>${wait ? `<button class="btn pri" data-join="${t.id}">Otur</button>` : '<span class="chip">Oyunda</span>'}</div>`;
  }).join('');
}
$('#tableList').addEventListener('click', (e) => { const b = e.target.closest('[data-join]'); if (b) joinTable(b.dataset.join); });
segBind('#cSize', (v) => { $('#cTeamsRow').hidden = v !== '4'; });
segBind('#cTeams'); segBind('#cTarget'); segBind('#cStake');
$('#btnCreate').addEventListener('click', () => { $('#cName').value = `${me.profile.name} masası`; openM('#mCreate'); });
$('#createForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const size = +segVal('#cSize');
  try {
    const r = await api('create', { city: lobbyCity, title: $('#cName').value.trim(), size, teams: size === 4 && segVal('#cTeams') === '1', target: +segVal('#cTarget'), stake: +segVal('#cStake') });
    closeM('#mCreate'); openGame(r);
  } catch (err) { toast(err.message); }
});
async function joinTable(id) {
  try { const r = await api('join', { tid: id }); openGame(r); } catch (err) { toast(err.message); if ($('#scrLobby').hidden) goCities(); }
}

/* ================= GAME: characters ================= */
const LOOKS = [
  { skin: '#eab58b', hair: '#2a1a12', top: '#d4932a', pants: '#2f2b28', style: 'curly' },
  { skin: '#d69e76', hair: '#b9b1a6', top: '#efe8dc', vest: '#7a2d22', pants: '#3a332d', cap: '#4b4038', style: 'cap', mustache: true, glasses: true },
  { skin: '#f0c29e', hair: '#5a2e1a', top: '#1f7a8c', pants: '#2b2b33', style: 'bun', earrings: true },
  { skin: '#c98d64', hair: '#2b2522', top: '#2c3e66', pants: '#222', style: 'bald', beard: true },
];
const SX = 305, SY = 175, PILE = { x: 400, y: 345 };
const RIG = {
  A: { tx: 205, ty: 78, s: 0.9, m: 1, rest: -30, restK: 1, cs: 1 },
  B: { tx: 595, ty: 78, s: 0.9, m: -1, rest: -30, restK: 1, cs: 1 },
  P: { tx: 400, ty: 30, s: 1.15, m: 1, rest: -25, restK: 1, cs: 1 },
  M: { tx: 400, ty: 330, s: 2, m: 1, rest: 172, restK: 0.5, cs: 0.9 },
};
for (const k in RIG) { const r = RIG[k]; r.lx = 270 + (PILE.x - r.tx) / (r.s * r.m); r.ly = (PILE.y - r.ty) / r.s; }

function sleeveCol(L) { return L.style === 'cap' ? L.top : L.top; }
function hairFront(L) {
  if (L.style === 'cap') return `<path d="M241 112q-2-12 4-18M299 112q2-12-4-18" stroke="${L.hair}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M236 100q2-30 34-32q32 2 36 30z" fill="${L.cap}"/><path d="M296 92q22-2 26 8l-28 4z" fill="#3a312a"/>`;
  if (L.style === 'bun') return `<circle cx="270" cy="72" r="14" fill="${L.hair}"/><path d="M239 118q-6-42 31-44q37 2 31 44q-4-20-31-24q-27 4-31 24z" fill="${L.hair}"/>`;
  if (L.style === 'bald') return `<path d="M241 112q0-8 4-12M299 112q0-8-4-12" stroke="${L.hair}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="262" cy="92" rx="9" ry="5" fill="#fff" opacity=".2"/>`;
  return `<path d="M240 114q-6-40 30-44q36 2 31 42q-5-15-15-20q-12 8-32 6q-8 4-14 16z" fill="${L.hair}"/><g fill="${L.hair}"><circle cx="248" cy="86" r="9"/><circle cx="262" cy="78" r="10"/><circle cx="279" cy="78" r="10"/><circle cx="293" cy="88" r="9"/></g>`;
}
function torsoSVG(L) {
  if (L.vest) return `<path d="M226 420V196q0-36 34-38h20q34 2 34 38v224z" fill="${L.top}"/><path d="M226 420V196q0-34 30-38l10 60v202z" fill="${L.vest}"/><path d="M314 420V196q0-34-30-38l-10 60v202z" fill="${L.vest}"/><circle cx="268" cy="232" r="2.5" fill="#e2bd72"/><circle cx="268" cy="250" r="2.5" fill="#e2bd72"/>`;
  return `<path d="M226 420V196q0-36 34-38h20q34 2 34 38v224z" fill="${L.top}"/><path d="M256 160q14 14 28 0" stroke="#00000033" stroke-width="5" fill="none"/><path d="M232 200h76M232 214h76" stroke="#00000018" stroke-width="3"/>`;
}
function teaSVG(S) { return `<g id="tg${S}"><ellipse cx="168" cy="283" rx="17" ry="4.5" fill="#e9e2d6"/><path d="M159 246q-3 11 4 17q-5 7-2 18h14q3-11-2-18q7-6 4-17z" fill="#ffffff55" stroke="#ffffffaa" stroke-width="1.2"/><path d="M160 252q-1 7 4 11q-5 7-2 16h12q3-9-2-16q5-4 4-11z" fill="#b2400f" opacity=".85"/></g>`; }
function armSVG(S, L) {
  return `<path d="M293 168h24v94q0 9-12 9t-12-9z" fill="${L.top}"/><path d="M293 240h24" stroke="#00000022" stroke-width="3"/><circle cx="${SX}" cy="272" r="12.5" fill="${L.skin}"/><path d="M297 266q8-5 16 0" stroke="#00000030" stroke-width="2" fill="none"/>`;
}
function cardSVG(S) {
  const flip = RIG[S].m < 0 ? `transform="translate(${SX} 301) scale(-1 1) translate(${-SX} -301)"` : '';
  return `<g id="cc${S}" display="none"><rect x="287" y="276" width="36" height="50" rx="4" fill="#fbf8f1" stroke="#00000055"/><g ${flip} font-family="Rubik,sans-serif" text-anchor="middle"><text id="ct${S}" x="${SX}" y="298" font-size="15" font-weight="700">A</text><text id="cs${S}" x="${SX}" y="318" font-size="17">♠</text></g></g>`;
}
function buildFront(S, L) {
  $('#chair' + S).innerHTML = `<g id="ch${S}"><rect x="218" y="88" width="104" height="160" rx="16" fill="#4e2f1b"/><rect x="230" y="100" width="80" height="140" rx="10" fill="#66401f"/><path d="M236 118h68M236 136h68" stroke="#4e2f1b" stroke-width="4"/></g>`;
  const extra = (L.mustache ? `<path d="M255 131q15-9 30 0q-6 7-15 4q-9 3-15-4z" fill="${L.hair}"/>` : '')
    + (L.glasses ? '<g fill="none" stroke="#2b2420" stroke-width="2"><circle cx="259" cy="116" r="8"/><circle cx="281" cy="116" r="8"/><path d="M267 116h6"/></g>' : '')
    + (L.beard ? `<path d="M244 120q2 34 26 38q24-4 26-38q-6 16-26 16q-20 0-26-16z" fill="${L.hair}"/><path d="M257 131q13-6 26 0" stroke="${L.hair}" stroke-width="4" fill="none"/>` : '')
    + (L.earrings ? '<circle cx="241" cy="129" r="2.5" fill="#e2bd72"/><circle cx="299" cy="129" r="2.5" fill="#e2bd72"/>' : '');
  $('#body' + S).innerHTML = `<g id="bd${S}">
    <rect x="228" y="268" width="84" height="160" fill="${L.pants}"/>${torsoSVG(L)}
    <rect x="226" y="262" width="88" height="10" fill="#241a14"/><rect x="262" y="262" width="14" height="10" fill="#c9a45c"/>
    <path d="M230 176q-20 28-15 72h18l5-58z" fill="${L.top}"/>
    <rect x="261" y="136" width="18" height="26" rx="6" fill="${L.skin}"/>
    <circle cx="241" cy="119" r="6" fill="${L.skin}"/><circle cx="299" cy="119" r="6" fill="${L.skin}"/>
    <ellipse cx="270" cy="116" rx="29" ry="33" fill="${L.skin}"/>${hairFront(L)}
    <ellipse class="eye" cx="259" cy="116" rx="3.4" ry="4" fill="#1d1410"/><ellipse class="eye" cx="281" cy="116" rx="3.4" ry="4" fill="#1d1410"/>
    <path id="brow${S}" d="M252 105l11 1M277 106l11-1" stroke="${L.style === 'cap' ? '#7d756c' : L.hair}" stroke-width="3" stroke-linecap="round"/>
    <path d="M270 118q-5 9 1 11" stroke="#00000040" stroke-width="2" fill="none"/>
    <circle cx="252" cy="127" r="5" fill="#e0675a" opacity=".25"/><circle cx="288" cy="127" r="5" fill="#e0675a" opacity=".25"/>
    <path id="mA${S}" d="M261 137q9 6 18 0" stroke="#5a2a1c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path id="mB${S}" d="M259 134q11 16 22 0z" fill="#5a1e16" display="none"/>${extra}</g>`;
  $('#arm' + S).innerHTML = armSVG(S, L);
  $('#cd' + S).innerHTML = cardSVG(S);
  $('#tea' + S).innerHTML = teaSVG(S);
}
function buildBack(L) {
  let hair;
  if (L.style === 'cap') hair = `<path d="M243 128q27 12 54 0v-14q-27 10-54 0z" fill="${L.hair}"/><path d="M236 104q2-34 34-36q32 2 34 36q-34 10-68 0z" fill="${L.cap}"/>`;
  else if (L.style === 'bun') hair = `<ellipse cx="270" cy="112" rx="31" ry="35" fill="${L.hair}"/><circle cx="270" cy="76" r="15" fill="${L.hair}"/><path d="M262 76q8-6 16 0" stroke="#00000030" stroke-width="2" fill="none"/>`;
  else if (L.style === 'bald') hair = `<path d="M242 122q28 16 56 0v10q-28 14-56 0z" fill="${L.hair}"/><ellipse cx="276" cy="96" rx="10" ry="6" fill="#fff" opacity=".18"/>`;
  else hair = `<ellipse cx="270" cy="110" rx="33" ry="35" fill="${L.hair}"/><g fill="${L.hair}"><circle cx="246" cy="88" r="10"/><circle cx="262" cy="78" r="11"/><circle cx="280" cy="78" r="11"/><circle cx="295" cy="90" r="10"/><circle cx="244" cy="128" r="9"/><circle cx="296" cy="128" r="9"/></g>`;
  $('#bodyM').innerHTML = `<g id="bdM">
    <path d="M222 470V196q0-38 38-40h20q38 2 38 40v274z" fill="${L.vest || L.top}"/>
    <path d="M270 164v300" stroke="#00000022" stroke-width="3"/><path d="M236 200q12 20 30 18M304 200q-12 20-30 18" stroke="#00000018" stroke-width="4" fill="none"/>
    <path d="M226 178q-20 30-14 80h18l6-62z" fill="${L.top}"/>
    <rect x="259" y="132" width="22" height="30" rx="7" fill="${L.skin}"/>
    <circle cx="240" cy="118" r="6" fill="${L.skin}"/><circle cx="300" cy="118" r="6" fill="${L.skin}"/>
    <ellipse cx="270" cy="114" rx="30" ry="34" fill="${L.skin}"/>${hair}</g>`;
  $('#armM').innerHTML = armSVG('M', L);
  $('#cdM').innerHTML = cardSVG('M');
  $('#teaM').innerHTML = teaSVG('M');
}

const CH = {}, GR = {}, blinkAt = { A: 900, B: 2100, P: 1500, M: 0 }, tea = { A: 0, B: 0, P: 0, M: 0 };
function bindRig(S) {
  GR[S] = { body: $('#bd' + S), arm: $('#arm' + S), card: $('#cd' + S), cc: $('#cc' + S), chair: $('#ch' + S), mA: $('#mA' + S), mB: $('#mB' + S), eyes: $$(`#bd${S} .eye`), brow: $('#brow' + S), tea: $('#tg' + S) };
  CH[S] = { lift: 0, lean: 0, sc: 1, ang: RIG[S].rest, k: RIG[S].restK, cs: RIG[S].cs, card: false, mouth: 0, chair: 0, brow: 0 };
}
function setHandCard(S, c) { $('#ct' + S).textContent = rk(c); $('#cs' + S).textContent = SUITS[c[0]]; const col = red(c) ? '#c8281e' : '#1b1b1b'; $('#ct' + S).setAttribute('fill', col); $('#cs' + S).setAttribute('fill', col); }
function aim(S, lift, lean, sc = 1) {
  const R = RIG[S], tx = 270 + (R.lx - lean - 270) / sc, ty = 250 + (R.ly + lift - 250) / sc, dx = tx - SX, dy = ty - SY, d = Math.hypot(dx, dy);
  return { ang: (Math.atan2(-dx, dy) * 180) / Math.PI, k: Math.max(0.3, Math.min(2.3, (d - 29) / 97)) };
}
function loop(now) {
  for (const S in GR) {
    const p = CH[S], g = GR[S]; if (!g.body) continue;
    const br = Math.sin(now / 650 + S.charCodeAt(0)) * 1.3 * (p.lift > 5 ? 0 : 1);
    const base = `translate(${p.lean} ${-p.lift + br}) translate(270 250) scale(${p.sc}) translate(-270 -250)`;
    const rot = ` rotate(${p.ang} ${SX} ${SY})`;
    g.body.setAttribute('transform', base);
    g.arm.setAttribute('transform', `${base}${rot} translate(${SX} ${SY}) scale(1 ${p.k}) translate(${-SX} ${-SY})`);
    g.card.setAttribute('transform', `${base}${rot} translate(0 ${97 * (p.k - 1)}) rotate(${-p.ang * 0.85} ${SX} 301) translate(${SX} 301) scale(${p.cs}) translate(${-SX} -301)`);
    if (g.cc) g.cc.setAttribute('display', p.card ? 'inline' : 'none');
    if (g.chair) g.chair.setAttribute('transform', `translate(${p.chair} 0) rotate(${p.chair * 0.4} 270 240)`);
    if (g.mA) { g.mA.setAttribute('display', p.mouth ? 'none' : 'inline'); g.mB.setAttribute('display', p.mouth ? 'inline' : 'none'); }
    if (g.brow) g.brow.setAttribute('transform', `translate(0 ${-p.brow})`);
    if (g.eyes.length) {
      if (now > blinkAt[S] + 130) blinkAt[S] = now + 2200 + Math.random() * 3200;
      const closed = now > blinkAt[S] && now < blinkAt[S] + 130;
      g.eyes.forEach((e) => e.setAttribute('ry', closed ? 0.6 : p.mouth ? 5 : 4));
    }
  }
  for (const T in tea) { const el = $('#tg' + T); if (el) el.setAttribute('transform', `translate(0 ${-tea[T]}) rotate(${tea[T] * 0.6} 168 283)`); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
const E = { io: (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2), out: (t) => 1 - ((1 - t) ** 3), in: (t) => t ** 3, back: (t) => 1 + 2.7 * ((t - 1) ** 3) + 1.7 * ((t - 1) ** 2) };
function tween(ms, fn, ease = E.io) { if (RM) ms = Math.min(ms, 120); return new Promise((res) => { const t0 = performance.now(); const step = (now) => { const t = Math.min(1, (now - t0) / Math.max(1, ms)); fn(ease(t)); if (t < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); }); }
function lerpPose(S, to) { const p = CH[S], from = { ...p }; return (t) => { for (const k in to) p[k] = from[k] + (to[k] - from[k]) * t; }; }

/* ================= GAME: camera ================= */
const scene = $('#scene'), worldSvg = $('#world'), worldOv = $('#worldOv');
let camMode = 'pov', cam = { x: 0, y: 0, w: 800, h: 520 };
function fit(mode) {
  const W = scene.clientWidth || 800, H = scene.clientHeight || 520, A = W / H;
  if (mode === 'pov') {
    if (A >= 800 / 520) { const h = 520, w = h * A; return { x: 400 - w / 2, y: 0, w, h }; }
    if (A >= 1) { const h = 520, w = h * A; return { x: 400 - w / 2, y: 0, w, h }; }
    const w = 560, h = w / A; return { x: 400 - w / 2, y: 600 - h, w, h };
  }
  if (A >= 1200 / 780) { const h = 780, w = h * A; return { x: 400 - w / 2, y: -40, w, h }; }
  if (A >= 1) { const h = 780, w = h * A; return { x: 400 - w / 2, y: -40, w, h }; }
  const w = 700, h = w / A; return { x: 400 - w / 2, y: 760 - h, w, h };
}
function applyCam(c) {
  cam = c;
  worldSvg.setAttribute('viewBox', `${c.x} ${c.y} ${c.w} ${c.h}`);
  const u = (scene.clientWidth || 800) / c.w;
  worldOv.style.left = `${-c.x * u}px`; worldOv.style.top = `${-c.y * u}px`;
  worldOv.style.width = `${800 * u}px`; worldOv.style.height = `${520 * u}px`;
}
new ResizeObserver(() => applyCam(fit(camMode))).observe(scene);
async function camTo(mode, ms) {
  const a = { ...cam }, b = fit(mode); camMode = mode;
  await tween(ms, (t) => applyCam({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t }), E.io);
}

function camPunch() {
  const a = { ...cam }, z = 0.84, b = { w: a.w * z, h: a.h * z, x: PILE.x - (PILE.x - a.x) * z, y: PILE.y - (PILE.y - a.y) * z };
  const mix = (p, q, t) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, w: p.w + (q.w - p.w) * t, h: p.h + (q.h - p.h) * t });
  return tween(80, (t) => applyCam(mix(a, b, t)), E.out).then(() => tween(520, (t) => applyCam(mix(b, a, t)), E.io));
}

/* ================= GAME: table DOM ================= */
const jit = (c) => { let h = 0; for (const ch of c) h = (h * 31 + ch.charCodeAt(0)) % 997; return h; };
const cardHTML = (c, cls = '', st = '', attr = '') => `<div class="card ${red(c) ? 'red' : ''} ${cls}" style="${st}" data-c="${c}" ${attr}><b>${rk(c)}<i>${SUITS[c[0]]}</i></b><span>${'JQK'.includes(rk(c)) ? `<em>${rk(c)}</em>` : SUITS[c[0]]}</span><b class="br">${rk(c)}<i>${SUITS[c[0]]}</i></b></div>`;
const backHTML = (cls = '', st = '') => `<div class="card back ${cls}" style="${st}"></div>`;
const pileStyle = (c, i) => { const h = jit(c + i); return `--r:${(h % 24) - 12}deg;--x:${((h % 7) - 3) * 0.25}cqw;--y:${((h % 5) - 2) * 0.25}cqw`; };
let pileCount = 0;
function renderPile(pile) {
  const start = Math.max(0, pile.length - 8);
  $('#pile').innerHTML = pile.slice(start).map((c, j) => { const i = start + j; return c === 'XX' || !CR.test(c) ? backHTML('', pileStyle('X' + i, i)) : cardHTML(c, '', pileStyle(c, i)); }).join('');
  pileCount = pile.length; updPn();
}
function updPn() { $('#pn').textContent = pileCount ? `yerde ${pileCount}` : 'yer boş'; }
function placeOnPile(c) { $('#pile').insertAdjacentHTML('beforeend', cardHTML(c, 'drop', pileStyle(c, pileCount))); pileCount++; updPn(); }
async function sweepTo(el) {
  const cards = [...$('#pile').children]; if (!cards.length || !el) return;
  const pr = $('#pile').getBoundingClientRect(), sr = el.getBoundingClientRect();
  const dx = sr.left + sr.width / 2 - pr.left, dy = sr.top + sr.height / 2 - pr.top; sfx.sweep();
  await Promise.all(cards.map((c, i) => c.animate([{ translate: '0 0', scale: 1 }, { translate: `${dx}px ${dy}px`, scale: 0.6, opacity: 0.2 }], { duration: RM ? 60 : 450, delay: RM ? 0 : i * 35, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).finished.catch(() => {})));
}
function relPt(el, box) { const r = el.getBoundingClientRect(), o = box.getBoundingClientRect(); return { x: r.left + r.width / 2 - o.left, y: r.top + r.height / 2 - o.top }; }
function makeFly(c, from) {
  const box = $('#screenL'), w = document.createElement('div'); w.className = 'fly'; w.innerHTML = cardHTML(c);
  const fp = relPt(from, box); w.style.cssText = `left:${fp.x}px;top:${fp.y}px`;
  const card = w.firstChild; card.style.cssText = `position:absolute;left:0;top:0;width:${from.offsetWidth}px;font-size:${getComputedStyle(from).fontSize};transform:translate(-50%,-50%)`;
  box.append(w); return { w, fp, rot: getComputedStyle(from).getPropertyValue('--r').trim() || '0deg' };
}
async function flyFromFan(c) {
  const el = $(`#hand [data-c="${c}"]`); if (!el) { placeOnPile(c); sfx.card(); return; }
  const f = makeFly(c, el); el.style.visibility = 'hidden';
  const pp = relPt($('#pile'), $('#screenL')); const pw = ($('#pile .card')?.getBoundingClientRect().width) || worldOv.clientWidth * 0.086;
  const sc = pw / el.offsetWidth;
  await f.w.animate([{ transform: `translate(0,0) rotate(${f.rot}) scale(1)` }, { transform: `translate(${(pp.x - f.fp.x) * 0.5}px,${(pp.y - f.fp.y) * 0.6 - 30}px) rotate(-6deg) scale(${(1 + sc) / 2})`, offset: 0.55 }, { transform: `translate(${pp.x - f.fp.x}px,${pp.y - f.fp.y}px) rotate(${(jit(c) % 24) - 12}deg) scale(${sc})` }], { duration: RM ? 80 : 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished;
  f.w.remove(); placeOnPile(c); sfx.card();
}
async function liftFromFan(c) {
  const el = $(`#hand [data-c="${c}"]`); if (!el) return null;
  const f = makeFly(c, el); el.style.visibility = 'hidden';
  const box = $('#screenL').getBoundingClientRect();
  await f.w.animate([{ transform: `translate(0,0) rotate(${f.rot}) scale(1)` }, { transform: `translate(${box.width * 0.5 - f.fp.x}px,${box.height * 0.55 - f.fp.y}px) rotate(-4deg) scale(1.5)` }], { duration: RM ? 80 : 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).finished;
  return f.w;
}

/* ================= GAME: effects & moves ================= */
function impact(val, S) {
  const fx = $('#fx'), pos = 'left:50%;top:66.35%', C = 'translate(-50%,-50%)';
  const add = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.style.cssText = pos; d.innerHTML = html; fx.append(d); return d; };
  $('#flash').animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: RM ? 60 : 420, easing: 'ease-out' });
  try { navigator.vibrate?.([25, 30, 110]); } catch { /* no haptics */ }
  if (!RM) {
    scene.animate([{ transform: 'none' }, { transform: 'translate(-14px,10px) rotate(-1deg)' }, { transform: 'translate(12px,-9px) rotate(.9deg)' }, { transform: 'translate(-9px,6px) rotate(-.5deg)' }, { transform: 'translate(6px,-3px)' }, { transform: 'translate(-3px,2px)' }, { transform: 'none' }], { duration: 620, easing: 'ease-out' });
    camPunch();
    const b = add('at burst');
    b.animate([{ transform: `${C} scale(.15) rotate(0deg)`, opacity: 1 }, { transform: `${C} scale(1.15) rotate(25deg)`, opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.1,.7,.3,1)' }).finished.then(() => b.remove());
    const cr = add('at crack', '<svg viewBox="0 0 260 100" width="100%" height="100%"><path d="M130 50L62 30l-34-18M130 50l-52 30-44 4M130 50l70-26 36-14M130 50l60 28 46 2M130 50l-8-42M130 50l14 44M62 30l-6 22M190 78l14-18" stroke="#06281a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>');
    cr.animate([{ opacity: 0.8 }, { opacity: 0.8, offset: 0.6 }, { opacity: 0 }], { duration: 2600 }).finished.then(() => cr.remove());
    for (let i = 0; i < 18; i++) {
      const d = add('at dust'), a = Math.PI + Math.random() * Math.PI, r = 8 + Math.random() * 16;
      d.animate([{ translate: '0 0', opacity: 1 }, { translate: `${Math.cos(a) * r}cqw ${Math.sin(a) * r * 0.5}cqw`, opacity: 0, scale: 0.3 }], { duration: 600 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)' }).finished.then(() => d.remove());
    }
    // chips pop out of the table
    for (let i = 0; i < 10; i++) {
      const d = add('at chipFx'), dx = (Math.random() - 0.5) * 44, up = 10 + Math.random() * 14;
      d.animate([{ translate: '0 0', opacity: 1 }, { translate: `${dx * 0.5}cqw ${-up}cqw`, opacity: 1, offset: 0.4, easing: 'ease-in' }, { translate: `${dx}cqw ${4 + Math.random() * 8}cqw`, opacity: 0 }], { duration: 900 + Math.random() * 400, delay: i * 18, easing: 'ease-out', fill: 'backwards' }).finished.then(() => d.remove());
    }
  }
  [0, 130].forEach((dl) => { const ring = add('at ring'); ring.animate([{ transform: `${C} scale(.3)`, opacity: 1 }, { transform: `${C} scale(${dl ? 5 : 3.6})`, opacity: 0 }], { duration: 700, delay: dl, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'backwards' }).finished.then(() => ring.remove()); });
  const stake = G.shown?.st?.stake || 0, per = stake ? Math.round(stake * 0.02) : 10;
  const ft = add('floatT', `+${fmt(per)} çip`);
  ft.animate([{ transform: `${C} translateY(4cqw) scale(.5)`, opacity: 0 }, { transform: `${C} translateY(0) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `${C} translateY(-1cqw)`, opacity: 1, offset: 0.8 }, { transform: `${C} translateY(-4cqw)`, opacity: 0 }], { duration: RM ? 900 : 1700, delay: 350, fill: 'backwards', easing: 'ease-out' }).finished.then(() => ft.remove());
  ft.style.top = '80%';
  const st = document.createElement('div'); st.className = 'stamp'; st.innerHTML = `PİŞTİ!<small>+${val} puan${val === 20 ? ' · Vale piştisi' : ''}</small>`; fx.append(st);
  st.animate([{ transform: `${C} scale(3.4) rotate(-22deg)`, opacity: 0 }, { transform: `${C} scale(.88) rotate(-8deg)`, opacity: 1, offset: 0.16 }, { transform: `${C} scale(1.06) rotate(-8deg)`, opacity: 1, offset: 0.26 }, { transform: `${C} scale(1) rotate(-8deg)`, opacity: 1, offset: 0.34 }, { transform: `${C} scale(1.02) rotate(-8deg)`, opacity: 1, offset: 0.85 }, { transform: 'translate(-50%,-62%) scale(1.05) rotate(-8deg)', opacity: 0 }], { duration: RM ? 900 : 2000, easing: 'ease-out' }).finished.then(() => st.remove());
  $('#pile').animate([{ translate: '0 0', rotate: '0deg' }, { translate: '0 -2.6cqw', rotate: '4deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 340, easing: 'ease-out' });
  for (const T in tea) tween(170, (t) => (tea[T] = 20 * t), E.out).then(() => tween(420, (t) => (tea[T] = 20 * (1 - t)), E.back));
  for (const O of ['A', 'B', 'P']) {
    if (O === S || !GR[O]?.body || !isRigVisible(O)) continue;
    tween(120, lerpPose(O, { lean: -14, lift: 6, mouth: 1, brow: 5 }), E.out).then(() => sleep(550)).then(() => tween(400, lerpPose(O, { lean: 0, lift: 0, brow: 0 }))).then(() => (CH[O].mouth = 0));
  }
  if (S !== 'M' && !RM) $('#hand').animate([{ translate: '0 0' }, { translate: '0 5cqh' }, { translate: '0 0' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.3,1)' });
  sfx.thud(val === 20); setTimeout(() => sfx.coin(), 380);
}
const REACH = { A: { lean: 40, lift: -5, sc: 1 }, B: { lean: 40, lift: -5, sc: 1 }, P: { lean: 0, lift: -6, sc: 1.05 } };
async function playAnim(S, c) {
  const p = CH[S], r = REACH[S]; setHandCard(S, c); p.card = true;
  const tg = aim(S, r.lift, r.lean, r.sc);
  await tween(320, lerpPose(S, { ang: tg.ang, lean: r.lean, lift: r.lift, sc: r.sc, k: tg.k }), E.out);
  p.card = false; placeOnPile(c); sfx.card();
  await tween(300, lerpPose(S, { ang: RIG[S].rest, lean: 0, lift: 0, sc: 1, k: RIG[S].restK }));
}
const PIS = {
  A: { stand: { lift: 40, chair: -14, ang: -60, brow: 3 }, raise: { ang: -150, k: 1, lift: 46, lean: -6 }, slam: { lift: 6, lean: 48, sc: 1 } },
  P: { stand: { lift: 38, ang: -60, brow: 3, sc: 1.02 }, raise: { ang: -158, k: 1, lift: 46, sc: 1.04 }, slam: { lift: 4, lean: 0, sc: 1.16 } },
  M: { stand: { lift: 30, ang: 176, k: 0.7, cs: 1 }, raise: { lift: 38, ang: 186, k: 2.3, cs: 1.15 }, slam: { lift: 6, lean: 0, sc: 0.94, cs: 0.8 } },
};
PIS.B = PIS.A;
async function pistiAnim(S, c, val) {
  const p = CH[S], P = PIS[S]; setHandCard(S, c); p.card = true;
  scene.classList.add('slow'); sfx.whoosh(2.6); sfx.rise(2.7);
  await tween(800, lerpPose(S, P.stand), E.out);
  p.mouth = 1;
  await tween(1400, lerpPose(S, P.raise), E.io);
  await sleep(RM ? 0 : 500);
  const tg = aim(S, P.slam.lift, P.slam.lean, P.slam.sc);
  await tween(150, lerpPose(S, { ...P.slam, ang: tg.ang, k: tg.k }), E.in);
  await sleep(RM ? 0 : 70);   // hit-stop
  scene.classList.remove('slow');
  p.card = false; placeOnPile(c); impact(val, S);
  await sleep(RM ? 200 : 1100);
  await tween(650, lerpPose(S, { lift: 0, lean: 0, sc: 1, ang: RIG[S].rest, k: RIG[S].restK, cs: RIG[S].cs, chair: 0, brow: 0 }));
  p.mouth = 0;
}
// my pişti: the camera rises up behind me, I stand and slam, then back to my eyes
async function myPisti(c, val) {
  const fly = await liftFromFan(c);
  await sleep(RM ? 0 : 200);
  const p = CH.M; setHandCard('M', c); p.card = true; p.ang = 176; p.k = 0.6; p.cs = 1;
  const rigM = $('#rigM'), sl = $('#screenL'), right = $('#myRight');
  const cam1 = camTo('back', 1000);
  await tween(700, (t) => { rigM.setAttribute('opacity', t); sl.style.opacity = 1 - t; right.setAttribute('opacity', 1 - t); if (fly) fly.style.opacity = 1 - t; });
  if (fly) fly.remove();
  await cam1;
  await pistiAnim('M', c, val);
  await sleep(RM ? 0 : 150);
  const cam2 = camTo('pov', 850);
  await tween(650, (t) => { rigM.setAttribute('opacity', 1 - t); sl.style.opacity = t; right.setAttribute('opacity', t); });
  await cam2;
}

/* ================= GAME: client state ================= */
function showBubble(R, text) {
  const el = R === 'M' ? $('#bubM') : $('#bub' + R); if (!el) return;
  el.textContent = text; el.hidden = false; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(el._t); el._t = setTimeout(() => (el.hidden = true), 2400);
}
const emoLast = {};
function onEmo(p) {
  const st = G.shown?.st, i = p?.i | 0; if (!st || !(i >= 0 && i < EMO.length)) return;
  const seat = st.players.findIndex((x) => x.uid === p.u); if (seat < 0) return;
  const now = Date.now(); if (now - (emoLast[seat] || 0) < 1200) return; emoLast[seat] = now;
  showBubble(rigOf(seat), EMO[i]);
}
$('#emoBar').innerHTML = EMO.map((e, i) => `<button data-i="${i}">${e}</button>`).join('');
$('#btnEmo').addEventListener('click', () => ($('#emoBar').hidden = !$('#emoBar').hidden));
$('#emoBar').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || !G.ch) return; $('#emoBar').hidden = true;
  const now = Date.now(); if (now - (emoLast.me || 0) < 1500) return; emoLast.me = now;
  showBubble('M', EMO[+b.dataset.i]);
  try { G.ch.send({ type: 'broadcast', event: 'emo', payload: { u: me.uid, i: +b.dataset.i } }); } catch { /* offline */ }
});
const G = { tid: null, ver: -1, t: null, h: null, mySeat: 0, n: 2, shown: null, Q: [], busy: false, ch: null, poll: null, tick: null, lastDeal: null, peekVer: 0, peek: [], ticked: {}, looks: '' };
function rigOf(seat) {
  const n = G.t?.size || 2, r = (seat - G.mySeat + n) % n;
  if (r === 0) return 'M';
  if (n === 2) return 'P';
  if (n === 3) return r === 1 ? 'B' : 'A';
  return r === 1 ? 'B' : r === 2 ? 'P' : 'A';
}
function seatOfRig(R) { const n = G.t?.size || 2; for (let s = 0; s < n; s++) if (rigOf(s) === R) return s; return -1; }
function isRigVisible(R) { const s = seatOfRig(R); return s >= 0 && !!G.shown?.st?.players?.[s]; }

function setupRigs() {
  const key = `${G.t.size}:${G.mySeat}`; if (G.looks === key) return; G.looks = key;
  for (const R of ['A', 'B', 'P']) { const s = seatOfRig(R); if (s >= 0) { buildFront(R, LOOKS[s % 4]); bindRig(R); } }
  const L = LOOKS[G.mySeat % 4]; buildBack(L); bindRig('M');
  scene.style.setProperty('--mytop', L.top); scene.style.setProperty('--myskin', L.skin);
}
function openGame(r) {
  if (!r?.table) { toast('Masa bulunamadı'); return; }
  stopLobby(); leaveGameLocal(true);
  G.tid = r.table.id; G.ver = -1; G.shown = null; G.Q = []; G.looks = ''; G.lastDeal = null; G.ticked = {};
  G.peekVer = r.hand?.peek_ver || 0; G.waitT0 = null; G.filling = false; G.econ = '';
  show('scrGame'); applyCam(fit('pov'));
  accept(r.table, r.hand);
  G.ch = sb.channel('tbl-' + G.tid)
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'pisti_tables', filter: `id=eq.${G.tid}` }, (pl) => { if (pl.new?.ver > G.ver) fetchView(); })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'pisti_tables', filter: `id=eq.${G.tid}` }, () => tableClosed())
    .on('broadcast', { event: 'emo' }, (m) => onEmo(m.payload))
    .subscribe();
  G.poll = setInterval(async () => {
    const { data } = await sb.from('pisti_tables').select('ver').eq('id', G.tid).maybeSingle();
    if (!data) return tableClosed(); if (data.ver > G.ver) fetchView();
  }, 2500);
  G.tick = setInterval(timerTick, 250);
}
function leaveGameLocal(keepScreen) {
  if (G.ch) sb.removeChannel(G.ch); G.ch = null; clearInterval(G.poll); clearInterval(G.tick); G.poll = G.tick = null;
  G.tid = null; G.Q = []; $('#mEnd').hidden = true; $('#mMenu').hidden = true; $('#waitPanel').hidden = true; $('#emoBar').hidden = true;
  if (!keepScreen && camMode !== 'pov') applyCam(fit('pov'));
}
function tableClosed() { if (!G.tid) return; toast('Masa kapandı'); const c = G.t?.city; leaveGameLocal(); c ? goLobby(c) : goCities(); }
async function fetchView() {
  const tid = G.tid; if (!tid) return;
  const [{ data: t }, { data: h }] = await Promise.all([
    sb.from('pisti_tables').select('id,city,name,size,teams,target,stake,status,ver,state').eq('id', tid).maybeSingle(),
    sb.from('pisti_hands').select('seat,cards,peek,peek_ver,ver').eq('table_id', tid).eq('user_id', me.uid).maybeSingle(),
  ]);
  if (tid !== G.tid) return;
  if (!t) return tableClosed();
  accept(t, h);
}
function accept(t, h) {
  if (!t || t.ver <= G.ver) return;
  if (!t.state.players.some((p) => p.uid === me.uid)) { toast('Masa dağıldı'); const c = t.city; leaveGameLocal(); goLobby(c); return; }
  G.ver = t.ver; G.t = t; G.h = h;
  G.Q.push({ t, st: t.state, h }); if (!G.busy) pump();
}
async function pump() {
  G.busy = true; liveHand();
  while (G.Q.length) {
    const it = G.Q.shift();
    G.mySeat = it.st.players.findIndex((p) => p.uid === me.uid);
    setupRigs();
    const prev = G.shown;
    const a = it.st.last;
    if (!G.Q.length && prev && a && prev.st.phase === 'play' && it.st.round === prev.st.round && a.seq === prev.st.seq + 1 && prev.t.id === it.t.id) {
      try { await transition(prev, it); } catch (e) { console.error(e); if (camMode !== 'pov') { applyCam(fit('pov')); $('#screenL').style.opacity = 1; $('#rigM').setAttribute('opacity', 0); $('#myRight').setAttribute('opacity', 1); } }
    }
    G.shown = it; render(it);
  }
  G.busy = false; liveHand();
}
async function transition(prev, it) {
  const a = it.st.last, S = rigOf(a.seat), mine = S === 'M', nm = it.st.players[a.seat]?.name || '';
  setStatus(a.pisti ? `${mine ? 'Sen' : nm} PİŞTİ yapıyor!` : `${mine ? 'Sen' : nm} kart attı`);
  if (mine) {
    $('#hand').classList.remove('live');
    if (a.pisti) { await myPisti(a.card, a.pisti); const b = it.st.players.findIndex((p) => p.bot); if (b >= 0) showBubble(rigOf(b), EMO[a.seq % 2 ? 2 : 3]); } else await flyFromFan(a.card);
  } else {
    renderFan(S, (prev.st.hand?.[a.seat] || 1) - 1);
    if (a.pisti) { await pistiAnim(S, a.card, a.pisti); if (it.st.players[a.seat]?.bot) showBubble(S, a.seq % 2 ? '😎' : EMO[0].replace(' geliyor', '')); } else await playAnim(S, a.card);
  }
  const target = (seat) => (rigOf(seat) === 'M' ? $('#stashM') : $('#plate' + rigOf(seat)));
  if (a.cap) { await sleep(a.pisti ? 150 : 300); await sweepTo(target(a.seat)); }
  else if (it.st.phase !== 'play' && it.st.leftover && it.st.lastCap >= 0) { await sleep(450); await sweepTo(target(it.st.lastCap)); }
}

/* ================= GAME: render ================= */
const unitOf = (st, seat) => (st.teams ? seat % 2 : seat);
const unitName = (st, u) => (st.teams ? `${st.players.filter((_, i) => i % 2 === u).map((p) => p.name).join(' & ')}` : st.players[u]?.name || '');
function render(it) {
  const st = it.st, h = it.h, n = it.t.size;
  // rigs visible only for seated players
  for (const R of ['A', 'B', 'P']) {
    const s = seatOfRig(R), vis = s >= 0 && !!st.players[s];
    $('#rig' + R).style.display = $('#rig' + R + '2').style.display = vis ? '' : 'none';
    const pl = $('#plate' + R); pl.hidden = !vis; $('#fan' + R).hidden = !vis;
    if (!vis) continue;
    const p = st.players[s];
    pl.querySelector('b').textContent = p.name + (p.bot ? ' 🤖' : '');
    pl.querySelector('small').textContent = st.phase === 'waiting' ? 'hazır' : `${st.capn?.[s] || 0} kart${st.pis?.[s]?.length ? ` · ${st.pis[s].length} pişti` : ''}${p.left ? ' · ayrıldı' : ''}`;
    pl.className = `at plate${st.teams ? ` t${s % 2}` : ''}${st.phase === 'play' && st.turn === s ? ' turn' : ''}${p.left ? ' gone' : ''}`;
    renderFan(R, st.phase === 'play' ? st.hand?.[s] || 0 : 0);
  }
  // scores
  if (st.scores?.length) {
    const U = st.teams ? 2 : n, myU = unitOf(st, G.mySeat);
    $('#scores').innerHTML = Array.from({ length: U }, (_, u) => `<span class="sc${u === myU ? ' mine' : ''}">${st.teams ? `<i class="dot" style="background:${u ? '#1f7a8c' : '#c0392b'}"></i>` : ''}${esc(u === myU && !st.teams ? 'Sen' : unitName(st, u))}<b>${st.scores[u]}</b></span>`).join('') + `<span class="sc">hedef <b>${st.target}</b></span><span class="sc pot"><i class="coinI"></i><b>${fmt(st.stake ? st.stake * st.size : 100)}</b></span>`;
  } else $('#scores').innerHTML = `<span class="sc">${esc(it.t.name)}</span>`;
  const dk = st.deckN ? [0, 1, 2].slice(0, Math.min(3, Math.ceil(st.deckN / 8))).map((i) => backHTML('', `--i:${i}`)).join('') + `<em>${st.deckN}</em>` : '';
  $('#deck').innerHTML = st.phase === 'play' ? dk : '';
  renderPile(st.phase === 'waiting' ? [] : st.pile || []);
  const myCap = st.capn?.[G.mySeat] || 0, myPis = st.pis?.[G.mySeat]?.length || 0;
  $('#stashM').innerHTML = myCap ? Array.from({ length: Math.min(4, Math.ceil(myCap / 6)) }, (_, i) => backHTML('', `--i:${i}`)).join('') : '';
  $('#myLbl').textContent = st.phase === 'waiting' ? me.profile.name : `Aldığın: ${myCap} kart${myPis ? ` · ${myPis} pişti` : ''}`;
  const dealt = st.dealSeq !== G.lastDeal; G.lastDeal = st.dealSeq;
  renderHand(h?.cards || [], dealt && st.phase === 'play');
  // peek: the face-down cards I captured
  G.peek = h?.peek?.filter((c) => CR.test(c)) || [];
  $('#btnPeek').hidden = !G.peek.length || st.phase !== 'play';
  if (h && h.peek_ver > G.peekVer && G.peek.length) { G.peekVer = h.peek_ver; showPeek(); }
  else if (h) G.peekVer = Math.max(G.peekVer, h.peek_ver);
  // status
  if (st.phase === 'play') setStatus(st.turn === G.mySeat ? 'Sıra sende, elinden bir kart seç' : `${st.players[st.turn]?.name || ''} düşünüyor…`);
  else if (st.phase === 'waiting') setStatus('');
  else setStatus('El bitti');
  if (st.phase === 'play' && st.turn === G.mySeat && G.prevTurn !== `${st.seq}`) { G.prevTurn = `${st.seq}`; sfx.ding(); }
  const ek = `${st.games || 0}:${st.phase === 'over'}`;
  if (G.econ !== ek) { if (G.econ) refreshMe(); G.econ = ek; }
  renderWait(it); renderEnd(it);
}
function renderFan(R, cnt) { const m = Math.max(0, cnt); $('#fan' + R).innerHTML = Array.from({ length: m }, (_, i) => backHTML('', `--r:${(i - (m - 1) / 2) * 11}deg`)).join(''); }
function renderHand(cards, dealt) {
  const n = cards.length;
  $('#hand').innerHTML = cards.map((c, i) => { const o = i - (n - 1) / 2; return cardHTML(c, dealt ? 'deal' : '', `--x:calc(var(--fw)*${(o * 0.72).toFixed(3)});--y:calc(var(--fw)*${(o * o * 0.08 + 0.32).toFixed(3)});--r:${o * 8}deg;--i:${i}`, `tabindex="0" role="button" aria-label="${rk(c)} ${SUITN[c[0]]}"`); }).join('');
  liveHand();
}
function liveHand() { const st = G.shown?.st; $('#hand').classList.toggle('live', !G.busy && !G.sending && !!st && st.phase === 'play' && st.turn === G.mySeat); }
function setStatus(t) { $('#status').textContent = t; }
function showPeek() {
  if (!G.peek.length) return;
  $('#peekCards').innerHTML = G.peek.map((c) => cardHTML(c)).join('');
  $('#peekBox').hidden = false; clearTimeout(showPeek.t); showPeek.t = setTimeout(() => ($('#peekBox').hidden = true), 6000);
}
$('#peekBox').addEventListener('click', () => ($('#peekBox').hidden = true));
$('#btnPeek').addEventListener('click', showPeek);
function renderWait(it) {
  const st = it.st, wp = $('#waitPanel');
  if (st.phase !== 'waiting') { wp.hidden = true; G.waitT0 = null; G.filling = false; return; }
  wp.hidden = false; if (!G.waitT0) G.waitT0 = Date.now();
  $('#wTitle').textContent = it.t.name;
  $('#wInfo').textContent = `${it.t.size} kişi · ${it.t.teams ? 'eşli' : 'herkes kendine'} · ${it.t.target} puan · giriş ${st.stake ? fmt(st.stake) + ' çip' : 'bedava'} · ödül ${fmt(st.stake ? st.stake * st.size : 100)} çip`;
  $('#wPlayers').innerHTML = Array.from({ length: it.t.size }, (_, i) => { const p = st.players[i]; return p ? `<li><span>${esc(p.name)}${p.bot ? ' 🤖' : ''}${p.uid === me.uid ? ' (sen)' : ''}</span><span>${it.t.teams ? (i % 2 ? 'Mavi takım' : 'Kırmızı takım') : ''}</span></li>` : '<li class="emptyS">Boş sandalye</li>'; }).join('');
}
function renderEnd(it) {
  const st = it.st, box = $('#mEnd');
  if (st.phase !== 'roundEnd' && st.phase !== 'over') { box.hidden = true; return; }
  const sum = st.sum; if (!sum) { box.hidden = true; return; }
  const n = st.players.length, cols = st.players.map((p, i) => i);
  const head = `<tr><th></th>${cols.map((i) => `<th>${esc(i === G.mySeat ? 'Sen' : st.players[i].name)}</th>`).join('')}</tr>`;
  const row = (l, f, cls = '') => `<tr class="${cls}"><td>${l}</td>${cols.map((i) => `<td>${f(sum.rows[i], i)}</td>`).join('')}</tr>`;
  let html = head + row('Alınan kart', (r) => r.cards) + row('Aslar', (r) => r.aces) + row('Valeler', (r) => r.jacks) + row('Sinek 2', (r) => r.c2) + row('Karo 10', (r) => r.d10) + row('Piştiler', (r) => `${r.pis}${r.pn ? ` (${r.pn})` : ''}`);
  const U = st.teams ? 2 : n;
  const uhead = `<tr><th></th>${Array.from({ length: U }, (_, u) => `<th>${esc(st.teams ? (u ? 'Mavi' : 'Kırmızı') : u === G.mySeat ? 'Sen' : st.players[u].name)}</th>`).join('')}</tr>`;
  const urow = (l, f, cls = '') => `<tr class="${cls}"><td>${l}</td>${Array.from({ length: U }, (_, u) => `<td>${f(u)}</td>`).join('')}</tr>`;
  html += (st.teams ? uhead : '') + urow('Kart çoğunluğu', (u) => (sum.maj === u ? 3 : 0)) + urow('Bu el', (u) => sum.utotal[u], 'tot') + urow('Toplam', (u) => st.scores[u], 'tot');
  $('#sumTbl').innerHTML = html;
  const over = st.phase === 'over', myU = unitOf(st, G.mySeat);
  const pay = over && st.pay ? st.pay[G.mySeat] : null;
  $('#payBox').hidden = !pay;
  if (pay) {
    $('#payN').textContent = `+${fmt(pay.coins)} çip`;
    $('#payS').textContent = `${pay.win ? 'Ödül + çay parası' : 'Çay parası'}${pay.pn ? ` + ${pay.pn} pişti bonusu` : ''} · +${pay.xp} XP`;
    if (G.celebrated !== `${it.t.id}:${st.games}`) { G.celebrated = `${it.t.id}:${st.games}`; sfx.coin(); if (pay.win) { sfx.win(); confetti(); } }
  }
  $('#endTitle').textContent = over ? (st.winner === myU ? (st.teams ? 'Takımınız kazandı! 🎉' : 'Kazandın! 🎉') : `${st.teams ? (st.winner ? 'Mavi takım' : 'Kırmızı takım') : st.players[st.winner].name} kazandı`) : `${st.round}. el bitti`;
  const ready = st.ready || [], meReady = ready.includes(G.mySeat);
  const waiting = st.players.filter((p, i) => !p.left && !p.bot && !ready.includes(i)).map((p) => p.name);
  $('#endNote').textContent = over ? (meReady ? (waiting.length ? `Rövanş için bekleniyor: ${waiting.join(', ')}` : 'Yeni oyun kuruluyor…') : `Aynı masada rövanş? ${st.stake ? `Giriş ${fmt(st.stake)} çip.` : ''}`) : meReady ? `Bekleniyor: ${waiting.join(', ')}` : 'Herkes hazır olunca ya da süre dolunca yeni el dağıtılır.';
  $('#btnReady').textContent = over ? 'Rövanş' : 'Hazırım';
  $('#btnReady').disabled = meReady;
  $('#btnEndLobby').hidden = !over;
  box.hidden = false;
}
function confetti() {
  if (RM) return;
  const cols = ['#ffd35a', '#e0412b', '#2b8c5d', '#fff', '#1f7a8c'];
  for (let i = 0; i < 60; i++) {
    const d = document.createElement('div'); d.className = 'confetti'; d.style.left = `${Math.random() * 100}vw`; d.style.background = cols[i % cols.length]; document.body.append(d);
    d.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translate(${(Math.random() - 0.5) * 30}vw,110vh) rotate(${720 * (Math.random() - 0.5) * 2}deg)` }], { duration: 1800 + Math.random() * 1600, delay: Math.random() * 500, easing: 'cubic-bezier(.3,.2,.6,1)' }).finished.then(() => d.remove());
  }
}
function timerTick() {
  const st = G.shown?.st; if (!st) return;
  const now = Date.now();
  const pct = st.deadline ? Math.max(0, Math.min(1, (st.deadline - now) / TURN_MS)) : 0;
  const myTurn = st.phase === 'play' && st.turn === G.mySeat && !G.busy;
  $('#myTimer').classList.toggle('on', myTurn);
  $('#myTimer i').style.transform = `scaleX(${pct})`;
  for (const R of ['A', 'B', 'P']) $('#plate' + R).style.setProperty('--p', pct);
  if (st.phase === 'roundEnd' && !$('#mEnd').hidden) { const s = Math.max(0, Math.ceil((st.deadline - now) / 1000)); if (!st.ready?.includes(G.mySeat)) $('#btnReady').textContent = `Hazırım (${s})`; }
  if (st.phase === 'over' && !$('#mEnd').hidden && st.deadline && !st.ready?.includes(G.mySeat)) $('#btnReady').textContent = `Rövanş (${Math.max(0, Math.ceil((st.deadline - now) / 1000))})`;
  // nudge the server when a timer has run out (it double-checks the clock)
  if (st.phase === 'waiting') {
    const left = Math.ceil((7000 - (now - (G.waitT0 || now))) / 1000), room = st.size - st.players.length;
    $('#wAuto').textContent = st.auto ? (left > 0 ? `Oyuncu aranıyor… ${left} sn sonra boş ${room > 1 ? 'yerlere botlar' : 'yere bot'} oturacak` : 'Botlar oturuyor…') : 'Arkadaşlarını bekle ya da botlarla başla.';
    if (st.auto && left <= 0) fillBots();
    return;
  }
  const slack = st.phase === 'play' && st.players[st.turn]?.bot ? 120 : 700;
  if ((st.phase === 'play' || st.phase === 'roundEnd' || st.phase === 'over') && st.deadline && now > st.deadline + slack && !G.busy) {
    const k = G.ver, last = G.ticked[k] || 0;
    if (now - last > 3000) { G.ticked[k] = now; api('tick', { tid: G.tid }).then((r) => accept(r.table, r.hand)).catch(() => {}); }
  }
}

async function fillBots() {
  if (G.filling || !G.tid) return; G.filling = true; $('#btnFill').disabled = true;
  try { const r = await api('fill', { tid: G.tid }); accept(r.table, r.hand); } catch (e) { toast(e.message); }
  setTimeout(() => { G.filling = false; $('#btnFill').disabled = false; }, 3000);
}
$('#btnFill').addEventListener('click', fillBots);

/* ================= GAME: input ================= */
async function playCard(c) {
  const st = G.shown?.st;
  if (G.busy || G.sending || !st || st.phase !== 'play' || st.turn !== G.mySeat) return;
  sfx.init(); G.sending = true; liveHand();
  const el = $(`#hand [data-c="${c}"]`); if (el) el.classList.add('sent');
  try { const r = await api('play', { tid: G.tid, card: c }); G.sending = false; accept(r.table, r.hand); }
  catch (e) { G.sending = false; toast(e.message); if (el) el.classList.remove('sent'); fetchView(); }
  liveHand();
}
$('#hand').addEventListener('click', (e) => { const el = e.target.closest('.card'); if (el) playCard(el.dataset.c); });
$('#hand').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const el = e.target.closest('.card'); if (el) { e.preventDefault(); playCard(el.dataset.c); } } });
document.addEventListener('keydown', (e) => { if ($('#scrGame').hidden || e.target.tagName === 'INPUT') return; const n = +e.key; if (n >= 1 && n <= 4 && G.h?.cards?.[n - 1]) playCard(G.h.cards[n - 1]); });
$('#btnReady').addEventListener('click', async () => { $('#btnReady').disabled = true; try { const r = await api('ready', { tid: G.tid }); accept(r.table, r.hand); } catch (e) { toast(e.message); $('#btnReady').disabled = false; } });
$('#btnEndLobby').addEventListener('click', () => leaveTable());
$('#btnMenu').addEventListener('click', () => openM('#mMenu'));
$('#btnLeave').addEventListener('click', async () => { closeM('#mMenu'); const st = G.shown?.st; if (st?.phase === 'play' && !(await confirmBox('Masadan kalk', 'Oyun sürüyor. Kalkarsan kartların otomatik oynanır.'))) return; leaveTable(); });
$('#btnLeaveW').addEventListener('click', () => leaveTable());
async function leaveTable() { const tid = G.tid, c = G.t?.city; leaveGameLocal(); api('leave', { tid }).catch(() => {}); c ? goLobby(c) : goCities(); }
async function invite() {
  const url = `${SITE}/?t=${G.tid}`;
  try { if (navigator.share) { await navigator.share({ title: 'Pişti masası', text: 'Gel bir el pişti atalım!', url }); return; } } catch { /* cancelled */ }
  try { await navigator.clipboard.writeText(url); toast('Davet bağlantısı kopyalandı'); } catch { toast(url, 6000); }
}
$('#btnInvite').addEventListener('click', invite);
$('#btnInvite2').addEventListener('click', () => { closeM('#mMenu'); invite(); });
$('#btnSnd').addEventListener('click', () => { sfx.on = !sfx.on; store.set('pisti-snd', sfx.on ? '1' : '0'); $('#btnSnd').textContent = sfx.on ? '🔊' : '🔇'; });
$('#btnSnd').textContent = sfx.on ? '🔊' : '🔇';

/* ================= BOOT ================= */
(async () => {
  await loadAuthSettings();
  const { data } = await sb.auth.getSession();
  if (!data.session) show('scrAuth');
  booted = true;
})();
