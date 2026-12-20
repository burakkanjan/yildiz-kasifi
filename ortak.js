const YK = {
  MAX_CHAPTERS: 1000,
  CHAPTER_TARGET: 1000,
  FREEZE_STEP: 500,
  THEME_UNLOCK_SCORE: 50,
  AFK_SECONDS: 15,
  MAIN_MUSIC_SCORE: 1000,
  MINI_MUSIC_SCORE: 500,
  PANEL_PASS: '2222',
  BASE_DIFFICULTY: 5,
  CHAR_SLOT_WIDTH: 72,
  POINTS_PER_COIN: 45,
  FINISH_PRICE: 15000,
  FINISH_REQ_UPGRADES: 7,
  PROGRESS_KEY: 'yildiz_kasifi_v7_shared',
  BOARD_KEY: 'yildiz_kasifi_board_v2',

  START_INFOS: [
    '💡 İpucu: Yıldızları toplayıp her 45 puanda 1 coin kazanırsın! (Lazer: 60 puan = 1 coin)',
    '🛒 Mağaza: 20 coin’den başlayan özel karakter ve fon müzikleri seni bekliyor!',
    '⬆️ Yükseltme: Süreyi ve puanları artırıp 15.000 coinlik Büyük Finali aç!',
    '🎮 Çoklu Oyun: Her oyun kendi sayfasında daha hızlı ve akıcı çalışır!',
    '⏸️ Duraklatma: Bilgisayarda ESC, telefonda Ayarlar/Duraklat ile menüyü aç.'
  ],

  THEMES: [
    { id: 'astro_cat', name: 'Astro Kedi', bgTop: '#0b1024', bgBot: '#1c2b59', star: '#ffffff', line: '#72efdd', body: '#ff9f43', suit: '#3d405b', accent: '#72efdd', ear: 'cat', balloon: '#ff5d8f', wave: 'sine', notes: [261.6, 329.6, 392.0, 523.3] },
    { id: 'neon_fox', name: 'Neon Tilki', bgTop: '#160926', bgBot: '#3a145c', star: '#ffdeeb', line: '#ff70a6', body: '#ff6b35', suit: '#22223b', accent: '#00f5d4', ear: 'fox', balloon: '#72efdd', wave: 'triangle', notes: [293.7, 349.2, 440.0, 587.3] },
    { id: 'gold_panda', name: 'Altın Panda', bgTop: '#0f172a', bgBot: '#293241', star: '#ffe8a3', line: '#ffd166', body: '#f8f9fa', suit: '#212529', accent: '#ffd166', ear: 'round', balloon: '#06d6a0', wave: 'sine', notes: [220.0, 277.2, 329.6, 440.0] },
    { id: 'ice_penguin', name: 'Buz Penguen', bgTop: '#082032', bgBot: '#165a72', star: '#e0fbfc', line: '#90e0ef', body: '#2b2d42', suit: '#edf2f4', accent: '#48cae4', ear: 'beak', balloon: '#f72585', wave: 'sine', notes: [329.6, 392.0, 493.9, 659.3] },
    { id: 'cyber_owl', name: 'Siber Baykuş', bgTop: '#09151e', bgBot: '#1a3644', star: '#caffbf', line: '#80ed99', body: '#8d6e63', suit: '#263238', accent: '#80ed99', ear: 'owl', balloon: '#ffd166', wave: 'triangle', notes: [246.9, 311.1, 370.0, 493.9] },
    { id: 'lava_dragon', name: 'Lav Ejderha', bgTop: '#240b0b', bgBot: '#5c1a1a', star: '#ffd6a5', line: '#ff9f1c', body: '#e63946', suit: '#2b0f14', accent: '#ffbe0b', ear: 'horn', balloon: '#4cc9f0', wave: 'sawtooth', notes: [196.0, 233.1, 293.7, 392.0] },
    { id: 'emerald_frog', name: 'Zümrüt Kurbağa', bgTop: '#081c15', bgBot: '#1b4332', star: '#d8f3dc', line: '#74c69d', body: '#52b788', suit: '#081c15', accent: '#ffd166', ear: 'frog', balloon: '#ff8fab', wave: 'sine', notes: [261.6, 293.7, 349.2, 440.0] },
    { id: 'shadow_panther', name: 'Gölge Panter', bgTop: '#09090b', bgBot: '#1e1b4b', star: '#c7d2fe', line: '#818cf8', body: '#312e81', suit: '#111827', accent: '#a78bfa', ear: 'cat', balloon: '#34d399', wave: 'triangle', notes: [185.0, 220.0, 277.2, 370.0] },
    { id: 'cloud_chick', name: 'Bulut Tavuk', bgTop: '#1e3a5f', bgBot: '#4682b4', star: '#ffffff', line: '#ffe066', body: '#ffd166', suit: '#f8fafc', accent: '#fb7185', ear: 'beak', balloon: '#38bdf8', wave: 'sine', notes: [349.2, 440.0, 523.3, 698.5] },
    { id: 'royal_lion', name: 'Kral Aslan', bgTop: '#231509', bgBot: '#593312', star: '#fff3b0', line: '#f4a261', body: '#e9c46a', suit: '#3d2614', accent: '#e76f51', ear: 'mane', balloon: '#2a9d8f', wave: 'triangle', notes: [220.0, 261.6, 329.6, 392.0] },
    { id: 'sun_koala', name: 'Güneş Koala', bgTop: '#1d2d44', bgBot: '#3e5c76', star: '#fefae0', line: '#f6bd60', body: '#adb5bd', suit: '#495057', accent: '#f6bd60', ear: 'round', balloon: '#ff758f', wave: 'sine', notes: [277.2, 329.6, 415.3, 554.4] },
    { id: 'ocean_whale', name: 'Okyanus Balina', bgTop: '#03045e', bgBot: '#0077b6', star: '#caf0f8', line: '#00b4d8', body: '#48cae4', suit: '#023e8a', accent: '#ffdd00', ear: 'fin', balloon: '#ff6b6b', wave: 'sine', notes: [174.6, 220.0, 261.6, 349.2] },
    { id: 'galaxy_fox', name: 'Galaksi Tilki', bgTop: '#120328', bgBot: '#3d087b', star: '#f3d9fa', line: '#e599f7', body: '#cc5de8', suit: '#2b1055', accent: '#66d9e8', ear: 'fox', balloon: '#ffa94d', wave: 'triangle', notes: [311.1, 392.0, 466.2, 622.3] },
    { id: 'quantum_owl', name: 'Kuantum Baykuş', bgTop: '#031926', bgBot: '#0f4c5c', star: '#9ef01a', line: '#70e000', body: '#a8dadc', suit: '#1d3557', accent: '#ccff33', ear: 'owl', balloon: '#ff595e', wave: 'square', notes: [261.6, 311.1, 392.0, 466.2] },
    { id: 'crystal_deer', name: 'Kristal Geyik', bgTop: '#0d1b2a', bgBot: '#415a77', star: '#e0fbfc', line: '#a8dadc', body: '#e0fbfc', suit: '#1b263b', accent: '#48cae4', ear: 'horn', balloon: '#f4a261', wave: 'sine', notes: [392.0, 493.9, 587.3, 784.0] },
    { id: 'crimson_samurai', name: 'Kızıl Samuray', bgTop: '#1b060b', bgBot: '#590d22', star: '#ffb3c1', line: '#ff4d6d', body: '#c9184a', suit: '#2b0711', accent: '#ffccd5', ear: 'cat', balloon: '#ffd166', wave: 'sawtooth', notes: [220.0, 246.9, 329.6, 392.0] },
    { id: 'supernova_turtle', name: 'Süpernova Kaplumbağa', bgTop: '#14112b', bgBot: '#382a75', star: '#ffe5ec', line: '#ff9e00', body: '#43aa8b', suit: '#272640', accent: '#ff9e00', ear: 'round', balloon: '#4ea8de', wave: 'triangle', notes: [233.1, 293.7, 349.2, 466.2] },
    { id: 'aurora_chameleon', name: 'Aurora Bukalemun', bgTop: '#041f1e', bgBot: '#136f63', star: '#d8f3dc', line: '#52b788', body: '#90be6d', suit: '#0b3954', accent: '#f9c74f', ear: 'frog', balloon: '#f94144', wave: 'sine', notes: [293.7, 370.0, 440.0, 587.3] }
  ],

  SHOP_CHARS: [
    { id: 'default', name: 'Tema Karakteri', price: 0, body: null, suit: null, accent: null, ear: null, desc: 'Seçili temanın varsayılan karakteri.' },
    { id: 'gold_pilot', name: 'Altın Pilot', price: 20, body: '#ffd166', suit: '#1d3557', accent: '#fff3b0', ear: 'cat', desc: 'Parlak altın zırhlı yıldız pilotu.' },
    { id: 'neon_dragon', name: 'Neon Ejder', price: 45, body: '#ff4d6d', suit: '#240046', accent: '#00f5d4', ear: 'horn', desc: 'Karanlıkta parlayan neon ejder.' },
    { id: 'cosmic_owl', name: 'Kozmik Baykuş', price: 85, body: '#72efdd', suit: '#0f172a', accent: '#ffd166', ear: 'owl', desc: 'Gece galaksisinin bilge kaşifi.' },
    { id: 'diamond_panther', name: 'Elmas Panter', price: 160, body: '#e0fbfc', suit: '#03045e', accent: '#ff70a6', ear: 'cat', desc: 'Elmas parıltılı efsane kostüm.' },
    { id: 'emerald_frog_pro', name: 'Zümrüt Komutan', price: 60, body: '#52b788', suit: '#081c15', accent: '#ffd166', ear: 'frog', desc: 'Bataklık ve uzay görevlisi.' },
    { id: 'crimson_ninja', name: 'Kızıl Ninja', price: 95, body: '#c9184a', suit: '#1b060b', accent: '#ffccd5', ear: 'cat', desc: 'Hızlı manevra zırhı.' },
    { id: 'solar_lion', name: 'Güneş Aslanı', price: 120, body: '#f4a261', suit: '#2b1508', accent: '#ffe8a3', ear: 'mane', desc: 'Yeleli yıldız koruyucusu.' },
    { id: 'arctic_fox', name: 'Kutup Tilkisi', price: 140, body: '#edf2f4', suit: '#2b2d42', accent: '#48cae4', ear: 'fox', desc: 'Buzul gezegen kaşifi.' },
    { id: 'void_samurai', name: 'Hiçlik Samurayı', price: 210, body: '#818cf8', suit: '#09090b', accent: '#f43f5e', ear: 'horn', desc: 'Karanlık madde kılıcı.' },
    { id: 'aurora_koala', name: 'Aurora Koala', price: 250, body: '#90be6d', suit: '#0b3954', accent: '#f9c74f', ear: 'round', desc: 'Kuzey ışıkları gezgini.' },
    { id: 'omega_cat', name: 'Omega Astro Kedi', price: 350, body: '#ff9f1c', suit: '#10002b', accent: '#00f5d4', ear: 'cat', desc: 'En üst seviye özel kâşif.' }
  ],

  SHOP_MUSIC: [
    { id: 'default', name: 'Tema Melodisi', price: 0, desc: 'Seçili temanın klasik melodisi.', chords: null, tempo: 480 },
    { id: 'star_road', name: 'Yıldız Yolu (HQ)', price: 20, desc: 'Yumuşak uzay synth akorları.', tempo: 420, chords: [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]] },
    { id: 'neon_dream', name: 'Neon Rüyası (HQ)', price: 50, desc: 'Canlı retro-wave melodi.', tempo: 360, chords: [[293.7, 349.2, 440.0], [233.1, 293.7, 349.2], [261.6, 329.6, 392.0], [220.0, 277.2, 329.6]] },
    { id: 'galaxy_pulse', name: 'Galaksi Nabzı (HQ)', price: 95, desc: 'Derin baslı sinematik uzay.', tempo: 320, chords: [[196.0, 246.9, 293.7], [164.8, 196.0, 246.9], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]] },
    { id: 'supernova_fin', name: 'Süpernova Final (HQ)', price: 180, desc: 'Epik final synth.', tempo: 300, chords: [[261.6, 329.6, 392.0, 523.3], [293.7, 349.2, 440.0, 587.3], [329.6, 392.0, 493.9, 659.3], [261.6, 329.6, 392.0, 523.3]] },
    { id: 'comet_drift', name: 'Kuyruklu Yıldız', price: 35, desc: 'Hafif süzülen arpej.', tempo: 390, chords: [[329.6, 392.0, 493.9], [293.7, 370.0, 440.0], [261.6, 329.6, 392.0], [246.9, 311.1, 392.0]] },
    { id: 'cyber_arcade', name: 'Siber Atölye', price: 65, desc: '8-bit ritimli hız.', tempo: 280, chords: [[220.0, 329.6, 440.0], [246.9, 370.0, 493.9], [261.6, 392.0, 523.3], [293.7, 440.0, 587.3]] },
    { id: 'moon_lofi', name: 'Ay Işığı Lo-Fi', price: 80, desc: 'Sakin gece akorları.', tempo: 520, chords: [[174.6, 220.0, 261.6], [196.0, 246.9, 329.6], [220.0, 261.6, 329.6], [164.8, 220.0, 261.6]] },
    { id: 'warp_drive', name: 'Işık Hızı', price: 115, desc: 'Enerjik motor ritmi.', tempo: 270, chords: [[261.6, 392.0, 523.3], [349.2, 523.3, 698.5], [392.0, 587.3, 784.0], [329.6, 493.9, 659.3]] },
    { id: 'nebula_choir', name: 'Bulutsu Korosu', price: 150, desc: 'Geniş uzay harmonisi.', tempo: 450, chords: [[233.1, 293.7, 349.2], [196.0, 261.6, 329.6], [174.6, 220.0, 293.7], [196.0, 246.9, 349.2]] },
    { id: 'eclipse_bass', name: 'Tutulma Bası', price: 210, desc: 'Karanlık nabız.', tempo: 310, chords: [[146.8, 220.0, 293.7], [164.8, 246.9, 329.6], [174.6, 261.6, 349.2], [196.0, 293.7, 392.0]] },
    { id: 'astral_crown', name: 'Astral Taç', price: 290, desc: 'Zafer melodisi.', tempo: 330, chords: [[392.0, 493.9, 587.3], [440.0, 523.3, 659.3], [493.9, 587.3, 784.0], [523.3, 659.3, 784.0]] }
  ],

  SHOP_UPGRADES: [
    { id: 'star_pts', name: 'Yıldız Puanı+', base: 30, step: 25, max: 6, desc: 'Normal yıldız ve kalp puanını +5 artırır.' },
    { id: 'obs_pts', name: 'Engel Patlatma+', base: 40, step: 30, max: 6, desc: 'Engel patlatma puanını +8 artırır.' },
    { id: 'mega_pts', name: 'Büyük Yıldız+', base: 55, step: 40, max: 5, desc: 'Nadir büyük yıldız puanını +20 artırır.' },
    { id: 'meteor_time', name: 'Meteor Süresi+', base: 45, step: 35, max: 5, desc: 'Meteor Kaçışı süresini +10 sn uzatır.' },
    { id: 'laser_pts', name: 'Lazer Ödülü+', base: 60, step: 45, max: 5, desc: 'Lazer hedef vurma puanını +10 artırır.' },
    { id: 'mem_bonus', name: 'Eşleştirme Bonusu+', base: 70, step: 50, max: 5, desc: 'Kart eşleştirme puanını +30 artırır.' },
    { id: 'coin_boost', name: 'Coin Şansı+', base: 120, step: 90, max: 5, desc: 'Kazanılan coinlere bonus +25% çarpan.' }
  ],

  defaultState() {
    return {
      username: '',
      device: 'mobile',
      highestChapter: 1,
      chapter: 1,
      difficulty: this.BASE_DIFFICULTY,
      themeId: 'astro_cat',
      themeUnlocked: false,
      soundEnabled: true,
      themeMusicEnabled: true,
      fxEnabled: true,
      totalScoreEarned: 0,
      coins: 0,
      coinRemainder: 0,
      ownedChars: ['default'],
      activeCharId: 'default',
      ownedMusic: ['default'],
      activeMusicId: 'default',
      upgrades: {},
      miniLevels: { meteor: 1, memory: 1, laser: 1 },
      controlsLayout: { scale: 1, opacity: 0.85, leftX: 16, leftY: 16, rightX: 16, rightY: 16 }
    };
  },

  loadState() {
    try {
      const p = JSON.parse(localStorage.getItem(this.PROGRESS_KEY) || '{}');
      return {
        ...this.defaultState(),
        ...p,
        ownedChars: Array.isArray(p.ownedChars) ? p.ownedChars : ['default'],
        ownedMusic: Array.isArray(p.ownedMusic) ? p.ownedMusic : ['default'],
        upgrades: p.upgrades && typeof p.upgrades === 'object' ? p.upgrades : {},
        miniLevels: { meteor: 1, memory: 1, laser: 1, ...(p.miniLevels || {}) },
        controlsLayout: { scale: 1, opacity: 0.85, leftX: 16, leftY: 16, rightX: 16, rightY: 16, ...(p.controlsLayout || {}) }
      };
    } catch { return this.defaultState(); }
  },

  saveState(st) {
    try { localStorage.setItem(this.PROGRESS_KEY, JSON.stringify(st)); } catch {}
  },

  getTheme(id) {
    return this.THEMES.find(t => t.id === id) || this.THEMES[0];
  },

  getActiveLook(st) {
    const theme = this.getTheme(st.themeId);
    const sc = this.SHOP_CHARS.find(c => c.id === st.activeCharId);
    if (!sc || sc.id === 'default') return theme;
    return { ...theme, body: sc.body, suit: sc.suit, accent: sc.accent, ear: sc.ear };
  },

  drawCharacterSprite(targetCtx, x, y, st, facing = 1, bobY = 0, scale = 1, isHappy = false, gasOn = false, themeOverride = null) {
    const look = themeOverride || this.getActiveLook(st);
    targetCtx.save(); targetCtx.translate(x, y + bobY); targetCtx.scale(facing * scale, scale);
    const outline = '#1b1412';
    if (gasOn) { targetCtx.fillStyle = look.accent; targetCtx.beginPath(); targetCtx.moveTo(-22, 16); targetCtx.lineTo(-16, 36); targetCtx.lineTo(-10, 16); targetCtx.closePath(); targetCtx.fill(); }
    targetCtx.fillStyle = look.suit; targetCtx.strokeStyle = outline; targetCtx.lineWidth = 3;
    targetCtx.beginPath(); targetCtx.ellipse(0, 14, 19, 15, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = look.accent; targetCtx.beginPath(); targetCtx.arc(4, 13, 5.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = look.body;
    if (look.ear === 'cat' || look.ear === 'fox' || look.ear === 'owl' || look.ear === 'horn') {
      targetCtx.beginPath(); targetCtx.moveTo(-14, -15); targetCtx.lineTo(-20, -34); targetCtx.lineTo(-4, -22); targetCtx.moveTo(14, -15); targetCtx.lineTo(20, -34); targetCtx.lineTo(4, -22); targetCtx.fill(); targetCtx.stroke();
    } else {
      targetCtx.beginPath(); targetCtx.arc(-15, -22, 8.5, 0, Math.PI * 2); targetCtx.arc(15, -22, 8.5, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    }
    targetCtx.fillStyle = look.body; targetCtx.beginPath(); targetCtx.ellipse(0, -8, 22, 17.5, 0, 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = 'rgba(255,255,255,0.22)'; targetCtx.strokeStyle = look.accent; targetCtx.lineWidth = 2.6;
    targetCtx.beginPath(); targetCtx.roundRect(-18, -20, 36, 22, 10); targetCtx.fill(); targetCtx.stroke();
    targetCtx.fillStyle = outline;
    if (isHappy) { targetCtx.strokeStyle = outline; targetCtx.lineWidth = 2.8; targetCtx.beginPath(); targetCtx.arc(-6, -9, 4, Math.PI * 1.1, Math.PI * 1.9); targetCtx.arc(7, -9, 4, Math.PI * 1.1, Math.PI * 1.9); targetCtx.stroke(); }
    else { targetCtx.beginPath(); targetCtx.arc(-6, -9, 3.6, 0, Math.PI * 2); targetCtx.arc(7, -9, 3.6, 0, Math.PI * 2); targetCtx.fill(); }
    targetCtx.restore();
  },

  awardPoints(pts, pointsPerCoin = 45) {
    const st = this.loadState();
    if (pts <= 0) return st;
    st.totalScoreEarned += pts;
    const mult = 1 + (Number(st.upgrades.coin_boost) || 0) * 0.25;
    st.coinRemainder += (pts * mult) / pointsPerCoin;
    const gained = Math.floor(st.coinRemainder);
    if (gained > 0) {
      st.coinRemainder -= gained;
      st.coins += gained;
    }
    this.saveState(st);
    return st;
  },

  recordScore(gameKey, gameName, val, levelVal) {
    const st = this.loadState();
    let list = [];
    try { list = JSON.parse(localStorage.getItem(this.BOARD_KEY) || '[]'); } catch {}
    const modeLabel = st.device === 'desktop' ? 'PC' : 'Telefon';
    const idx = list.findIndex(x => x.game === gameKey && x.user === st.username && x.device === modeLabel);
    if (idx >= 0) {
      if (val > list[idx].score || levelVal > list[idx].level) {
        list[idx].score = Math.max(list[idx].score, val);
        list[idx].level = Math.max(list[idx].level, levelVal);
        list[idx].time = Date.now();
      }
    } else {
      list.push({ game: gameKey, gameName, user: st.username, device: modeLabel, score: val, level: levelVal, time: Date.now() });
    }
    list.sort((a, b) => (b.score - a.score) || (b.level - a.level));
    localStorage.setItem(this.BOARD_KEY, JSON.stringify(list.slice(0, 60)));
  },

  getScores(filter = 'all') {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(this.BOARD_KEY) || '[]'); } catch {}
    if (filter !== 'all') list = list.filter(x => x.game === filter);
    list.sort((a, b) => b.score - a.score);
    return list;
  },

  async requestFsAndLandscape() {
    const el = document.documentElement;
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      }
    } catch {}
    try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch {}
  },

  showToast(msg, ms = 1800) {
    let t = document.getElementById('ykToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'ykToast'; t.className = 'toast hidden';
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => t.classList.add('hidden'), ms);
  },

  audioCtx: null,
  beep(freq, dur, type = 'sine', vol = 0.06) {
    const st = this.loadState();
    if (!st.soundEnabled) return;
    try {
      if (!this.audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.audioCtx = new AC(); }
      if (!this.audioCtx) return;
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
      const osc = this.audioCtx.createOscillator(), gain = this.audioCtx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + dur);
      osc.connect(gain); gain.connect(this.audioCtx.destination);
      osc.start(); osc.stop(this.audioCtx.currentTime + dur);
    } catch {}
  },


  musicTimer: null,
  musicStep: 0,
  musicMode: 'main',
  musicChapter: 1,
  musicActive: false,
  setMusicContext(mode, chapterOrFlag) {
    this.musicMode = mode || 'main';
    if (this.musicMode === 'main') {
      this.musicChapter = Number(chapterOrFlag) || 1;
      this.musicActive = this.musicChapter > 1;
    } else {
      this.musicActive = true;
    }
    if (this.musicActive) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  },
  startMusicLoop(force = false) {
    const st = this.loadState();
    if (!force && !this.musicActive) {
      this.stopMusicLoop();
      return;
    }
    if (!st.themeMusicEnabled || !st.soundEnabled) {
      this.stopMusicLoop();
      return;
    }
    try {
      if (!this.audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.audioCtx = new AC();
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
    } catch {}
    if (this.musicTimer) return;

    const tick = () => {
      const curSt = this.loadState();
      if (!force && !this.musicActive) return;
      if (!curSt.themeMusicEnabled || !curSt.soundEnabled || document.hidden) return;
      const theme = this.getTheme(curSt.themeId);
      const pack = this.SHOP_MUSIC.find(m => m.id === curSt.activeMusicId) || this.SHOP_MUSIC[0];
      const chords = (pack && pack.chords) ? pack.chords : [theme.notes.slice(0, 3)];
      const chord = chords[this.musicStep % chords.length];
      const freq = chord[this.musicStep % chord.length] || theme.notes[0] || 261.6;
      this.musicStep++;
      try {
        if (!this.audioCtx) return;
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = theme.wave || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.022, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } catch {}
    };

    const st0 = this.loadState();
    const pack0 = this.SHOP_MUSIC.find(m => m.id === st0.activeMusicId) || this.SHOP_MUSIC[0];
    const tempo = Math.max(260, Number(pack0 && pack0.tempo) || 440);
    tick();
    this.musicTimer = setInterval(tick, tempo);
  },
  stopMusicLoop() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  },


  applyControlsLayout(leftEl, rightEl) {
    const st = this.loadState();
    const cl = st.controlsLayout || {};
    const baseScale = Math.max(0.6, Math.min(1.6, Number(cl.scale) || 1));
    const baseOpacity = Math.max(0.2, Math.min(1, Number(cl.opacity) || 0.85));
    const per = cl.buttons || {};
    const applyBtn = (id, defOp) => {
      const el = document.getElementById(id);
      if (!el) return;
      const cfg = per[id] || {};
      const op = Math.max(0.15, Math.min(1, Number(cfg.opacity ?? baseOpacity)));
      const sc = Math.max(0.6, Math.min(1.6, Number(cfg.scale ?? 1)));
      el.style.opacity = String(op);
      el.style.transform = `scale(${sc})`;
    };
    if (leftEl) {
      leftEl.style.left = (Number(cl.leftX) || 16) + 'px';
      leftEl.style.bottom = `calc(${Number(cl.leftY) || 16}px + env(safe-area-inset-bottom))`;
      leftEl.style.transform = `scale(${baseScale})`;
      leftEl.style.transformOrigin = 'bottom left';
    }
    if (rightEl) {
      rightEl.style.right = (Number(cl.rightX) || 16) + 'px';
      rightEl.style.bottom = `calc(${Number(cl.rightY) || 16}px + env(safe-area-inset-bottom))`;
      rightEl.style.transform = `scale(${baseScale})`;
      rightEl.style.transformOrigin = 'bottom right';
    }
    applyBtn('btnLeft', baseOpacity);
    applyBtn('btnRight', baseOpacity);
    applyBtn('btnGas', baseOpacity);
    applyBtn('btnRev', baseOpacity);
  },
  openLayoutModal() {
    let m = document.getElementById('ykLayoutModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'ykLayoutModal';
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal-panel" style="width:min(460px,94vw);text-align:left;">
          <div class="modal-header"><h3>🎮 Tuş Düzeni</h3><button class="close-btn" id="ykCloseLayout">×</button></div>
          <div class="settings-row"><label>Büyüklük</label><input type="range" id="ykLayScale" min="0.6" max="1.5" step="0.05" value="1" /></div>
          <div class="settings-row"><label>Şeffaflık</label><input type="range" id="ykLayOpacity" min="0.2" max="1" step="0.05" value="0.85" /></div>
          <div class="settings-row"><label>Sol Tuş X (px)</label><input type="number" id="ykLayLX" min="0" max="300" value="16" /></div>
          <div class="settings-row"><label>Sol Tuş Y (px)</label><input type="number" id="ykLayLY" min="0" max="300" value="16" /></div>
          <div class="settings-row"><label>Sağ Tuş X (px)</label><input type="number" id="ykLayRX" min="0" max="300" value="16" /></div>
          <div class="settings-row"><label>Sağ Tuş Y (px)</label><input type="number" id="ykLayRY" min="0" max="300" value="16" /></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px;">
            <button class="hud-btn" id="ykLayReset">Varsayılan</button>
            <button class="primary-btn" id="ykLaySave">Kaydet</button>
          </div>
        </div>
      `;
      document.body.appendChild(m);
      document.getElementById('ykCloseLayout').onclick = () => m.classList.add('hidden');
      document.getElementById('ykLayReset').onclick = () => {
        const st = this.loadState();
        st.controlsLayout = { scale: 1, opacity: 0.85, leftX: 16, leftY: 16, rightX: 16, rightY: 16 };
        this.saveState(st);
        this.openLayoutModal();
        this.showToast('Tuş düzeni sıfırlandı');
      };
      document.getElementById('ykLaySave').onclick = () => {
        const st = this.loadState();
        st.controlsLayout = {
          scale: Number(document.getElementById('ykLayScale').value) || 1,
          opacity: Number(document.getElementById('ykLayOpacity').value) || 0.85,
          leftX: Number(document.getElementById('ykLayLX').value) || 0,
          leftY: Number(document.getElementById('ykLayLY').value) || 0,
          rightX: Number(document.getElementById('ykLayRX').value) || 0,
          rightY: Number(document.getElementById('ykLayRY').value) || 0
        };
        this.saveState(st);
        const lEl = document.querySelector('.controls-left');
        const rEl = document.querySelector('.controls-right');
        this.applyControlsLayout(lEl, rEl);
        m.classList.add('hidden');
        this.showToast('🎮 Tuş düzeni kaydedildi');
      };
    }
    const cl = this.loadState().controlsLayout;
    document.getElementById('ykLayScale').value = cl.scale;
    document.getElementById('ykLayOpacity').value = cl.opacity;
    document.getElementById('ykLayLX').value = cl.leftX;
    document.getElementById('ykLayLY').value = cl.leftY;
    document.getElementById('ykLayRX').value = cl.rightX;
    document.getElementById('ykLayRY').value = cl.rightY;
    m.classList.remove('hidden');
  },

  openSwitchModal() {
    let m = document.getElementById('ykSwitchModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'ykSwitchModal';
      m.className = 'modal-backdrop';
      m.innerHTML = `
        <div class="modal-panel" style="width:min(640px,95vw);">
          <div class="modal-header">
            <h3>⚙️ Ayarlar</h3>
            <button class="close-btn" id="ykCloseSwitch">×</button>
          </div>
          <div class="settings-row">
            <span>🖥️ Tam Ekran</span>
            <button class="hud-btn" id="ykFsBtn">Aç / Kapat</button>
          </div>
          <div class="settings-row">
            <span>📱 Cihaz Modu</span>
            <select id="ykSelDevice">
              <option value="mobile">📱 Telefon (5→6→7...)</option>
              <option value="desktop">💻 Bilgisayar (5→7→9...)</option>
            </select>
          </div>
          <div class="settings-row">
            <span>🔊 Ses Efektleri</span>
            <input type="checkbox" id="ykChkSound" />
          </div>
          <div class="settings-row">
            <span>🎵 Fon Müziği</span>
            <input type="checkbox" id="ykChkMusic" />
          </div>
          <div class="settings-row">
            <span>✨ Görsel Efektler (FX)</span>
            <input type="checkbox" id="ykChkFx" />
          </div>
          <div class="settings-row">
            <span>🛠️ Hızlı Araçlar</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <a class="hud-btn" href="./index.html#oyunlar">🛒 Mağaza & Tema</a>
              <a class="hud-btn" href="./skorlar.html">🏆 Skorlar</a>
              <button class="hud-btn" id="ykOpenLayoutBtn">🎮 Tuş Düzeni</button>
              <button class="hud-btn" id="ykOpenPanelBtn">🛡️ Panel</button>
            </div>
          </div>
          <div id="ykInlinePanel" class="hidden" style="background:#0d142a;border:1.5px solid rgba(114,239,221,0.4);border-radius:14px;padding:10px;margin:10px 0;">
            <div class="panel-row" id="ykPanelAuth" style="justify-content:center;">
              <input type="password" id="ykPanelPass" inputmode="numeric" maxlength="10" placeholder="Şifre" />
              <button class="hud-btn" id="ykBtnUnlock">Giriş</button>
            </div>
            <div id="ykPanelBody" class="hidden" style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
              <div class="panel-row"><label>Bölüm (1-1000)</label><input type="number" id="ykPanelChap" min="1" max="1000" value="1" /><button class="hud-btn" id="ykBtnSaveChap">Kaydet</button></div>
              <div class="panel-row"><label>Zorluk (5-99)</label><input type="number" id="ykPanelDiff" min="5" max="99" value="5" /><button class="primary-btn" id="ykBtnSaveDiff">Uygula</button></div>
            </div>
          </div>
          <div style="margin-top:12px;text-align:left;font-weight:800;color:#72efdd;">🎮 Başka Oyun Seç</div>
          <div class="game-grid" style="margin-top:8px;">
            <a class="game-card" href="./ana-oyun.html"><strong>⭐ Yıldız Kâşifi</strong><small>Ana oyun • 45p = 1🪙</small></a>
            <a class="game-card" href="./meteor.html"><strong>☄️ Meteor Kaçışı</strong><small>Hayatta kal • 45p = 1🪙</small></a>
            <a class="game-card" href="./eslestirme.html"><strong>🧠 Uzay Kargo</strong><small>Kart eşleştir • 45p = 1🪙</small></a>
            <a class="game-card" href="./lazer.html"><strong>🎯 Lazer Hedef</strong><small>Hızlı nişan • 60p = 1🪙</small></a>
          </div>
          <div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-top:16px;">
            <button class="danger-btn" id="ykBtnResetAll">🗑️ İlerlemeyi Sıfırla</button>
            <a class="primary-btn" href="./index.html#oyunlar">🏠 Ana Sayfa</a>
          </div>
        </div>
      `;
      document.body.appendChild(m);
      document.getElementById('ykCloseSwitch').onclick = () => m.classList.add('hidden');
      document.getElementById('ykFsBtn').onclick = () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else this.requestFsAndLandscape();
      };
      document.getElementById('ykSelDevice').onchange = (e) => {
        const st = this.loadState(); st.device = e.target.value; this.saveState(st);
        this.showToast('Cihaz modu: ' + (st.device === 'desktop' ? 'Bilgisayar' : 'Telefon'));
      };
      document.getElementById('ykChkSound').onchange = (e) => {
        const st = this.loadState(); st.soundEnabled = e.target.checked; this.saveState(st); if (st.soundEnabled && st.themeMusicEnabled) this.startMusicLoop(); else this.stopMusicLoop();
      };
      document.getElementById('ykChkMusic').onchange = (e) => {
        const st = this.loadState(); st.themeMusicEnabled = e.target.checked; this.saveState(st); if (st.themeMusicEnabled) this.startMusicLoop(); else this.stopMusicLoop();
      };
      document.getElementById('ykChkFx').onchange = (e) => {
        const st = this.loadState(); st.fxEnabled = e.target.checked; this.saveState(st);
      };
      document.getElementById('ykOpenLayoutBtn').onclick = () => { location.href = './tus-duzeni.html'; };
      document.getElementById('ykOpenPanelBtn').onclick = () => {
        const box = document.getElementById('ykInlinePanel');
        const st = this.loadState();
        document.getElementById('ykPanelChap').value = st.chapter;
        document.getElementById('ykPanelDiff').value = st.difficulty;
        box.classList.toggle('hidden');
      };
      document.getElementById('ykBtnUnlock').onclick = () => {
        if (document.getElementById('ykPanelPass').value.trim() === this.PANEL_PASS) {
          document.getElementById('ykPanelAuth').classList.add('hidden');
          document.getElementById('ykPanelBody').classList.remove('hidden');
          this.showToast('🔓 Kontrol paneli açıldı');
        } else {
          this.showToast('❌ Hatalı şifre');
        }
      };
      document.getElementById('ykBtnSaveChap').onclick = () => {
        const st = this.loadState();
        st.chapter = Math.max(1, Math.min(1000, Math.floor(Number(document.getElementById('ykPanelChap').value) || 1)));
        st.highestChapter = Math.max(st.highestChapter, st.chapter);
        this.saveState(st);
        this.showToast('Bölüm ' + st.chapter + ' kaydedildi');
      };
      document.getElementById('ykBtnSaveDiff').onclick = () => {
        const st = this.loadState();
        st.difficulty = Math.max(5, Math.min(99, Math.floor(Number(document.getElementById('ykPanelDiff').value) || 5)));
        this.saveState(st);
        this.showToast('Zorluk ' + st.difficulty + ' uygulandı');
      };
      document.getElementById('ykBtnResetAll').onclick = () => {
        if (confirm('Tüm coin, yükseltme, tema ve skorlar sıfırlansın mı?')) {
          localStorage.removeItem(this.PROGRESS_KEY);
          localStorage.removeItem(this.BOARD_KEY);
          this.showToast('İlerleme sıfırlandı');
          setTimeout(() => location.reload(), 500);
        }
      };
    }
    const st = this.loadState();
    document.getElementById('ykSelDevice').value = st.device || 'mobile';
    document.getElementById('ykChkSound').checked = Boolean(st.soundEnabled);
    document.getElementById('ykChkMusic').checked = Boolean(st.themeMusicEnabled);
    document.getElementById('ykChkFx').checked = Boolean(st.fxEnabled);
    m.classList.remove('hidden');
  }
};


if (typeof document !== 'undefined' && typeof YK !== 'undefined') {
  const resumeAudio = () => { YK.startMusicLoop(); };
  document.addEventListener('pointerdown', resumeAudio, { passive: true });
  document.addEventListener('keydown', resumeAudio, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) YK.stopMusicLoop();
    else YK.startMusicLoop();
  });
}

YK.BOARD_FILE_URL = './skorlar.json';
YK.getBestScoresByGame = function() {
  const list = this.getScores('all');
  const best = { main: 0, meteor: 0, memory: 0, laser: 0 };
  for (const r of list) {
    if (r.game in best && Number(r.score) > best[r.game]) {
      best[r.game] = Number(r.score);
    }
  }
  return best;
};
YK.calcAverageScore = function() {
  const b = this.getBestScoresByGame();
  const avg = (b.main + b.meteor + b.memory + b.laser) / 4;
  return Math.round(avg * 10) / 10;
};
YK.fetchRemoteBoard = async function() {
  const res = await fetch(`${this.BOARD_FILE_URL}?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
};
YK.isNameTaken = function(board, candidate, currentUser) {
  const a = String(candidate || '').trim().toLocaleLowerCase('tr');
  const b = String(currentUser || '').trim().toLocaleLowerCase('tr');
  if (!a || a === b) return false;
  return board.some(row => String(row.user || '').trim().toLocaleLowerCase('tr') === a);
};
