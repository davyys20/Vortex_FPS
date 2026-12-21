
    // =========================================================================
    //  WEAPONS (AK: 18/105, M4: 15/100, SMGs: 50+ HS)
    // =========================================================================
    const PRIMARIES = {
      ak47:  { id:'ak47',  name:'AK-47',  dmg:18, hsDmg:105, rate:0.11,  range:130, mag:30, res:150, reload:1.4,  recoil:0.009, spread:0.012, speed:1.0,  adsFov:54, desc:'18 / 105 HS' },
      m4a1:  { id:'m4a1',  name:'M4A1',   dmg:15, hsDmg:100, rate:0.088, range:125, mag:30, res:150, reload:1.25, recoil:0.010, spread:0.010, speed:1.02, adsFov:53, desc:'15 / 100 HS' },
      scarh: { id:'scarh', name:'SCAR-H', dmg:20, hsDmg:112, rate:0.132, range:135, mag:25, res:125, reload:1.48, recoil:0.016, spread:0.011, speed:0.98, adsFov:51, desc:'20 / 112 HS' },
      auga3: { id:'auga3', name:'AUG A3', dmg:17, hsDmg:102, rate:0.095, range:130, mag:32, res:160, reload:1.35, recoil:0.011, spread:0.010, speed:1.01, adsFov:50, desc:'17 / 102 HS' }
    };
    const SECONDARIES = {
      mp5:    { id:'mp5',    name:'MP5',    dmg:13, hsDmg:54, rate:0.072, range:90, mag:36, res:144, reload:1.1,  recoil:0.008, spread:0.020, speed:1.06, adsFov:58, desc:'13 / 54 HS' },
      ump45:  { id:'ump45',  name:'UMP-45', dmg:14, hsDmg:58, rate:0.092, range:95, mag:28, res:140, reload:1.15, recoil:0.010, spread:0.017, speed:1.05, adsFov:57, desc:'14 / 58 HS' },
      vector: { id:'vector', name:'VECTOR', dmg:11, hsDmg:50, rate:0.052, range:72, mag:33, res:165, reload:1.05, recoil:0.007, spread:0.025, speed:1.09, adsFov:60, desc:'11 / 50 HS' },
      p90:    { id:'p90',    name:'P90',    dmg:12, hsDmg:52, rate:0.068, range:85, mag:50, res:150, reload:1.45, recoil:0.008, spread:0.022, speed:1.06, adsFov:59, desc:'12 / 52 HS' }
    };
    const FISTS = { id:'fists', name:'PUÑOS', dmg:22, hsDmg:22, rate:0.28, range:4.4, mag:Infinity, res:Infinity, reload:0, recoil:0.006, spread:0, speed:1.17, adsFov:68 };

    const SKIN_PRESETS = {
      classic:{ body:'#1f2937', trim:'#92400e', accent:'#f59e0b' },
      crimson:{ body:'#7f1d1d', trim:'#1f2937', accent:'#ef4444' },
      arctic: { body:'#e2e8f0', trim:'#475569', accent:'#0ea5e9' },
      solar:  { body:'#1c1917', trim:'#d97706', accent:'#facc15' },
      emerald:{ body:'#064e3b', trim:'#1f2937', accent:'#10b981' }
    };
    const RANKS = [
      { min:0,    short:'BR', name:'Bronce' },
      { min:150,  short:'PL', name:'Plata' },
      { min:350,  short:'OR', name:'Oro' },
      { min:600,  short:'PT', name:'Platino' },
      { min:900,  short:'DI', name:'Diamante' },
      { min:1250, short:'EL', name:'Élite' },
      { min:1650, short:'MA', name:'Maestro' },
      { min:2100, short:'GM', name:'Gran Maestro' },
      { min:2600, short:'LE', name:'Leyenda' },
      { min:3200, short:'IR', name:'Irreal' }
    ];
    function getRank(rp) { let c = RANKS[0]; for (const r of RANKS) if (rp >= r.min) c = r; return c; }
    function getRankEmblemUrl(rankName) {
      const k = String(rankName || '').toLowerCase();
      const map = {
        bronce: './assets/ui/503_emblema_rango_bronce.png',
        plata: './assets/ui/503_emblema_rango_plata.png',
        oro: './assets/ui/503_emblema_rango_oro.png',
        platino: './assets/ui/504_emblema_rango_platino.png',
        diamante: './assets/ui/504_emblema_rango_diamante.png',
        maestro: './assets/ui/504_emblema_rango_maestro.png',
        inmortal: './assets/ui/504_emblema_rango_maestro.png',
        radiante: './assets/ui/504_emblema_rango_maestro.png'
      };
      return map[k] || map.bronce;
    }
    function setRankBadgeVisual(el, rk, imgCls) {
      if (!el || !rk) return;
      if (typeof SFX !== 'undefined' && SFX._isHttp && SFX._isHttp()) {
        el.innerHTML = `<img src="${getRankEmblemUrl(rk.name)}" alt="${rk.short}" class="${imgCls}" onerror="this.parentElement.textContent='${rk.short}'"/>`;
      } else {
        el.textContent = rk.short;
      }
    }

    const ALLY_NAMES = ['Mateo', 'Lucas', 'Santi', 'Diego'];
    const ENEMY_NAMES = ['Juan', 'Kevin', 'Brayan', 'Nico', 'Toby'];

    // =========================================================================
    //  CONFIG
    // =========================================================================
    const STORE_KEY = 'vortex_strike_v17_cfg';
    const DEFAULT_CFG = {
      name:'XESS20', wins:0, totalKills:0, rp:0, gold:0, winStreak:0, friends:[],
      sens:1.0, volume:0.8, muted:false,
      aimAssist:true, aimAssistStrength:35,
      hudScale:1.0, hudOpacity:1.0, showMinimap:true,
      primaryId:'ak47', secondaryId:'mp5', skinId:'baki',
      priColors:{ body:'#1f2937', trim:'#92400e', accent:'#f59e0b' },
      secColors:{ body:'#1e293b', trim:'#0f172a', accent:'#0ea5e9' },
      keys:{ slide:'KeyC', wall:'KeyQ', stair:'KeyX', heal:'KeyE', reload:'KeyR', edit:'KeyF', door:'KeyG', revive:'KeyH', inspect:'KeyZ' }
    };
    let cfg = JSON.parse(JSON.stringify(DEFAULT_CFG));
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        cfg = Object.assign(cfg, p);
        cfg.keys = Object.assign({}, DEFAULT_CFG.keys, p.keys || {});
        cfg.priColors = Object.assign({}, DEFAULT_CFG.priColors, p.priColors || {});
        cfg.secColors = Object.assign({}, DEFAULT_CFG.secColors, p.secColors || {});
      }
    } catch (_) {}
    function saveCfg() { try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); } catch (_) {} }
    function fmtKey(c) { return c.replace('Key','').replace('Digit','').replace('ControlLeft','CTRL').replace('ShiftLeft','SHIFT'); }
    function getActiveSlots() { return [PRIMARIES[cfg.primaryId] || PRIMARIES.ak47, SECONDARIES[cfg.secondaryId] || SECONDARIES.mp5, FISTS]; }

    // =========================================================================
    //  AUDIO SFX
    // =========================================================================
    const SFX = {
      ctx: null,
      init() {
        if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      },
      v(val) { return cfg.muted ? 0 : val * cfg.volume; },
      tone(f0, f1, dur, type = 'triangle', g = 0.14, delay = 0) {
        try {
          if (cfg.muted || !this.ctx || cfg.volume <= 0 || !this.ctx.createOscillator) return;
          const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), gn = this.ctx.createGain();
          o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
          gn.gain.setValueAtTime(this.v(g), t); gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.connect(gn).connect(this.ctx.destination); o.start(t); o.stop(t + dur);
        } catch (e) {}
      },
      noise(dur, freq, q = 1.2, g = 0.2) {
        try {
          if (cfg.muted || !this.ctx || cfg.volume <= 0 || !this.ctx.createBuffer) return;
          const n = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
          const b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
          for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
          const s = this.ctx.createBufferSource(); s.buffer = b;
          const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
          const gn = this.ctx.createGain(), t = this.ctx.currentTime;
          gn.gain.setValueAtTime(this.v(g), t); gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
          s.connect(f).connect(gn).connect(this.ctx.destination); s.start(t);
        } catch (e) {}
      },
      _cache: {},
      _lobbyMusic: null,
      _isHttp() { return typeof location !== 'undefined' && /^https?:$/i.test(location.protocol || ''); },
      playFile(fname, volScale = 0.65, fallback = null) {
        if (cfg.muted || cfg.volume <= 0 || typeof Audio === 'undefined' || !this._isHttp()) { if (fallback) fallback(); return; }
        try {
          const url = './assets/audio/' + fname;
          let a = this._cache[url];
          if (!a) { a = new Audio(url); a.preload = 'auto'; this._cache[url] = a; }
          const inst = a.cloneNode();
          inst.volume = Math.max(0, Math.min(1, cfg.volume * volScale));
          inst.play().catch(() => { if (fallback) fallback(); });
        } catch (e) { if (fallback) fallback(); }
      },
      syncLobbyMusic(inLobby) {
        if (typeof Audio === 'undefined' || !this._isHttp()) return;
        try {
          if (!this._lobbyMusic) {
            this._lobbyMusic = new Audio('./assets/audio/220_musica_lobby.mp3');
            this._lobbyMusic.loop = true;
            this._lobbyMusic.preload = 'none';
          }
          this._lobbyMusic.volume = Math.max(0, Math.min(1, cfg.volume * 0.25));
          if (inLobby && !cfg.muted && cfg.volume > 0) this._lobbyMusic.play().catch(() => {});
          else this._lobbyMusic.pause();
        } catch (e) {}
      },
      click() { this.playFile('219_clic_ui_tienda.mp3', 0.45, () => this.tone(920, 620, 0.03, 'triangle', 0.05)); },
      shootPri() {
        const map = { ak47:'201_disparo_ak47.mp3', m4a1:'202_disparo_m4a1.mp3', scarh:'203_disparo_scarh.mp3', auga3:'204_disparo_auga3.mp3' };
        const f = map[cfg.primaryId] || '201_disparo_ak47.mp3';
        this.playFile(f, 0.62, () => { this.noise(0.12, 760, 0.9, 0.28); this.tone(155, 42, 0.11, 'sawtooth', 0.15); });
      },
      shootSec() {
        const map = { mp5:'205_disparo_mp5_ump45.mp3', ump45:'205_disparo_mp5_ump45.mp3', vector:'206_disparo_vector_p90.mp3', p90:'206_disparo_vector_p90.mp3' };
        const f = map[cfg.secondaryId] || '205_disparo_mp5_ump45.mp3';
        this.playFile(f, 0.52, () => { this.noise(0.07, 1650, 1.2, 0.19); this.tone(240, 82, 0.06, 'triangle', 0.1); });
      },
      botShot() { this.noise(0.07, 920, 1.1, 0.042); },
      punch() { this.playFile('209_golpe_punos.mp3', 0.58, () => { this.noise(0.09, 360, 0.8, 0.16); this.tone(145, 52, 0.1, 'sine', 0.16); }); },
      slide() { this.playFile('211_slide_deslizamiento.mp3', 0.5, () => { this.noise(0.45, 620, 0.7, 0.18); this.tone(120, 60, 0.3, 'sine', 0.08); }); },
      jump() { this.playFile('212_salto_caida.mp3', 0.4, () => this.tone(140, 260, 0.12, 'sine', 0.08)); },
      land() { this.playFile('212_salto_caida.mp3', 0.48, () => this.tone(110, 48, 0.09, 'triangle', 0.1)); },
      step() { this.playFile('210_pasos_corriendo.mp3', 0.25); },
      crouch() { this.tone(160, 95, 0.06, 'sine', 0.06); },
      door() { this.playFile('217_puerta.mp3', 0.55, () => this.tone(220, 150, 0.14, 'square', 0.06)); },
      hit(head) {
        if (head) this.playFile('214_headshot_baja.mp3', 0.65, () => { this.tone(1400, 1980, 0.09, 'sine', 0.18); this.tone(1900, 2400, 0.1, 'triangle', 0.12, 0.035); });
        else this.playFile('213_hitmarker.mp3', 0.5, () => this.tone(760, 390, 0.045, 'square', 0.08));
      },
      reload() { this.playFile('207_recarga_arma.mp3', 0.58, () => { this.tone(420, 590, 0.06, 'square', 0.06); this.tone(640, 330, 0.07, 'square', 0.06, 0.18); }); },
      switchWpn() { this.playFile('208_cambio_arma.mp3', 0.42); },
      buildWall() { this.playFile('215_construir_muro.mp3', 0.52); },
      editWall() { this.playFile('216_editar_muro.mp3', 0.5); },
      barrier() { this.playFile('215_construir_muro.mp3', 0.55, () => this.tone(240, 540, 0.2, 'triangle', 0.12)); },
      wallBreak() { this.noise(0.28, 320, 0.6, 0.32); this.tone(95, 36, 0.24, 'sawtooth', 0.2); },
      heal() { this.playFile('218_escudo_curacion.mp3', 0.55, () => { this.tone(440, 660, 0.16, 'sine', 0.1); this.tone(660, 880, 0.22, 'sine', 0.11, 0.12); }); },
      shield() { this.playFile('218_escudo_curacion.mp3', 0.6, () => this.tone(360, 720, 0.18, 'sine', 0.11)); },
      damage() { this.tone(105, 44, 0.16, 'sawtooth', 0.16); },
      kill() { this.playFile('214_headshot_baja.mp3', 0.72, () => { this.tone(520, 780, 0.09, 'triangle', 0.12); this.tone(780, 1040, 0.12, 'triangle', 0.12, 0.06); }); },
      roundWin() { this.tone(523, 523, 0.14, 'triangle', 0.12, 0); this.tone(659, 659, 0.14, 'triangle', 0.12, 0.12); this.tone(784, 784, 0.28, 'triangle', 0.14, 0.24); },
      roundLose() { this.tone(330, 293, 0.18, 'sawtooth', 0.08, 0); this.tone(262, 220, 0.28, 'sawtooth', 0.09, 0.16); }
    };

    // =========================================================================
    //  STATE
    // =========================================================================
    let appState = 'lobby';
    let gameMode = '5v5', selectedWorld = 'vortex', roundMapOrder = [], currentMapDef = null;
    let editDragActive = false, editDragMode = 0, lastEditTileIdx = -1, mmInterval = null, loadInterval = null;
    const WIN_ROUNDS = 5;

    let match = { teamAScore:0, teamBScore:0, round:1, roundTimer:450, stormRadius:96, stormTargetX:0, stormTargetZ:0, buyTimer:0, shopGraceTimer:0, roundEndDelay:0, kills:0, deaths:0, damage:0, headshots:0, credits:600 };
    const player = {
      alive:true, hp:200, maxHp:200, shield:50, maxShield:50,
      shieldsStock:1, maxShieldsStock:2, heals:1, maxHeals:3, walls:4, maxWalls:8, stairs:4, maxStairs:8,
      pos: new THREE.Vector3(0, 1.75, 42), vel: new THREE.Vector3(),
      yaw:0, pitch:0, roll:0, grounded:true, prevGrounded:true, landDip:0,
      slot:0, ammo:[30, 36, Infinity], reserve:[150, 144, Infinity],
      fireCd:0, reloading:false, reloadTimer:0, healing:false, healTimer:0,
      shieldDrinking:false, shieldDrinkTimer:0, revivingTarget:null, reviveTimer:0,
      ads:false, sprinting:false, crouching:false,
      sliding:false, slideTimer:0, slideCd:0, slideDir:new THREE.Vector3(),
      buildMode:false, editingWall:null,
      inspectTimer:0, punchSide:1, punchTimer:0, recoilOffset:0, bobTime:0,
      hitmarkerTimer:0, switchTimer:0, dmgFlash:0, bloodFlash:0, stunTimer:0, bleedTimer:0, bleedTick:0, hitShake:0, flinchPitch:0, flinchRoll:0, healFlash:0, shieldFlash:0, stormFlash:0, stairMode:false
    };

    const keys = {};
    let mouseDown = false, dragLooking = false, lastDragX = 0, lastDragY = 0;
    let mouseMovePulse = 0, rebindingKey = null, custTarget = 'pri', shopOpen = false;
    const floatingDmg = [];

    // =========================================================================
    //  THREE.JS SCENE
    // =========================================================================
    const canvas = document.getElementById('game-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x88b9dc);
    scene.fog = new THREE.FogExp2(0xb6d0e4, 0.0056);

    const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.08, 320);
    scene.add(camera);

    scene.add(new THREE.HemisphereLight(0xfff9ee, 0x6f7a6d, 0.92));
    const sun = new THREE.DirectionalLight(0xfff0d6, 1.15);
    sun.position.set(55, 76, 38); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    const sc = 68; sun.shadow.camera.left = -sc; sun.shadow.camera.right = sc; sun.shadow.camera.top = sc; sun.shadow.camera.bottom = -sc;
    scene.add(sun);

    // 5 MAPAS BASE OFICIALES DE VORTEX STRIKE (Editables desde Vortex Studio [F9])
    const WORLDS = {
      vortex: {
        name: 'VORTEX',
        accent: '#0ea5e9',
        maps: [
          { id: 'distrito_cero',      name: 'Distrito Cero',      desc: 'Arena táctica diurna de concreto claro con acentos azul y rojo.',   sky: 0x60a5fa, fog: 0x93c5fd, ground: '#64748b', groundAlt: '#526074', grid: 'rgba(255,255,255,0.14)', stripA: 0x0ea5e9, stripB: 0xef4444, mid: 0xf59e0b, wall: 0xe2e8f0, roof: 0xdc2626, trunk: 0x6b4226, leaf: 0x16a34a, theme: 'arena',   trees: 10, layout: 0 },
          { id: 'puerto_industrial',  name: 'Puerto Industrial',  desc: 'Muelle al atardecer con contenedores azul y naranja y bodegas.',     sky: 0x3b82f6, fog: 0x7dd3fc, ground: '#78716c', groundAlt: '#68625d', grid: 'rgba(30,41,59,0.16)',   stripA: 0x0284c7, stripB: 0xea580c, mid: 0xfbbf24, wall: 0xd6d3d1, roof: 0x1e3a8a, trunk: 0x5c3d2e, leaf: 0x22c55e, theme: 'pirate',  trees: 8,  layout: 1 },
          { id: 'base_artica',        name: 'Base Ártica',        desc: 'Instalación nevada de alto contraste con módulos de acero y hielo.', sky: 0x93c5fd, fog: 0xdbeafe, ground: '#cbd5e1', groundAlt: '#b8c4d4', grid: 'rgba(14,165,233,0.18)', stripA: 0x0284c7, stripB: 0x2563eb, mid: 0x38bdf8, wall: 0xf8fafc, roof: 0x1d4ed8, trunk: 0x475569, leaf: 0x38bdf8, theme: 'arena',   trees: 10, layout: 2 },
          { id: 'desierto_rojo',      name: 'Desierto Rojo',      desc: 'Complejo arenoso cálido con coberturas de terracota y bastiones.',   sky: 0xf59e0b, fog: 0xfcd34d, ground: '#c28b5a', groundAlt: '#ae7a4c', grid: 'rgba(92,45,12,0.14)',   stripA: 0xd97706, stripB: 0xb91c1c, mid: 0xfef08a, wall: 0xf5deb3, roof: 0x9a3412, trunk: 0x5c3d2e, leaf: 0x65a30d, theme: 'arena',   trees: 8,  layout: 3 },
          { id: 'fortaleza_nocturna', name: 'Fortaleza Nocturna', desc: 'Arena competitiva nocturna iluminada con neón cian y carmesí.',      sky: 0x0f172a, fog: 0x1e293b, ground: '#1e293b', groundAlt: '#172030', grid: 'rgba(56,189,248,0.18)', stripA: 0x0ea5e9, stripB: 0xf43f5e, mid: 0x38bdf8, wall: 0x334155, roof: 0xbe123c, trunk: 0x334155, leaf: 0x0ea5e9, theme: 'scifi',   trees: 8,  layout: 4 }
        ]
      }
    };
    window.VORTEX_MAPS = WORLDS.vortex.maps;
    function shuffleArr(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    function makeGroundTex(c1 = '#4f9c54', c2 = '#428a47', gridCol = 'rgba(20,50,20,0.12)') {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const g = c.getContext('2d'); g.fillStyle = c1; g.fillRect(0, 0, 512, 512);
      g.fillStyle = c2;
      for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if ((x + y) % 2 === 0) g.fillRect(x * 128, y * 128, 128, 128);
      // Subtle grass/surface texture specks
      for (let i = 0; i < 420; i++) {
        g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
        g.fillRect(Math.random() * 512, Math.random() * 512, 3 + Math.random() * 5, 2 + Math.random() * 3);
      }
      g.strokeStyle = gridCol; g.lineWidth = 2;
      for (let i = 0; i <= 512; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
      const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(18, 18); return tex;
    }
    function makeWallTex() {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d'); g.fillStyle = '#475569'; g.fillRect(0, 0, 128, 128);
      g.strokeStyle = '#94a3b8'; g.lineWidth = 6; g.strokeRect(4, 4, 120, 120);
      g.strokeStyle = 'rgba(56,189,248,0.45)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(12, 64); g.lineTo(116, 64); g.moveTo(64, 12); g.lineTo(64, 116); g.stroke();
      return new THREE.CanvasTexture(c);
    }
    function makeMuzzleTex(innerCol, outerCol) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.24, innerCol);
      gr.addColorStop(0.55, outerCol);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      // Soft 4-point star flare
      g.fillStyle = 'rgba(255,255,255,0.65)';
      g.beginPath(); g.ellipse(64, 64, 52, 6, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(64, 64, 6, 52, 0, 0, Math.PI * 2); g.fill();
      return new THREE.CanvasTexture(c);
    }
    const playerWallTex = makeWallTex();
    const ARENA_HALF = 78;

    const mapGroup = new THREE.Group(); scene.add(mapGroup);
    let obstacles = [], spawnGates = [], doors = [], editableWalls = [], editableStairs = [];

    function addStrip(x, z, w, d, color) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.28 }));
      m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02, z); mapGroup.add(m);
    }
    function addBlock(x, z, w, h, d, color, y = null, stripe = null) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.68, metalness: 0.06 }));
      mesh.position.set(x, y === null ? h / 2 : y, z); mesh.castShadow = true; mesh.receiveShadow = true; mapGroup.add(mesh);
      if (stripe !== null) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.28, d + 0.06), new THREE.MeshStandardMaterial({ color: stripe }));
        st.position.set(x, h * 0.72, z); mapGroup.add(st);
      }
      const obj = { minX:x-w/2, maxX:x+w/2, minZ:z-d/2, maxZ:z+d/2, height:h, mesh, isWall:false, active:true };
      obstacles.push(obj); return obj;
    }
    const houseStairs = [];
    function addHouse(cx, cz, w, d, h, wallColor, roofColor, doorSide = 'south', floors = 1) {
      const t = 0.55, doorW = 3.2;
      const totalH = h * floors;
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 }));
      pad.rotation.x = -Math.PI / 2; pad.position.set(cx, 0.03, cz); mapGroup.add(pad);

      // Floor slabs for 2 & 3 story buildings
      for (let f = 1; f < floors; f++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(w - 0.6, 0.35, d - 0.6), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
        slab.position.set(cx, f * h, cz); slab.receiveShadow = true; mapGroup.add(slab);
      }

      // Roof + balcony railings
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.55, d + 0.9), new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.7 }));
      roof.position.set(cx, totalH + 0.25, cz); roof.castShadow = true; roof.receiveShadow = true; mapGroup.add(roof);
      const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });
      [cx - w/2, cx + w/2].forEach(rx => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.95, d + 0.5), railMat); r.position.set(rx, totalH + 0.98, cz); mapGroup.add(r); });
      [cz - d/2, cz + d/2].forEach(rz => { const r = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.95, 0.2), railMat); r.position.set(cx, totalH + 0.98, rz); mapGroup.add(r); });

      // Side & back walls (full height for multi-story)
      addBlock(cx - w/2, cz, t, totalH, d, wallColor); addBlock(cx + w/2, cz, t, totalH, d, wallColor);
      const winMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.2, transparent: true, opacity: 0.7 });
      for (let f = 0; f < floors; f++) {
        const wy = f * h + 2.4;
        [-1, 1].forEach(side => {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.5, 2.8), winMat);
          win.position.set(cx + side * (w/2), wy, cz); mapGroup.add(win);
        });
      }

      const frontZ = doorSide === 'south' ? cz + d/2 : cz - d/2, backZ = doorSide === 'south' ? cz - d/2 : cz + d/2;
      addBlock(cx, backZ, w, totalH, t, wallColor);
      const seg = (w - doorW) / 2;
      addBlock(cx - (doorW + seg)/2, frontZ, seg, totalH, t, wallColor);
      addBlock(cx + (doorW + seg)/2, frontZ, seg, totalH, t, wallColor);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.2, totalH - 3.1, t), new THREE.MeshStandardMaterial({ color: wallColor }));
      lintel.position.set(cx, 3.1 + (totalH - 3.1)/2, frontZ); mapGroup.add(lintel);

      // Detailed interactive door: outer frame + recessed panels + golden doorknob + indicator light!
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
      const fTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.5, 0.28, 0.42), frameMat); fTop.position.set(cx, 3.05, frontZ); mapGroup.add(fTop);
      const fL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.1, 0.42), frameMat); fL.position.set(cx - doorW/2 - 0.12, 1.55, frontZ); mapGroup.add(fL);
      const fR = fL.clone(); fR.position.x = cx + doorW/2 + 0.12; mapGroup.add(fR);
      const pivot = new THREE.Group(); pivot.position.set(cx - doorW/2, 0, frontZ);
      const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.18, 2.98, 0.28), new THREE.MeshStandardMaterial({ color: 0x7c3f18, roughness: 0.55 }));
      doorMesh.position.set(doorW/2, 1.475, 0); doorMesh.castShadow = true;
      const panelTop = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.75, 0.95, 0.3), new THREE.MeshStandardMaterial({ color: 0x5c2c0e, roughness: 0.6 })); panelTop.position.set(doorW/2, 2.1, 0);
      const panelBot = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.75, 0.95, 0.3), new THREE.MeshStandardMaterial({ color: 0x5c2c0e, roughness: 0.6 })); panelBot.position.set(doorW/2, 0.85, 0);
      const knobMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 });
      const knobF = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), knobMat); knobF.position.set(doorW - 0.42, 1.38, 0.2);
      const knobB = knobF.clone(); knobB.position.z = -0.2;
      const doorGlow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.6, 0.32), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); doorGlow.position.set(doorW - 0.18, 1.48, 0);
      pivot.add(doorMesh, panelTop, panelBot, knobF, knobB, doorGlow); mapGroup.add(pivot);
      const doorObs = { minX:cx-doorW/2, maxX:cx+doorW/2, minZ:frontZ-0.35, maxZ:frontZ+0.35, height:2.95, mesh:doorMesh, isWall:false, active:true };
      obstacles.push(doorObs); doors.push({ pivot, open:false, angle:0, pos:new THREE.Vector3(cx, 1.5, frontZ), obs:doorObs });

      // Exterior walkable ramp up to the 2nd floor / roof for multi-story houses!
      if (floors >= 2) {
        const rampW = 2.8, rampLen = Math.hypot(h * 1.4, totalH * 0.55);
        const sideX = cx + w/2 + rampW/2 + 0.35;
        const rampMesh = new THREE.Mesh(new THREE.BoxGeometry(rampW, 0.35, 11.5), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 }));
        const ang = Math.atan2(h, 10.5);
        rampMesh.rotation.x = -ang; rampMesh.position.set(sideX, h / 2, cz);
        rampMesh.castShadow = true; rampMesh.receiveShadow = true; mapGroup.add(rampMesh);
        houseStairs.push({ minX: sideX - rampW/2, maxX: sideX + rampW/2, minZ: cz - 5.8, maxZ: cz + 5.8, zStart: cz + 5.8, zEnd: cz - 5.8, yStart: 0, yEnd: h });
      }
      addBlock(cx, cz, 1.8, 1.25, 1.8, 0x92400e);
    }

    function addTree(x, z, trunkCol = 0x6f5135, leafCol = 0x2d7a4f) {
      const g = new THREE.Group();
      const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 2.4), new THREE.MeshStandardMaterial({ color: 0x5f6359, roughness: 0.9 })); p.position.y = 0.22;
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 4.0, 7), new THREE.MeshStandardMaterial({ color: trunkCol })); tr.position.y = 2.1; tr.castShadow = true;
      const cr1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.15, 0), new THREE.MeshStandardMaterial({ color: leafCol, roughness: 0.85 })); cr1.position.y = 4.6; cr1.scale.set(1.18, 0.82, 1.18); cr1.castShadow = true;
      const cr2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 0), new THREE.MeshStandardMaterial({ color: leafCol, roughness: 0.85 })); cr2.position.set(0.4, 5.7, 0.2); cr2.castShadow = true;
      g.add(p, tr, cr1, cr2); g.position.set(x, 0, z); mapGroup.add(g);
      obstacles.push({ minX:x-1.2, maxX:x+1.2, minZ:z-1.2, maxZ:z+1.2, height:1.5, mesh:p, isWall:false, active:true });
    }
    function addTorii(x, z, col = 0xdc2626) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 });
      const top = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.7, 0.9), mat); top.position.y = 6.2;
      const sub = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.45, 0.55), new THREE.MeshStandardMaterial({ color: 0x1e1b1b })); sub.position.y = 5.3;
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 6.2, 8), mat); pL.position.set(-3.1, 3.1, 0);
      const pR = pL.clone(); pR.position.x = 3.1;
      g.add(top, sub, pL, pR); g.position.set(x, 0, z); mapGroup.add(g);
    }
    function makeSpawnLogoTex(label) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const ctx = c.getContext('2d');
      const grd = ctx.createLinearGradient(0, 0, 0, 256);
      grd.addColorStop(0, 'rgba(249,115,22,0.52)');
      grd.addColorStop(0.5, 'rgba(234,88,12,0.28)');
      grd.addColorStop(1, 'rgba(249,115,22,0.58)');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, 512, 256);
      ctx.strokeStyle = 'rgba(255,237,213,0.92)'; ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 492, 236);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 46px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('VORTEX STRIKE', 256, 118);
      ctx.fillStyle = '#fed7aa'; ctx.font = 'bold 24px sans-serif';
      ctx.fillText(label || 'ZONA DE COMPRA • [T] TIENDA', 256, 166);
      return new THREE.CanvasTexture(c);
    }
    function createSpawnGate(z, color) {
      const isTeamA = z > 0;
      const centerZ = isTeamA ? 58 : -58;
      const bw = 20, bh = 4.6, bd = 14;
      const frontZ = isTeamA ? centerZ - bd / 2 : centerZ + bd / 2;
      const backZ  = isTeamA ? centerZ + bd / 2 : centerZ - bd / 2;
      const grp = new THREE.Group();
      const wallCol = 0xf97316;
      const sideMat = new THREE.MeshBasicMaterial({ color: wallCol, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false });
      const frontTex = makeSpawnLogoTex('ZONA DE COMPRA • [T] TIENDA');
      const frontMat = new THREE.MeshBasicMaterial({ map: frontTex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
      const fWall = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.24), frontMat); fWall.position.set(0, bh / 2, frontZ);
      const bWall = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.24), sideMat);  bWall.position.set(0, bh / 2, backZ);
      const lWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, bh, bd), sideMat);  lWall.position.set(-bw / 2, bh / 2, centerZ);
      const rWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, bh, bd), sideMat);  rWall.position.set(bw / 2, bh / 2, centerZ);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(bw, bh, bd)),
        new THREE.LineBasicMaterial({ color: 0xfb923c })
      );
      edges.position.set(0, bh / 2, centerZ);
      grp.add(fWall, bWall, lWall, rWall, edges);
      grp.visible = false;
      mapGroup.add(grp);
      const walls = [
        { minX: -bw/2, maxX: bw/2, minZ: frontZ - 0.3, maxZ: frontZ + 0.3, height: bh },
        { minX: -bw/2, maxX: bw/2, minZ: backZ - 0.3,  maxZ: backZ + 0.3,  height: bh },
        { minX: -bw/2 - 0.3, maxX: -bw/2 + 0.3, minZ: centerZ - bd/2, maxZ: centerZ + bd/2, height: bh },
        { minX:  bw/2 - 0.3, maxX:  bw/2 + 0.3, minZ: centerZ - bd/2, maxZ: centerZ + bd/2, height: bh },
      ];
      walls.forEach(w => {
        const o = Object.assign({}, w, { mesh: grp, isWall: false, active: false });
        obstacles.push(o); spawnGates.push(o);
      });
    }

    function buildWorldMap(worldId, mapDef) {
      while (mapGroup.children.length) mapGroup.remove(mapGroup.children[0]);
      obstacles = []; spawnGates = []; doors = []; houseStairs.length = 0; currentMapDef = mapDef;
      if (appState !== 'lobby') {
        scene.background = new THREE.Color(mapDef.sky);
        scene.fog = new THREE.FogExp2(mapDef.fog, 0.0052);
        if (SFX._isHttp && SFX._isHttp() && typeof VORTEX_TEX_LOADER !== 'undefined') {
          try {
            VORTEX_TEX_LOADER.load('./assets/textures/420_cielo_skybox.jpg', tex => {
              if (appState !== 'lobby') { scene.background = tex; }
            }, undefined, () => {});
          } catch (_) {}
        }
      }
      const floorMat = new THREE.MeshStandardMaterial({ map: makeGroundTex(mapDef.ground, mapDef.groundAlt, mapDef.grid), roughness: 0.92 });
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_HALF * 2.5, ARENA_HALF * 2.5), floorMat);
      fl.userData.edLabel = 'Piso del Mapa'; fl.userData.isFloor = true;
      fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; mapGroup.add(fl);
      if (SFX._isHttp && SFX._isHttp() && typeof VORTEX_TEX_LOADER !== 'undefined') {
        const mn = String(mapDef.name || '').toLowerCase();
        const floorFile = mn.includes('puerto') ? '402_puerto_industrial_piso.png'
          : (mn.includes('ártic') || mn.includes('artic')) ? '403_base_artica_piso.png'
          : mn.includes('desierto') ? '404_desierto_rojo_piso.png'
          : mn.includes('fortaleza') ? '405_fortaleza_nocturna_piso.png'
          : '401_distrito_cero_piso.png';
        try {
          VORTEX_TEX_LOADER.load('./assets/textures/' + floorFile, tex => {
            tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 16);
            floorMat.map = tex; floorMat.needsUpdate = true;
          }, undefined, () => {});
        } catch (_) {}
      }
      addStrip(0, 56, 62, 12, mapDef.stripA); addStrip(0, -56, 62, 12, mapDef.stripB); addStrip(0, 0, 140, 2.6, mapDef.mid);

      // Perimeter walls (156x156 arena!)
      const pWallStart = mapGroup.children.length;
      addBlock(0, -ARENA_HALF, ARENA_HALF * 2 + 2, 8.5, 2.4, mapDef.wall, null, mapDef.stripB);
      addBlock(0, ARENA_HALF, ARENA_HALF * 2 + 2, 8.5, 2.4, mapDef.wall, null, mapDef.stripA);
      addBlock(-ARENA_HALF, 0, 2.4, 8.5, ARENA_HALF * 2 + 2, mapDef.wall);
      addBlock(ARENA_HALF, 0, 2.4, 8.5, ARENA_HALF * 2 + 2, mapDef.wall);
      if (SFX._isHttp && SFX._isHttp() && typeof VORTEX_TEX_LOADER !== 'undefined') {
        try {
          const pWallObjs = mapGroup.children.slice(pWallStart);
          VORTEX_TEX_LOADER.load('./assets/textures/413_pared_perimetral.png', tex => {
            tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(10, 1);
            pWallObjs.forEach(o => { if (o.isMesh && o.material && !o.material.emissiveIntensity) { o.material.map = tex; o.material.needsUpdate = true; } });
          }, undefined, () => {});
        } catch (_) {}
      }

      // BIGGER multi-zone houses & compounds across flanks + mid + spawn approaches
      const layouts = [
        [[-42,26,16,12,'south'],[42,26,16,12,'south'],[-42,-26,16,12,'north'],[42,-26,16,12,'north'],[0,0,15,11,'south'],[-18,-4,10,9,'south'],[18,4,10,9,'north']],
        [[-36,18,18,12,'south'],[36,-18,18,12,'north'],[0,0,14,12,'south'],[-46,-28,13,11,'north'],[46,28,13,11,'south']],
        [[-44,0,16,16,'south'],[44,0,16,16,'north'],[-20,30,14,10,'south'],[20,-30,14,10,'north'],[0,-12,11,9,'south']],
        [[-34,26,16,12,'south'],[34,26,16,12,'south'],[0,-18,18,12,'south'],[-48,-18,12,12,'north'],[48,-18,12,12,'north']],
        [[-26,-24,15,13,'north'],[26,24,15,13,'south'],[-44,24,14,10,'south'],[44,-24,14,10,'north'],[0,2,12,10,'south']],
        [[-38,24,16,12,'south'],[38,-24,16,12,'north'],[-38,-28,14,11,'north'],[38,28,14,11,'south'],[0,0,12,9,'north']],
      ];
      const houseSet = layouts[mapDef.layout % layouts.length];
      houseSet.forEach((h, idx) => addHouse(h[0], h[1], h[2], h[3], 4.8, mapDef.wall, mapDef.roof, h[4], idx === 0 ? 3 : (idx <= 2 ? 2 : 1)));

      // Distributed flank cover, bunkers, crates & open lanes (NOT just mid!)
      const coverBlocks = [
        [-16, 14, 6.5, 2.5, 2.4, mapDef.stripA], [16, -14, 6.5, 2.5, 2.4, mapDef.stripB],
        [0, 36, 11, 2.0, 2.2, 0x475569], [0, -36, 11, 2.0, 2.2, 0x475569],
        [-58, 0, 3.6, 4.2, 18, 0x475569], [58, 0, 3.6, 4.2, 18, 0x475569],
        [-28, 42, 6, 2.6, 3.2, mapDef.stripA], [28, 42, 6, 2.6, 3.2, mapDef.stripA],
        [-28, -42, 6, 2.6, 3.2, mapDef.stripB], [28, -42, 6, 2.6, 3.2, mapDef.stripB],
        [-60, 36, 8, 3.2, 4, 0x52525b], [60, 36, 8, 3.2, 4, 0x52525b],
        [-60, -36, 8, 3.2, 4, 0x52525b], [60, -36, 8, 3.2, 4, 0x52525b],
        [-18, -22, 4.5, 2.4, 4.5, 0x78350f], [18, 22, 4.5, 2.4, 4.5, 0x78350f],
        [-54, 16, 4, 2.2, 6, 0x64748b], [54, -16, 4, 2.2, 6, 0x64748b],
      ];
      coverBlocks.forEach(b => addBlock(b[0], b[1], b[2], b[3], b[4], b[5], null, mapDef.mid));

      // Theme landmarks
      if (mapDef.theme === 'shinobi' || mapDef.theme === 'yashin') { addTorii(0, 22, mapDef.stripB); addTorii(0, -22, mapDef.stripB); addTorii(-28, 0, mapDef.mid); addTorii(28, 0, mapDef.mid); }
      if (mapDef.theme === 'pirate') { addStrip(-62, 0, 22, 140, 0x0284c7); addBlock(-66, 0, 10, 2.5, 36, 0x78350f, null, 0xf59e0b); }
      if (mapDef.theme === 'scifi') {
        [[-50, 0], [50, 0], [-24, -46], [24, 46]].forEach(p => {
          const pylon = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.9, 9.5, 10), new THREE.MeshStandardMaterial({ color: mapDef.mid, emissive: mapDef.mid, emissiveIntensity: 0.45 }));
          pylon.position.set(p[0], 4.75, p[1]); mapGroup.add(pylon);
        });
      }

      // Rich tree groves distributed on corners, flanks & open zones
      const treeSpots = [
        [-64,-52],[64,-52],[-64,52],[64,52],[-52,0],[52,0],
        [-66,-22],[66,-22],[-66,22],[66,22],[-26,-52],[26,-52],
        [-26,52],[26,52],[-56,-42],[56,-42],[-56,42],[56,42],
        [-14,-12],[14,12],[-44,-12],[44,12],[-34,-36],[34,36]
      ];
      treeSpots.slice(0, Math.min(treeSpots.length, mapDef.trees + 4)).forEach(t => addTree(t[0], t[1], mapDef.trunk, mapDef.leaf));

      createSpawnGate(48, mapDef.stripA); createSpawnGate(-48, mapDef.stripB);
      const hudMap = document.getElementById('hud-map-lbl');
      if (hudMap) hudMap.textContent = `${WORLDS[worldId].name} • ${mapDef.name}`;
    }

    const stormMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1, 80, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x9333ea, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
    );
    stormMesh.position.y = 40; stormMesh.visible = false; scene.add(stormMesh);
    const STORM_DURATION = 450; // 7.5 minutes full close!

    // =========================================================================
    //  3D LOBBY HERO STAGE (SCULPTED CHARACTERS: BAKI, MISA, OPERADOR VX)
    // =========================================================================
    const lobbyStage = new THREE.Group();
    lobbyStage.position.set(0, 140, 0);
    scene.add(lobbyStage);

    // Studio Hangar Backdrop — Vibrant Blue & Crimson Esports Palette (balanced warm key for skin)
    const stLight1 = new THREE.PointLight(0x3b82f6, 1.35, 16); stLight1.position.set(-3.2, 3.2, 2.0); lobbyStage.add(stLight1);
    const stLight2 = new THREE.PointLight(0xef4444, 1.15, 16); stLight2.position.set(3.2, 3.0, 1.8); lobbyStage.add(stLight2);
    const stKey = new THREE.DirectionalLight(0xfff5e8, 0.62); stKey.position.set(1.2, 5.0, 4.4); lobbyStage.add(stKey);

    // Rich deep-navy reflective hangar floor + dual glowing pedestal rings
    const hangarFloor = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.8, 0.2, 48), new THREE.MeshStandardMaterial({ color: 0x142036, roughness: 0.38, metalness: 0.55 }));
    hangarFloor.position.y = -0.14; lobbyStage.add(hangarFloor);

    // Atmospheric backdrop wall with glowing crimson banners & blue pillar accents
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 8, 0.4), new THREE.MeshStandardMaterial({ color: 0x0f192d, roughness: 0.72, metalness: 0.25 }));
    backWall.position.set(0, 3.2, -5.2); lobbyStage.add(backWall);
    [-2.7, 2.7].forEach(bx => {
      const banner = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.9, 0.08), new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0x7f1d1d, emissiveIntensity: 0.45, roughness: 0.55 }));
      banner.position.set(bx, 2.8, -4.92); lobbyStage.add(banner);
      const bTrim = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.09, 0.1), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      bTrim.position.set(bx, 4.25, -4.9); lobbyStage.add(bTrim);
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.4, 0.42), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 }));
      pillar.position.set(bx * 1.48, 2.8, -4.85); lobbyStage.add(pillar);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.8, 0.12), new THREE.MeshBasicMaterial({ color: bx < 0 ? 0x38bdf8 : 0xf43f5e }));
      strip.position.set(bx * 1.48, 2.8, -4.62); lobbyStage.add(strip);
    });
    const centerGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.14 }));
    centerGlow.position.set(0, 2.9, -4.95); lobbyStage.add(centerGlow);

    const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.24, 0.14, 40), new THREE.MeshStandardMaterial({ color: 0x182336, metalness: 0.68, roughness: 0.28 }));
    pedBase.position.y = 0.03; lobbyStage.add(pedBase);
    const pedGlow = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.038, 12, 48), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    pedGlow.rotation.x = Math.PI / 2; pedGlow.position.y = 0.1; lobbyStage.add(pedGlow);
    const pedOuter = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.02, 10, 48), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    pedOuter.rotation.x = Math.PI / 2; pedOuter.position.y = 0.015; lobbyStage.add(pedOuter);

    const SQUAD_POS = [[-1.65, -0.55], [1.65, -0.55], [-3.15, -1.1], [3.15, -1.1]];
    const squadGroup3D = new THREE.Group(); lobbyStage.add(squadGroup3D);
    SQUAD_POS.forEach(([px, pz]) => {
      const sPad = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.1, 28), new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.4 }));
      sPad.position.set(px, 0.01, pz); lobbyStage.add(sPad);
      const sRim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.022, 8, 32), new THREE.MeshBasicMaterial({ color: 0x64748b }));
      sRim.rotation.x = Math.PI / 2; sRim.position.set(px, 0.06, pz); lobbyStage.add(sRim);
    });

    const lobbyHoloRing = null; // Removed floating ring for a cleaner tactical look

    const lobbyHeroPivot = new THREE.Group();
    lobbyHeroPivot.position.y = 0.1;
    lobbyStage.add(lobbyHeroPivot);

    function addSculptPart(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz);
      m.castShadow = true; parent.add(m); return m;
    }

    // =========================================================================
    //  VORTEX_BASE_RIG — MODELO BASE OFICIAL (2.02 m, curvas suaves + postura natural)
    //  Todos los jugadores y bots usan este mismo molde base. Las futuras skins
    //  se sincronizan por skinId (window.VORTEX_SYNC_SKIN) para que todos las vean.
    // =========================================================================
    window.VORTEX_ASSETS = {
      modelsPath: './assets/models/',
      texturesPath: './assets/textures/',
      uiPath: './assets/ui/',
      audioPath: './assets/audio/',
      gifsPath: './assets/gifs/',
      weapons: {
        ak47:   { model: '101_ak47.glb',   reload: '102_ak47_reload.glb',   icon: '103_ak47_icono.png' },
        m4a1:   { model: '104_m4a1.glb',   reload: '105_m4a1_reload.glb',   icon: '106_m4a1_icono.png' },
        scarh:  { model: '107_scarh.glb',  reload: '108_scarh_reload.glb',  icon: '109_scarh_icono.png' },
        auga3:  { model: '110_auga3.glb',  reload: '111_auga3_reload.glb',  icon: '112_auga3_icono.png' },
        mp5:    { model: '113_mp5.glb',    reload: '114_mp5_reload.glb',    icon: '115_mp5_icono.png' },
        ump45:  { model: '116_ump45.glb',  reload: '117_ump45_reload.glb',  icon: '118_ump45_icono.png' },
        vector: { model: '119_vector.glb', reload: '120_vector_reload.glb', icon: '121_vector_icono.png' },
        p90:    { model: '122_p90.glb',    reload: '123_p90_reload.glb',    icon: '124_p90_icono.png' },
        punos:  { model: '125_punos.glb',  reload: null,                    icon: null }
      },
      characters: {
        base: '301_personaje_base.glb', baseIcon: '302_personaje_base_icono.png',
        extra1: '303_skin_extra_1.glb', extra2: '304_skin_extra_2.glb', extra3: '305_skin_extra_3.glb',
        hangarLobby: '306_hangar_lobby.glb'
      },
      maps: {
        floors: {
          distrito_cero: '401_distrito_cero_piso.png',
          puerto_industrial: '402_puerto_industrial_piso.png',
          base_artica: '403_base_artica_piso.png',
          desierto_rojo: '404_desierto_rojo_piso.png',
          fortaleza_nocturna: '405_fortaleza_nocturna_piso.png'
        },
        props: {
          casa1: '410_casa_1_piso.glb', casa2: '411_casa_2_pisos.glb', casa3: '412_casa_3_pisos.glb',
          caja: '414_caja_cobertura.glb', arbol: '415_arbol_estandar.glb',
          puerta: '416_puerta_interactiva.glb', contenedor: '419_contenedor_industrial.glb'
        },
        textures: {
          paredPerimetral: '413_pared_perimetral.png', muroEditable: '417_muro_editable.png',
          escaleraJugador: '418_escalera_jugador.png', skybox: '420_cielo_skybox.jpg',
          fogonazo: '126_fogonazo.png', dano: '513_textura_dano.png'
        }
      },
      ui: {
        logo: '501_logo_vortex.png', lobbyBg: '502_fondo_lobby.png',
        ranks: {
          bronce: '503_emblema_rango_bronce.png', plata: '503_emblema_rango_plata.png', oro: '503_emblema_rango_oro.png',
          platino: '504_emblema_rango_platino.png', diamante: '504_emblema_rango_diamante.png', maestro: '504_emblema_rango_maestro.png'
        },
        sidebar: { principal: '505_icono_principal.png', tienda: '505_icono_tienda.png', misiones: '505_icono_misiones.png', pase: '505_icono_pase.png' },
        modeThumb: '506_miniatura_modo.png', shopFrameGif: '507_marco_tienda.gif',
        gadgets: { botiquin: '508_icono_botiquin.png', escudo: '508_icono_escudo.png', muro: '508_icono_muro.png', escalera: '508_icono_escalera.png' },
        loadingBg: '509_fondo_carga.jpg', searchingBg: '511_fondo_buscando.jpg', minimapFrame: '512_marco_minimapa.png',
        passBanner: '601_banner_pase.png', creditsIcon: '602_icono_creditos.png', frameIcon: '603_icono_marco.png',
        weaponStyleIcon: '604_icono_estilo_arma.png', badgeIcon: '605_icono_insignia.png',
        epics: ['606_recompensa_epica_25.png', '606_recompensa_epica_50.png', '606_recompensa_epica_75.png', '606_recompensa_epica_100.png'],
        missions: { diaria: '607_icono_mision_diaria.png', semanal: '607_icono_mision_semanal.png' }
      },
      customModels: {
        baki: './assets/models/301_personaje_base.glb',
        misa: './assets/models/303_skin_extra_1.glb',
        tactical: './assets/models/304_skin_extra_2.glb'
      },
      customTextures: {}
    };
    window.VORTEX_WEAPON_MODELS = {};
    const VORTEX_TEX_LOADER = new THREE.TextureLoader();
    const VORTEX_GLTF_LOADER = (typeof THREE.GLTFLoader !== 'undefined') ? new THREE.GLTFLoader() : null;

    // Textura procedural de tela/denim sutil (estilo figura de vinilo/tela de la referencia)
    function makeClothTexture(baseHex, grainAlpha = 0.08) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#' + baseHex.toString(16).padStart(6, '0');
      ctx.fillRect(0, 0, 128, 128);
      for (let y = 0; y < 128; y += 2) {
        for (let x = 0; x < 128; x += 2) {
          const v = ((x * 37 + y * 17) ^ (x * y)) & 255;
          const lum = v > 128 ? 255 : 0;
          ctx.fillStyle = `rgba(${lum},${lum},${lum},${(grainAlpha * (0.4 + (v % 10) / 16)).toFixed(3)})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
      // Subtle woven diagonal lines
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let i = -128; i < 256; i += 6) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 128, 128); ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      return tex;
    }

    function makeBumpNoiseTexture() {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(128, 128);
      for (let i = 0; i < img.data.length; i += 4) {
        const n = 112 + Math.floor(Math.random() * 34);
        img.data[i] = img.data[i+1] = img.data[i+2] = n; img.data[i+3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      return tex;
    }
    const VORTEX_BUMP_TEX = makeBumpNoiseTexture();

    // Helper para piezas con bordes biselados nítidos (exacto al estilo de la referencia)
    function makeRoundedBox(w, h, d, r = 0.03, segs = 3) {
      const cr = Math.min(r, w * 0.35, h * 0.35, d * 0.35);
      const iw = Math.max(0.004, w - cr * 2);
      const ih = Math.max(0.004, h - cr * 2);
      const id = Math.max(0.004, d - cr * 2);
      const s = new THREE.Shape();
      const x = -iw / 2, y = -ih / 2;
      s.moveTo(x, y + cr);
      s.lineTo(x, y + ih - cr);
      s.quadraticCurveTo(x, y + ih, x + cr, y + ih);
      s.lineTo(x + iw - cr, y + ih);
      s.quadraticCurveTo(x + iw, y + ih, x + iw, y + ih - cr);
      s.lineTo(x + iw, y + cr);
      s.quadraticCurveTo(x + iw, y, x + iw - cr, y);
      s.lineTo(x + cr, y);
      s.quadraticCurveTo(x, y, x, y + cr);
      const geo = new THREE.ExtrudeGeometry(s, {
        depth: id,
        bevelEnabled: true,
        bevelThickness: cr,
        bevelSize: cr,
        bevelSegments: segs,
        curveSegments: segs * 2
      });
      geo.center();
      return geo;
    }

    // Medidas estilizadas y equilibradas (altura total 2.02 m, piernas largas, torso atlético)
    window.VORTEX_BASE_RIG = {
      totalHeight: 2.02,
      head:      { w: 0.40,  h: 0.40,  d: 0.38,  y: 1.82,  r: 0.016 },
      neck:      { rTop: 0.086, rBot: 0.096, h: 0.10, y: 1.59 },
      eye:       { w: 0.056, h: 0.056, d: 0.014, x: 0.08,  y: 1.83, z: 0.192 },
      mouth:     { w: 0.118, h: 0.018, d: 0.014, y: 1.735, z: 0.192 },
      torso:     { w: 0.54,  h: 0.60,  d: 0.31,  y: 1.26,  r: 0.016 },
      pelvis:    { w: 0.48,  h: 0.13,  d: 0.29,  y: 0.92,  r: 0.013 },
      sleeve:    { w: 0.20,  h: 0.27,  d: 0.215, x: 0.38,  y: 1.38, r: 0.014 },
      cuff:      { w: 0.214, h: 0.052, d: 0.23,  x: 0.38,  y: 1.23, r: 0.009 },
      forearm:   { w: 0.17,  h: 0.29,  d: 0.185, x: 0.38,  y: 1.07, r: 0.012 },
      hand:      { w: 0.162, h: 0.15,  d: 0.17,  x: 0.38,  y: 0.85 },
      thigh:     { w: 0.23,  h: 0.50,  d: 0.255, x: 0.16,  y: 0.65, r: 0.014 },
      bootCuff:  { w: 0.245, h: 0.072, d: 0.275, x: 0.155, y: 0.39, r: 0.01 },
      bootShin:  { w: 0.218, h: 0.26,  d: 0.248, x: 0.155, y: 0.23, r: 0.011 },
      bootToe:   { w: 0.222, h: 0.105, d: 0.345, x: 0.155, y: 0.08, z: 0.05, r: 0.011 },
      bootSole:  { w: 0.228, h: 0.032, d: 0.354, x: 0.155, y: 0.016, z: 0.05 }
    };

    function makeBlockyHand(skinMatRef, gloveMatRef, cuffMatRef) {
      const grp = new THREE.Group();
      // Muñequera / puño estilo figura articulada
      const wrist = new THREE.Mesh(makeRoundedBox(0.165, 0.042, 0.175, 0.008, 2), gloveMatRef);
      wrist.position.set(0, 0.068, 0);
      // Pinza C-clamp con bisel nítido igual a la referencia (color piel + base gris pizarra)
      // Pinza C-clamp en piezas no solapadas (sin titileo en las esquinas)
      const topBar = new THREE.Mesh(makeRoundedBox(0.158, 0.042, 0.158, 0.006, 2), skinMatRef);
      topBar.position.set(0, 0.026, 0);
      const outer = new THREE.Mesh(makeRoundedBox(0.044, 0.088, 0.154, 0.006, 2), skinMatRef);
      outer.position.set(-0.057, -0.038, 0);
      const inner = new THREE.Mesh(makeRoundedBox(0.044, 0.088, 0.154, 0.006, 2), skinMatRef);
      inner.position.set(0.057, -0.038, 0);
      const botL = new THREE.Mesh(makeRoundedBox(0.054, 0.034, 0.152, 0.005, 2), skinMatRef);
      botL.position.set(-0.044, -0.096, 0);
      const botR = new THREE.Mesh(makeRoundedBox(0.054, 0.034, 0.152, 0.005, 2), skinMatRef);
      botR.position.set(0.044, -0.096, 0);
      [wrist, topBar, outer, inner, botL, botR].forEach(p => { p.castShadow = true; grp.add(p); });
      return grp;
    }

    // Skin principal base unificada para TODOS los jugadores y bots
    function getSkinPalette(skinId, teamOverride) {
      const baseDefault = {
        skin: 0xd69b75, shirt: 0x1f3557, sleeve: 0x1f3557, cuff: 0x2d3748,
        pants: 0x1b3054, boot: 0x232934, bootCuff: 0x364152,
        badge: 0x93c5fd, glove: 0x293548, faceInk: 0x111827
      };
      if (teamOverride === 'A') {
        return Object.assign({}, baseDefault, { cuff: 0x38bdf8, badge: 0x7dd3fc });
      }
      if (teamOverride === 'B') {
        return Object.assign({}, baseDefault, { cuff: 0xe11d48, badge: 0xfb7185 });
      }
      const skins = {
        base:     baseDefault,
        tactical: baseDefault,
        baki:     baseDefault,
        misa:     Object.assign({}, baseDefault, { shirt: 0x18181b, sleeve: 0x18181b, cuff: 0x9f1239, pants: 0x18181b, badge: 0xe11d48, bootCuff: 0x9f1239 })
      };
      return skins[skinId] || baseDefault;
    }

    // Hook preparado para sincronizar skins en multijugador cuando otro jugador se equipe una
    window.VORTEX_SYNC_SKIN = function(actorObj, skinId) {
      if (!actorObj || !skinId) return;
      actorObj.skinId = skinId;
    };

    function buildBlockyRig(skinId, options = {}) {
      const R = window.VORTEX_BASE_RIG;
      const pal = getSkinPalette(skinId, options.teamPalette || null);
      const root = new THREE.Group();
      // Grupo superior (torso + cabeza + brazos) para respiración/inclinación sin despegar los pies del suelo
      const upper = new THREE.Group();
      upper.position.set(0, 0.94, 0);
      root.add(upper);

      const shirtTex = makeClothTexture(pal.shirt, 0.11);
      const pantsTex = makeClothTexture(pal.pants, 0.11);
      const skinM = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.58, metalness: 0.02, bumpMap: VORTEX_BUMP_TEX, bumpScale: 0.002 });
      const shirtM = new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.82, metalness: 0.05, bumpMap: VORTEX_BUMP_TEX, bumpScale: 0.012 });
      const sleeveM = new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.82, metalness: 0.05, bumpMap: VORTEX_BUMP_TEX, bumpScale: 0.012 });
      const cuffM = new THREE.MeshStandardMaterial({ color: pal.cuff, roughness: 0.65, metalness: 0.08, bumpMap: VORTEX_BUMP_TEX, bumpScale: 0.006 });
      const pantsM = new THREE.MeshStandardMaterial({ map: pantsTex, roughness: 0.84, metalness: 0.04, bumpMap: VORTEX_BUMP_TEX, bumpScale: 0.012 });
      const bootM = new THREE.MeshStandardMaterial({ color: pal.boot, roughness: 0.48, metalness: 0.16 });
      const bootCuffM = new THREE.MeshStandardMaterial({ color: pal.bootCuff, roughness: 0.52, metalness: 0.14 });
      const soleM = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.78 });
      const gloveM = new THREE.MeshStandardMaterial({ color: pal.glove, roughness: 0.5, metalness: 0.12 });
      const badgeM = new THREE.MeshStandardMaterial({ color: pal.badge, roughness: 0.42, metalness: 0.18 });
      const inkM = new THREE.MeshBasicMaterial({ color: pal.faceInk });

      if (SFX._isHttp() && window.VORTEX_ASSETS.customTextures && window.VORTEX_ASSETS.customTextures.shirt) {
        try { VORTEX_TEX_LOADER.load(window.VORTEX_ASSETS.customTextures.shirt, tex => { shirtM.map = tex; shirtM.needsUpdate = true; }, undefined, () => {}); } catch (_) {}
      }

      // PELVIS redondeada (base de la cintura, pies fijos abajo)
      addSculptPart(root, makeRoundedBox(R.pelvis.w, R.pelvis.h, R.pelvis.d, R.pelvis.r, 2), pantsM, 0, R.pelvis.y, 0);

      // TORSO atlético con curvas suaves (hombros más anchos, cintura ligera)
      const body = addSculptPart(upper, makeRoundedBox(R.torso.w, R.torso.h, R.torso.d, R.torso.r, 3), shirtM, 0, 0.32, 0);
      body.userData = { part: 'body' };
      // Unión limpia en hombros (silueta nítida de figura)
      // Cuello en T en UNA SOLA PIEZA sin solape interno (cero Z-fighting)
      const collarShape = new THREE.Shape();
      collarShape.moveTo(-0.09, 0.07);
      collarShape.lineTo(0.09, 0.07);
      collarShape.lineTo(0.09, 0.005);
      collarShape.lineTo(0.042, 0.005);
      collarShape.lineTo(0.042, -0.075);
      collarShape.lineTo(-0.042, -0.075);
      collarShape.lineTo(-0.042, 0.005);
      collarShape.lineTo(-0.09, 0.005);
      collarShape.closePath();
      const collarGeo = new THREE.ExtrudeGeometry(collarShape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 });
      const collarMat = skinM.clone(); collarMat.polygonOffset = true; collarMat.polygonOffsetFactor = -2; collarMat.polygonOffsetUnits = -2;
      addSculptPart(upper, collarGeo, collarMat, 0, 0.545, 0.156);
      // Barrita/emblema del pecho adelantada limpiamente sobre la camisa
      const badgeMat2 = badgeM.clone(); badgeMat2.polygonOffset = true; badgeMat2.polygonOffsetFactor = -2; badgeMat2.polygonOffsetUnits = -2;
      addSculptPart(upper, makeRoundedBox(0.10, 0.024, 0.014, 0.004, 2), badgeMat2, 0.14, 0.48, 0.161);

      // CUELLO cilíndrico + CABEZA redondeada (con pivote para animación natural)
      const headPivot = new THREE.Group();
      headPivot.position.set(0, 0.62, 0);
      upper.add(headPivot);
      addSculptPart(headPivot, new THREE.CylinderGeometry(R.neck.rTop, R.neck.rBot, R.neck.h, 14), skinM, 0, 0.04, 0);
      const head = addSculptPart(headPivot, makeRoundedBox(R.head.w, R.head.h, R.head.d, R.head.r, 3), skinM, 0, 0.27, 0);
      head.userData = { part: 'head' };
      // Ojos cuadrados + boca recta adelantados sin parpadeo Z-fighting
      inkM.polygonOffset = true; inkM.polygonOffsetFactor = -3; inkM.polygonOffsetUnits = -3;
      addSculptPart(headPivot, makeRoundedBox(R.eye.w, R.eye.h, R.eye.d, 0.004, 2), inkM, -R.eye.x, 0.28, 0.194);
      addSculptPart(headPivot, makeRoundedBox(R.eye.w, R.eye.h, R.eye.d, 0.004, 2), inkM,  R.eye.x, 0.28, 0.194);
      addSculptPart(headPivot, makeRoundedBox(R.mouth.w, R.mouth.h, R.mouth.d, 0.004, 2), inkM, 0, 0.19, 0.194);

      // PIERNAS LARGAS + BOTAS ESCALONADAS CURVADAS (suela apoyada EXACTAMENTE en y = 0)
      let legL = null, legR = null;
      [-R.thigh.x, R.thigh.x].forEach((lx, idx) => {
        const legPivot = new THREE.Group();
        legPivot.position.set(lx, 0.92, 0);
        // Ángulo de pies natural (suelto, no militar)
        if (options.relaxedStance) {
          legPivot.rotation.y = idx === 0 ? 0.11 : -0.14;
          legPivot.position.x = idx === 0 ? -0.165 : 0.175;
          legPivot.position.z = idx === 0 ? 0.03 : -0.025;
        }
        addSculptPart(legPivot, makeRoundedBox(R.thigh.w, R.thigh.h, R.thigh.d, R.thigh.r, 2), pantsM, 0, -0.25, 0);
        addSculptPart(legPivot, makeRoundedBox(R.bootCuff.w, R.bootCuff.h, R.bootCuff.d, R.bootCuff.r, 2), bootCuffM, 0, -0.52, 0);
        addSculptPart(legPivot, makeRoundedBox(R.bootShin.w, R.bootShin.h, R.bootShin.d, R.bootShin.r, 2), bootM, 0, -0.68, 0);
        addSculptPart(legPivot, makeRoundedBox(R.bootToe.w, R.bootToe.h, R.bootToe.d, R.bootToe.r, 2), bootM, 0, -0.84, R.bootToe.z);
        addSculptPart(legPivot, makeRoundedBox(R.bootSole.w, R.bootSole.h, R.bootSole.d, 0.008, 2), soleM, 0, -0.905, R.bootSole.z);
        root.add(legPivot);
        if (idx === 0) legL = legPivot; else legR = legPivot;
      });

      // BRAZOS (pivote en hombro con postura suelta natural + codo redondeado + mano C-clamp)
      const makeRigArm = (sx) => {
        const armGrp = new THREE.Group();
        armGrp.position.set(sx * R.sleeve.x, 0.56, 0);
        addSculptPart(armGrp, makeRoundedBox(R.sleeve.w, R.sleeve.h, R.sleeve.d, R.sleeve.r, 2), sleeveM, 0, -0.12, 0);
        addSculptPart(armGrp, makeRoundedBox(R.cuff.w, R.cuff.h, R.cuff.d, R.cuff.r, 2), cuffM, 0, -0.265, 0);
        // Pequeño codo redondeado para transición orgánica
        addSculptPart(armGrp, new THREE.SphereGeometry(0.072, 10, 10), skinM, 0, -0.30, 0);
        addSculptPart(armGrp, makeRoundedBox(R.forearm.w, R.forearm.h, R.forearm.d, R.forearm.r, 2), skinM, 0, -0.43, 0);
        const hand = makeBlockyHand(skinM, gloveM, cuffM);
        hand.position.set(0, -0.62, 0);
        hand.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
        armGrp.add(hand);
        upper.add(armGrp);
        return armGrp;
      };
      const armL = makeRigArm(-1);
      const armR = makeRigArm(1);

      if (options.relaxedStance) {
        // Postura suelta y confiada (NO recto militar)
        upper.rotation.y = -0.06;
        headPivot.rotation.y = 0.08;
        headPivot.rotation.z = 0.025;
        armL.rotation.set(-0.08, 0.06, -0.11);
        armR.rotation.set(-0.14, -0.05, 0.13);
      }

      return { group: root, upper, headPivot, body, head, armL, armR, legL, legR, skinId: skinId || 'base' };
    }

    // Helper listo para cargar modelos reales .glb/.gltf desde assets/models/
    window.loadRealModelGLB = function(url, targetGroup, targetHeight = 2.02) {
      if (!VORTEX_GLTF_LOADER || !url) return;
      VORTEX_GLTF_LOADER.load(url, gltf => {
        const m = gltf.scene;
        const box = new THREE.Box3().setFromObject(m);
        const size = new THREE.Vector3(); box.getSize(size);
        const scale = targetHeight / Math.max(0.01, size.y);
        m.scale.setScalar(scale);
        m.position.y = -box.min.y * scale;
        while (targetGroup.children.length) targetGroup.remove(targetGroup.children[0]);
        targetGroup.add(m);
      }, undefined, () => {});
    };

    let lobbyHeroRig = null;
    function buildHero3D(skinId) {
      while (lobbyHeroPivot.children.length) lobbyHeroPivot.remove(lobbyHeroPivot.children[0]);
      const rig = buildBlockyRig(skinId, { relaxedStance: true });
      lobbyHeroRig = rig;
      const hero = rig.group;

      // Rifle unido directamente a la mano derecha (apuntando hacia abajo con postura natural)
      const gunGrp = new THREE.Group();
      gunGrp.position.set(0.02, -0.66, 0.05);
      gunGrp.rotation.set(-Math.PI / 2 + 0.24, 0.08, -0.06);
      const gBody = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.3 });
      const gWood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.62 });
      const gAcc  = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.35 });
      addSculptPart(gunGrp, makeRoundedBox(0.075, 0.105, 0.52, 0.012, 2), gBody, 0, 0, 0);
      addSculptPart(gunGrp, new THREE.BoxGeometry(0.038, 0.022, 0.34), gAcc, 0, 0.062, -0.02);
      addSculptPart(gunGrp, makeRoundedBox(0.068, 0.08, 0.21, 0.01, 2), gWood, 0, -0.005, -0.31);
      addSculptPart(gunGrp, new THREE.CylinderGeometry(0.016, 0.018, 0.34, 10), gBody, 0, 0.018, -0.54, Math.PI/2);
      addSculptPart(gunGrp, new THREE.BoxGeometry(0.048, 0.19, 0.085), gBody, 0, -0.13, -0.1, 0.26);
      addSculptPart(gunGrp, new THREE.BoxGeometry(0.046, 0.12, 0.058), gWood, 0, -0.095, 0.13, -0.25);
      addSculptPart(gunGrp, new THREE.BoxGeometry(0.045, 0.092, 0.20), gWood, 0, -0.015, 0.34);
      rig.armR.add(gunGrp);

      if (SFX._isHttp() && window.VORTEX_ASSETS.customModels[skinId] && typeof window.loadRealModelGLB === 'function') {
        try { window.loadRealModelGLB(window.VORTEX_ASSETS.customModels[skinId], hero, window.VORTEX_BASE_RIG.totalHeight); } catch (_) {}
      }

      lobbyHeroPivot.add(hero);
    }
    buildHero3D('tactical');
    function syncSquad3D() {
      while (squadGroup3D.children.length) squadGroup3D.remove(squadGroup3D.children[0]);
      const friends = (cfg.friends || []).slice(0, 4);
      const cntLbl = document.getElementById('squad-count-lbl');
      if (cntLbl) cntLbl.textContent = `${1 + friends.length} / 5`;
      friends.forEach((fName, idx) => {
        const [px, pz] = SQUAD_POS[idx];
        const m = createOperator('A');
        m.group.position.set(px, 0.08, pz);
        m.group.scale.setScalar(0.92);
        m.group.rotation.y = px < 0 ? 0.25 : -0.25;
        squadGroup3D.add(m.group);
      });
    }

    buildWorldMap('vortex', WORLDS.vortex.maps[0]);

    // Translucent Build Preview Wall (shown in Build Mode [Q])
    const ghostWall = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 3.0, 0.26),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32, wireframe: false })
    );
    const ghostEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(4.82, 3.02, 0.28)),
      new THREE.LineBasicMaterial({ color: 0x7dd3fc })
    );
    ghostWall.add(ghostEdges);
    ghostWall.visible = false;
    scene.add(ghostWall);

    // Translucent Build Preview Stair/Ramp wrapped in a Group (NO diagonal bug!)
    const ghostStair = new THREE.Group();
    const gsAng = Math.atan2(3.0, 4.8);
    const gsMesh = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.28, Math.hypot(4.8, 3.0)),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.42 })
    );
    gsMesh.rotation.x = gsAng; // Rises forward along -Z away from player!
    const gsEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(4.82, 0.3, Math.hypot(4.8, 3.0))),
      new THREE.LineBasicMaterial({ color: 0xddd6fe })
    );
    gsEdges.rotation.x = gsAng;
    ghostStair.add(gsMesh, gsEdges);
    ghostStair.visible = false;
    scene.add(ghostStair);

    // =========================================================================
    //  MODERN BEEFIER DUAL-HAND VIEWMODEL + SPRITE MUZZLE FLASH + SHIELD FLASK
    // =========================================================================
    const vmRoot = new THREE.Group();
    camera.add(vmRoot);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xcf946e, roughness: 0.72 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x2d3748, roughness: 0.55 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x213a63, roughness: 0.68 });
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55 });

    // Longer, chunkier tactical forearms so no gap ("hueco") appears during sprint!
    function makeArm(isLeft) {
      const arm = new THREE.Group();
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.145, 0.72), sleeveMat); s.position.set(0, 0, 0.3);
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.152, 0.04), cuffMat); c.position.set(0, 0, -0.02);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.132, 0.122, 0.145), gloveMat); h.position.set(0, 0, -0.11);
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.068, 0.075), skinMat); f.position.set(isLeft ? 0.028 : -0.028, 0.028, -0.12);
      arm.add(s, c, h, f); return arm;
    }

    const priBodyMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.75, roughness: 0.3 });
    const priTrimMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55 });
    const priAccMat  = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.55 });
    const priGroup = new THREE.Group();
    priGroup.scale.setScalar(1.22);
    const priProceduralGroup = new THREE.Group();
    priProceduralGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.116, 0.48), priBodyMat));
    const pTop = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.018, 0.42), priBodyMat); pTop.position.set(0, 0.058, -0.02); priProceduralGroup.add(pTop);
    const pRail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.018, 0.34), priAccMat); pRail.position.set(0, 0.086, -0.04); priProceduralGroup.add(pRail);
    const pStock = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.094, 0.16), priTrimMat); pStock.position.set(0, -0.02, 0.28); pStock.rotation.x = -0.08; priProceduralGroup.add(pStock);
    const pGuard = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.084, 0.26), priTrimMat); pGuard.position.set(0, -0.004, -0.34); priProceduralGroup.add(pGuard);
    const pBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.38, 12), priBodyMat); pBarrel.rotation.x = Math.PI / 2; pBarrel.position.set(0, 0.024, -0.58); priProceduralGroup.add(pBarrel);
    const pComp = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 10), priAccMat); pComp.rotation.x = Math.PI / 2; pComp.position.set(0, 0.024, -0.78); priProceduralGroup.add(pComp);
    const pSightRear = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.016, 0.012), priBodyMat); pSightRear.position.set(0, 0.072, 0.06); priProceduralGroup.add(pSightRear);
    const pSight = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.03, 0.01), priAccMat); pSight.position.set(0, 0.056, -0.68); priProceduralGroup.add(pSight);
    const pMag = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.22, 0.088), priBodyMat); pMag.position.set(0, -0.14, -0.12); pMag.rotation.x = 0.26; priProceduralGroup.add(pMag);
    const pGrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.062), priTrimMat); pGrip.position.set(0, -0.11, 0.13); pGrip.rotation.x = -0.26; priProceduralGroup.add(pGrip);
    const pForeGrip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.048), priTrimMat); pForeGrip.position.set(0, -0.078, -0.32); pForeGrip.rotation.x = 0.2; priProceduralGroup.add(pForeGrip);
    priGroup.add(priProceduralGroup);
    // === Custom AK-47 GLB Assets (IDs 101, 102, 103) ===
    const CUSTOM_WEAPON_ICONS = {
      ak47: 'data:image/png;base64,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'
    };
    const ak47IdleGroup = new THREE.Group(); ak47IdleGroup.visible = false;
    const ak47ReloadGroup = new THREE.Group(); ak47ReloadGroup.visible = false;
    const priCustomGroup = new THREE.Group(); priCustomGroup.visible = false;
    priGroup.add(ak47IdleGroup, ak47ReloadGroup, priCustomGroup);
    window.VORTEX_WEAPON_RELOADS = {};
    window.VORTEX_WEAPON_MIXERS = {};
    window.VORTEX_TEXTURES = {};
    let ak47IdleReady = false, ak47ReloadReady = false, ak47ReloadMixer = null, ak47ReloadAction = null;
    let _activePriCustomId = null, _activePriReloadId = null, _activeSecCustomId = null, _activeSecReloadId = null;
    function normalizeLoadedWeapon(obj, targetLen = 0.72) {
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3(); box.getSize(size);
      const maxDim = Math.max(0.001, size.x, size.y, size.z);
      const sc = targetLen / maxDim;
      obj.scale.setScalar(sc);
      const center = new THREE.Vector3(); box.getCenter(center);
      obj.position.sub(center.multiplyScalar(sc));
      obj.rotation.y = Math.PI;
      return obj;
    }
    function syncPrimaryModelState() {
      const pid = (typeof cfg !== 'undefined') ? cfg.primaryId : 'ak47';
      const isRel = (typeof player !== 'undefined' && player.reloading && player.slot === 0);
      if (pid === 'ak47' && ak47IdleReady) {
        priCustomGroup.visible = false;
        const useReloadAk = (isRel && ak47ReloadReady);
        priProceduralGroup.visible = false;
        ak47IdleGroup.visible = !useReloadAk;
        ak47ReloadGroup.visible = useReloadAk;
        return;
      }
      const extIdle = window.VORTEX_WEAPON_MODELS && window.VORTEX_WEAPON_MODELS[pid];
      const extRel = window.VORTEX_WEAPON_RELOADS && window.VORTEX_WEAPON_RELOADS[pid];
      if (extIdle) {
        const showRel = isRel && !!extRel;
        const wantObj = showRel ? extRel : extIdle;
        if ((showRel ? _activePriReloadId : _activePriCustomId) !== pid || (priCustomGroup.children[0] !== wantObj)) {
          while (priCustomGroup.children.length) priCustomGroup.remove(priCustomGroup.children[0]);
          priCustomGroup.add(wantObj);
          _activePriCustomId = pid; _activePriReloadId = showRel ? pid : null;
        }
        ak47IdleGroup.visible = false; ak47ReloadGroup.visible = false;
        priProceduralGroup.visible = false; priCustomGroup.visible = true;
      } else {
        ak47IdleGroup.visible = false; ak47ReloadGroup.visible = false;
        priCustomGroup.visible = false; priProceduralGroup.visible = true;
      }
    }
    function syncSecondaryModelState() {
      const sid = (typeof cfg !== 'undefined') ? cfg.secondaryId : 'mp5';
      const isRel = (typeof player !== 'undefined' && player.reloading && player.slot === 1);
      const extIdle = window.VORTEX_WEAPON_MODELS && window.VORTEX_WEAPON_MODELS[sid];
      const extRel = window.VORTEX_WEAPON_RELOADS && window.VORTEX_WEAPON_RELOADS[sid];
      if (typeof secProceduralGroup === 'undefined' || typeof secCustomGroup === 'undefined') return;
      if (extIdle) {
        const showRel = isRel && !!extRel;
        const wantObj = showRel ? extRel : extIdle;
        if ((showRel ? _activeSecReloadId : _activeSecCustomId) !== sid || (secCustomGroup.children[0] !== wantObj)) {
          while (secCustomGroup.children.length) secCustomGroup.remove(secCustomGroup.children[0]);
          secCustomGroup.add(wantObj);
          _activeSecCustomId = sid; _activeSecReloadId = showRel ? sid : null;
        }
        secProceduralGroup.visible = false; secCustomGroup.visible = true;
      } else {
        secCustomGroup.visible = false; secProceduralGroup.visible = true;
      }
    }
    function b64ToArrayBuffer(b64) {
      const bin = atob(b64); const len = bin.length; const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return bytes.buffer;
    }
    (function initAk47GlbAssets() {
      if (typeof THREE.GLTFLoader === 'undefined' || typeof atob !== 'function') return;
      const akLoader = new THREE.GLTFLoader();
      const b64_101 = "Z2xURgIAAADkeAEAmAoAAEpTT057ImFzc2V0Ijp7InZlcnNpb24iOiIyLjAiLCJnZW5lcmF0b3IiOiJTdHlsaXplZCBMb3ctUG9seSBBSy00NyBCdWlsZGVyIn0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5hbWUiOiJBSzQ3X1NjZW5lIiwibm9kZXMiOlswXX1dLCJub2RlcyI6W3sibmFtZSI6IkFLNDdfU3R5bGl6ZWQiLCJtZXNoIjowfV0sIm1lc2hlcyI6W3sibmFtZSI6IkFLNDdfTWVzaCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAsIk5PUk1BTCI6MX0sImluZGljZXMiOjIsIm1hdGVyaWFsIjowLCJtb2RlIjo0fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjMsIk5PUk1BTCI6NH0sImluZGljZXMiOjUsIm1hdGVyaWFsIjoxLCJtb2RlIjo0fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjYsIk5PUk1BTCI6N30sImluZGljZXMiOjgsIm1hdGVyaWFsIjoyLCJtb2RlIjo0fV19XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiTWF0X0d1bm1ldGFsXzFGMjkzNyIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDEzNzAyMDgzMDQ3Mjg5Njg2LDAuMDIyMTczODg0NzkzMzg3MzgsMC4wMzgyMDQzNzE1OTUzNDY1LDEuMF0sIm1ldGFsbGljRmFjdG9yIjowLjEyLCJyb3VnaG5lc3NGYWN0b3IiOjAuODh9LCJkb3VibGVTaWRlZCI6ZmFsc2V9LHsibmFtZSI6Ik1hdF9Xb29kXzkyNDAwRSIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMjg3NDQwODM3NzI2OTE3NSwwLjA1MTI2OTQ1ODM3NDA0MzI0LDAuMDA0MzkxNDQyMDM3NDEwMjkzLDEuMF0sIm1ldGFsbGljRmFjdG9yIjowLjAsInJvdWdobmVzc0ZhY3RvciI6MC45fSwiZG91YmxlU2lkZWQiOmZhbHNlfSx7Im5hbWUiOiJNYXRfQWNjZW50X0Y1OUUwQiIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuOTEzMDk4NjUxNzkzNDE5MiwwLjM0MTkxNDQyNDkwODY2MDksMC4wMDMzNDY1MzU3NjM4OTkxNjEsMS4wXSwibWV0YWxsaWNGYWN0b3IiOjAuMDUsInJvdWdobmVzc0ZhY3RvciI6MC43OH0sImRvdWJsZVNpZGVkIjpmYWxzZX1dLCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlT2Zmc2V0IjowLCJieXRlTGVuZ3RoIjoyNTA1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjI1MDU2LCJieXRlTGVuZ3RoIjoyNTA1NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjUwMTEyLCJieXRlTGVuZ3RoIjo4MzUyLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NTg0NjQsImJ5dGVMZW5ndGgiOjQ4OTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo2MzM2MCwiYnl0ZUxlbmd0aCI6NDg5NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjY4MjU2LCJieXRlTGVuZ3RoIjoxNjMyLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6Njk4ODgsImJ5dGVMZW5ndGgiOjEwMjI0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6ODAxMTIsImJ5dGVMZW5ndGgiOjEwMjI0LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6OTAzMzYsImJ5dGVMZW5ndGgiOjM0MDgsInRhcmdldCI6MzQ5NjN9XSwiYWNjZXNzb3JzIjpbeyJidWZmZXJWaWV3IjowLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjA4OCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMjY2NjY2NjczMTIzODM2NSwtMC4xMTczMzMzMzAyMTQwMjM1OSwtMC4zMTEwNjM0Mzg2NTM5NDU5XSwibWF4IjpbMC4wMzk5OTk5OTkxMDU5MzAzMywwLjEyMjY2NjY2NDQyMTU1ODM4LDAuNTU4OTM2NTM2MzEyMTAzM119LHsiYnVmZmVyVmlldyI6MSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjIwODgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyLCJjb21wb25lbnRUeXBlIjo1MTI1LCJjb3VudCI6MjA4OCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQwOCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMjY2NjY2NjczMTIzODM2NSwtMC4wNjA0NDQ0NDQ0MTc5NTM0OSwtMC4yOTUxMTE0NzczNzUwMzA1XSwibWF4IjpbMC4wMjY2NjY2NjczMTIzODM2NSwwLjEwODQ0NDQ0NDgzNTE4NiwwLjM1MjkzNzM3MDUzODcxMTU1XX0seyJidWZmZXJWaWV3Ijo0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDA4LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6NTEyNSwiY291bnQiOjQwOCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6NiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg1MiwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMjg4ODg4ODg2NTcwOTMwNDgsLTAuMDgzNTU1NTU2ODMzNzQ0MDUsLTAuMjQzMjY3NTY1OTY1NjUyNDddLCJtYXgiOlswLjA0MTExMTExMTY0MDkzMDE3NiwwLjEyMjY2NjY2NDQyMTU1ODM4LDAuNTMwNDAzMDc3NjAyMzg2NV19LHsiYnVmZmVyVmlldyI6NywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg1MiwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjgsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50Ijo4NTIsInR5cGUiOiJTQ0FMQVIifV0sImJ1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UUy5PmELtrwo6t89dSGxPrc/yLwWRtw90SayPrc/yLwWRtw9UUy5PmELtrwo6t89rFG6PmELtrwo6t89dSGxPrc/yLwWRtw9UUy5PmELtrzFRhU9dSGxPrc/yLzojhw90SayPrc/yLwWRtw90SayPmELtrwo6t89dSGxPmELtrzFRhU9dSGxPrc/yLwWRtw90SayPmELtjzFRhU9rFG6PmELtrzFRhU9rFG6PmELtrzFRhU9dSGxPmELtjzFRhU9dSGxPmELtjzFRhU9rFG6PmELtrzFRhU9dSGxPmELtjwo6t89rFG6PmELtrwo6t89rFG6PmELtrzFRhU9rFG6PmELtjzFRhU9rFG6PmELtjwo6t89rFG6PmELtrzFRhU9rFG6PmELtjwo6t89dSGxPmELtrwo6t89dSGxPmELtrwo6t89rFG6PmELtjwo6t89rFG6PmELtjwo6t89dSGxPmELtrwo6t89rFG6PmELtjzFRhU9dSGxPmELtrzFRhU9dSGxPmELtrwo6t89dSGxPmELtjwo6t89dSGxPmELtjzFRhU9dSGxPmELtrwo6t89dSGxPrc/yDzojhw9UUy5PmELtjzFRhU9rFG6PmELtjzFRhU9dSGxPrc/yDzojhw90SayPrc/yDzojhw9UUy5PmELtjzFRhU9dSGxPrc/yDwWRtw9UUy5PmELtjwo6t89rFG6PmELtjzFRhU9rFG6Prc/yDzojhw9UUy5Prc/yDwWRtw9UUy5PmELtjzFRhU9rFG6Prc/yDwWRtw90SayPmELtjwo6t89dSGxPmELtjwo6t89rFG6Prc/yDwWRtw9UUy5Prc/yDwWRtw90SayPmELtjwo6t89rFG6Prc/yDzojhw90SayPmELtjzFRhU9dSGxPmELtjwo6t89dSGxPrc/yDwWRtw90SayPrc/yDzojhw90SayPmELtjwo6t89dSGxPrc/yLzojhw90SayPrc/yLzojhw9UUy5Prc/yLwWRtw9UUy5Prc/yLzojhw90SayPrc/yLwWRtw9UUy5Prc/yLwWRtw90SayPrc/yDwWRtw9UUy5Prc/yDzojhw9UUy5Prc/yDzojhw90SayPrc/yDwWRtw90SayPrc/yDwWRtw9UUy5Prc/yDzojhw90SayPhfTSTyObos9fqmyPmsypzskQZc9fqmyPo1DmTuVkpU9iFAJPxfTSTyObos9fqmyPo1DmTuVkpU9iFAJP38BOTw2vIo9iFAJP2sypzskQZc9fqmyPmsyp7skQZc9fqmyPo1DmbuVkpU9iFAJP2sypzskQZc9fqmyPo1DmbuVkpU9iFAJP41DmTuVkpU9iFAJP2syp7skQZc9fqmyPhfTSbyObos9fqmyPn8BObw2vIo9iFAJP2syp7skQZc9fqmyPn8BObw2vIo9iFAJP41DmbuVkpU9iFAJPxfTSbyObos9fqmyPhfTSbyfbHU9fqmyPn8BObxP0XY9iFAJPxfTSbyObos9fqmyPn8BObxP0XY9iFAJP38BObw2vIo9iFAJPxfTSbyfbHU9fqmyPmsyp7tyx109fqmyPo1DmbuRJGE9iFAJPxfTSbyfbHU9fqmyPo1DmbuRJGE9iFAJP38BObxP0XY9iFAJP2syp7tyx109fqmyPmsypztyx109fqmyPo1DmTuRJGE9iFAJP2syp7tyx109fqmyPo1DmTuRJGE9iFAJP41DmbuRJGE9iFAJP2sypztyx109fqmyPhfTSTyfbHU9fqmyPn8BOTxP0XY9iFAJP2sypztyx109fqmyPn8BOTxP0XY9iFAJP41DmTuRJGE9iFAJPxfTSTyfbHU9fqmyPhfTSTyObos9fqmyPn8BOTw2vIo9iFAJPxfTSTyfbHU9fqmyPn8BOTw2vIo9iFAJP38BOTxP0XY9iFAJPwAAAABvEoM9fqmyPmsypzskQZc9fqmyPhfTSTyObos9fqmyPgAAAABvEoM9iFAJP38BOTw2vIo9iFAJP41DmTuVkpU9iFAJPwAAAABvEoM9fqmyPmsyp7skQZc9fqmyPmsypzskQZc9fqmyPgAAAABvEoM9iFAJP41DmTuVkpU9iFAJP41DmbuVkpU9iFAJPwAAAABvEoM9fqmyPhfTSbyObos9fqmyPmsyp7skQZc9fqmyPgAAAABvEoM9iFAJP41DmbuVkpU9iFAJP38BObw2vIo9iFAJPwAAAABvEoM9fqmyPhfTSbyfbHU9fqmyPhfTSbyObos9fqmyPgAAAABvEoM9iFAJP38BObw2vIo9iFAJP38BObxP0XY9iFAJPwAAAABvEoM9fqmyPmsyp7tyx109fqmyPhfTSbyfbHU9fqmyPgAAAABvEoM9iFAJP38BObxP0XY9iFAJP41DmbuRJGE9iFAJPwAAAABvEoM9fqmyPmsypztyx109fqmyPmsyp7tyx109fqmyPgAAAABvEoM9iFAJP41DmbuRJGE9iFAJP41DmTuRJGE9iFAJPwAAAABvEoM9fqmyPhfTSTyfbHU9fqmyPmsypztyx109fqmyPgAAAABvEoM9iFAJP41DmTuRJGE9iFAJP38BOTxP0XY9iFAJPwAAAABvEoM9fqmyPhfTSTyObos9fqmyPhfTSTyfbHU9fqmyPgAAAABvEoM9iFAJP38BOTxP0XY9iFAJP38BOTw2vIo9iFAJP38BOTxcocg92URQPo1DmTu7d9M92URQPo1DmTu7d9M9mdfTPn8BOTxcocg92URQPo1DmTu7d9M9mdfTPn8BOTxcocg9mdfTPo1DmTu7d9M92URQPo1Dmbu7d9M92URQPo1Dmbu7d9M9mdfTPo1DmTu7d9M92URQPo1Dmbu7d9M9mdfTPo1DmTu7d9M9mdfTPo1Dmbu7d9M92URQPn8BObxcocg92URQPn8BObxcocg9mdfTPo1Dmbu7d9M92URQPn8BObxcocg9mdfTPo1Dmbu7d9M9mdfTPn8BObxcocg92URQPn8BObzOTbk92URQPn8BObzOTbk9mdfTPn8BObxcocg92URQPn8BObzOTbk9mdfTPn8BObxcocg9mdfTPn8BObzOTbk92URQPo1Dmbtud6492URQPo1Dmbtud649mdfTPn8BObzOTbk92URQPo1Dmbtud649mdfTPn8BObzOTbk9mdfTPo1Dmbtud6492URQPo1DmTtud6492URQPo1DmTtud649mdfTPo1Dmbtud6492URQPo1DmTtud649mdfTPo1Dmbtud649mdfTPo1DmTtud6492URQPn8BOTzOTbk92URQPn8BOTzOTbk9mdfTPo1DmTtud6492URQPn8BOTzOTbk9mdfTPo1DmTtud649mdfTPn8BOTzOTbk92URQPn8BOTxcocg92URQPn8BOTxcocg9mdfTPn8BOTzOTbk92URQPn8BOTxcocg9mdfTPn8BOTzOTbk9mdfTPgAAAACV98A92URQPo1DmTu7d9M92URQPn8BOTxcocg92URQPgAAAACV98A9mdfTPn8BOTxcocg9mdfTPo1DmTu7d9M9mdfTPgAAAACV98A92URQPo1Dmbu7d9M92URQPo1DmTu7d9M92URQPgAAAACV98A9mdfTPo1DmTu7d9M9mdfTPo1Dmbu7d9M9mdfTPgAAAACV98A92URQPn8BObxcocg92URQPo1Dmbu7d9M92URQPgAAAACV98A9mdfTPo1Dmbu7d9M9mdfTPn8BObxcocg9mdfTPgAAAACV98A92URQPn8BObzOTbk92URQPn8BObxcocg92URQPgAAAACV98A9mdfTPn8BObxcocg9mdfTPn8BObzOTbk9mdfTPgAAAACV98A92URQPo1Dmbtud6492URQPn8BObzOTbk92URQPgAAAACV98A9mdfTPn8BObzOTbk9mdfTPo1Dmbtud649mdfTPgAAAACV98A92URQPo1DmTtud6492URQPo1Dmbtud6492URQPgAAAACV98A9mdfTPo1Dmbtud649mdfTPo1DmTtud649mdfTPgAAAACV98A92URQPn8BOTzOTbk92URQPo1DmTtud6492URQPgAAAACV98A9mdfTPo1DmTtud649mdfTPn8BOTzOTbk9mdfTPgAAAACV98A92URQPn8BOTxcocg92URQPn8BOTzOTbk92URQPgAAAACV98A9mdfTPn8BOTzOTbk9mdfTPn8BOTxcocg9mdfTPowlP7zrK1M9fordPmSobLykuVk9RZ/cPmSobLykuVk9SRXMPowlP7zrK1M9ECrLPowlP7zrK1M9fordPmSobLykuVk9SRXMPowlP7wce6c9fordPmSobLxWnKY9RZ/cPmSobLykuVk9RZ/cPowlP7zrK1M9fordPowlP7wce6c9fordPmSobLykuVk9RZ/cPowlP7wOdNo9o1/VPmSobLwxLdc9IdfUPmSobLxWnKY9RZ/cPowlP7wce6c9fordPowlP7wOdNo9o1/VPmSobLxWnKY9RZ/cPowlP7wOdNo9ECrLPmSobLwxLdc9SRXMPmSobLwxLdc9IdfUPowlP7wOdNo9o1/VPowlP7wOdNo9ECrLPmSobLwxLdc9IdfUPowlP7zrK1M9ECrLPmSobLykuVk9SRXMPmSobLwxLdc9SRXMPowlP7wOdNo9ECrLPowlP7zrK1M9ECrLPmSobLwxLdc9SRXMPowlPzzrK1M9fordPowlP7zrK1M9fordPowlP7zrK1M9ECrLPowlPzzrK1M9ECrLPowlPzzrK1M9fordPowlP7zrK1M9ECrLPowlPzwce6c9fordPowlP7wce6c9fordPowlP7zrK1M9fordPowlPzzrK1M9fordPowlPzwce6c9fordPowlP7zrK1M9fordPowlPzwOdNo9o1/VPowlP7wOdNo9o1/VPowlP7wce6c9fordPowlPzwce6c9fordPowlPzwOdNo9o1/VPowlP7wce6c9fordPowlPzwOdNo9ECrLPowlP7wOdNo9ECrLPowlP7wOdNo9o1/VPowlPzwOdNo9o1/VPowlPzwOdNo9ECrLPowlP7wOdNo9o1/VPowlPzzrK1M9ECrLPowlP7zrK1M9ECrLPowlP7wOdNo9ECrLPowlPzwOdNo9ECrLPowlPzzrK1M9ECrLPowlP7wOdNo9ECrLPmSobDykuVk9RZ/cPowlPzzrK1M9fordPowlPzzrK1M9ECrLPmSobDykuVk9SRXMPmSobDykuVk9RZ/cPowlPzzrK1M9ECrLPmSobDxWnKY9RZ/cPowlPzwce6c9fordPowlPzzrK1M9fordPmSobDykuVk9RZ/cPmSobDxWnKY9RZ/cPowlPzzrK1M9fordPmSobDwxLdc9IdfUPowlPzwOdNo9o1/VPowlPzwce6c9fordPmSobDxWnKY9RZ/cPmSobDwxLdc9IdfUPowlPzwce6c9fordPmSobDwxLdc9SRXMPowlPzwOdNo9ECrLPowlPzwOdNo9o1/VPmSobDwxLdc9IdfUPmSobDwxLdc9SRXMPowlPzwOdNo9o1/VPmSobDykuVk9SRXMPowlPzzrK1M9ECrLPowlPzwOdNo9ECrLPmSobDwxLdc9SRXMPmSobDykuVk9SRXMPowlPzwOdNo9ECrLPmSobLykuVk9SRXMPmSobLykuVk9RZ/cPmSobLxWnKY9RZ/cPmSobLykuVk9SRXMPmSobLxWnKY9RZ/cPmSobLwxLdc9IdfUPmSobLykuVk9SRXMPmSobLwxLdc9IdfUPmSobLwxLdc9SRXMPmSobDxWnKY9RZ/cPmSobDykuVk9RZ/cPmSobDykuVk9SRXMPmSobDwxLdc9IdfUPmSobDxWnKY9RZ/cPmSobDykuVk9SRXMPmSobDwxLdc9SRXMPmSobDwxLdc9IdfUPmSobDykuVk9SRXMPihuhDvKVEE9kbm1PnWtqCAh+kg9kbm1PnWtqCAh+kg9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fiD6PomICLziWdE9A2cBP9+8Grzah889WqgBP9+8Grzah889fiD6PomICLziWdE9K6P6PomICLziWdE9A2cBP9+8Grzah889fiD6PomICLyhZvk9A2cBP9+8GrypOPs9WqgBP9+8Grzah889WqgBP4mICLziWdE9A2cBP4mICLyhZvk9A2cBP9+8Grzah889WqgBP4mICLyhZvk9K6P6Pt+8GrypOPs9fiD6Pt+8GrypOPs9WqgBP4mICLyhZvk9A2cBP4mICLyhZvk9K6P6Pt+8GrypOPs9WqgBP4mICLziWdE9K6P6Pt+8Grzah889fiD6Pt+8GrypOPs9fiD6PomICLyhZvk9K6P6PomICLziWdE9K6P6Pt+8GrypOPs9fiD6PjmOY7ziWdE9K6P6PjmOY7ziWdE9A2cBPzmOY7yhZvk9A2cBPzmOY7ziWdE9K6P6PjmOY7yhZvk9A2cBPzmOY7yhZvk9K6P6PomICLyhZvk9A2cBP4mICLziWdE9A2cBP4mICLziWdE9K6P6PomICLyhZvk9K6P6PomICLyhZvk9A2cBP4mICLziWdE9K6P6Pt+8Gjzah889WqgBP4mICDziWdE9A2cBP4mICDziWdE9K6P6Pt+8Gjzah889fiD6Pt+8Gjzah889WqgBP4mICDziWdE9K6P6Pt+8GjypOPs9WqgBP4mICDyhZvk9A2cBP4mICDziWdE9A2cBP9+8Gjzah889WqgBP9+8GjypOPs9WqgBP4mICDziWdE9A2cBP9+8GjypOPs9fiD6PomICDyhZvk9K6P6PomICDyhZvk9A2cBP9+8GjypOPs9WqgBP9+8GjypOPs9fiD6PomICDyhZvk9A2cBP9+8Gjzah889fiD6PomICDziWdE9K6P6PomICDyhZvk9K6P6Pt+8GjypOPs9fiD6Pt+8Gjzah889fiD6PomICDyhZvk9K6P6PuJZUTzah889WqgBP9+8Gjzah889WqgBP9+8Gjzah889fiD6PuJZUTzah889fiD6PuJZUTzah889WqgBP9+8Gjzah889fiD6PuJZUTypOPs9WqgBP9+8GjypOPs9WqgBP9+8Gjzah889WqgBP+JZUTzah889WqgBP+JZUTypOPs9WqgBP9+8Gjzah889WqgBP+JZUTypOPs9fiD6Pt+8GjypOPs9fiD6Pt+8GjypOPs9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/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgNUADr9AAVW/AAAAANUADr9AAVW/AAAAANUADr9AAVW/AAAAANUADr9AAVW/AAAAANUADr9AAVW/AAAAANUADr9AAVW/AAAAAPBNGb8AAAAAdwVNP/BNGb8AAAAAdwVNP/BNGb8AAAAAdwVNP/BNGb8AAAAAdwVNP/BNGb8AAAAAdwVNP/BNGb8AAAAAdwVNP9UADr9AAVU/AAAAANUADr9AAVU/AAAAANUADr9AAVU/AAAAANUADr9AAVU/AAAAANUADr9AAVU/AAAAANUADr9AAVU/AAAAAPBNGb8AAAAAdwVNv/BNGb8AAAAAdwVNv/BNGb8AAAAAdwVNv/BNGb8AAACAdwVNv/BNGb8AAACAdwVNv/BNGb8AAACAdwVNvwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAv9UADj9AAVW/AAAAANUADj9AAVW/AAAAANUADj9AAVW/AAAAANUADj9AAVW/AAAAANUADj9AAVW/AAAAANUADj9AAVW/AAAAAPBNGT8AAAAAdwVNP/BNGT8AAAAAdwVNP/BNGT8AAAAAdwVNP/BNGT8AAACAdwVNP/BNGT8AAACAdwVNP/BNGT8AAACAdwVNP9UADj9AAVU/AAAAANUADj9AAVU/AAAAANUADj9AAVU/AAAAANUADj9AAVU/AAAAANUADj9AAVU/AAAAANUADj9AAVU/AAAAAPBNGT8AAAAAdwVNv/BNGT8AAAAAdwVNv/BNGT8AAAAAdwVNv/BNGT8AAAAAdwVNv/BNGT8AAAAAdwVNv/BNGT8AAAAAdwVNvwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAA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/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgHMMIL9+yka/zIOgvXMMIL9+yka/zIOgvXMMIL9+yka/zIOgvXMMIL9+yka/zIOgvXMMIL9+yka/zIOgvXMMIL9+yka/zIOgvWv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P3MMIL9+ykY/zIOgPXMMIL9+ykY/zIOgPXMMIL9+ykY/zIOgPXMMIL9+ykY/zIOgPXMMIL9+ykY/zIOgPXMMIL9+ykY/zIOgPWv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIC3tH6/46nNvQAAAIC3tH6/46nNvQAAAIC3tH6/46nNvQAAAIC3tH6/46nNvQAAAIC3tH6/46nNvQAAAIC3tH6/46nNvQAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAC3tH4/46nNPQAAAAC3tH4/46nNPQAAAAC3tH4/46nNPQAAAAC3tH4/46nNPQAAAAC3tH4/46nNPQAAAAC3tH4/46nNPQAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAv3MMID9+yka/zIOgvXMMID9+yka/zIOgvXMMID9+yka/zIOgvXMMID9+yka/zIOgvXMMID9+yka/zIOgvXMMID9+yka/zIOgvWv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P3MMID9+ykY/zIOgPXMMID9+ykY/zIOgPXMMID9+ykY/zIOgPXMMID9+ykY/zIOgPXMMID9+ykY/zIOgPXMMID9+ykY/zIOgPWv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAABct8b4/uGA/RheyvRct8b4/uGA/RheyvRct8b4/uGA/RheyvRct8b4/uGA/RheyvRct8b4/uGA/RheyvRct8b4/uGA/RheyvXxrA78AAAAATLFbv3xrA78AAAAATLFbv3xrA78AAAAATLFbv3xrA78AAACATLFbv3xrA78AAACATLFbv3xrA78AAACATLFbvxct8b4/uGC/RheyPRct8b4/uGC/RheyPRct8b4/uGC/RheyPRct8b4/uGC/RheyPRct8b4/uGC/RheyPRct8b4/uGC/RheyPXxrA78AAAAATLFbP3xrA78AAAAATLFbP3xrA78AAAAATLFbP3xrA78AAAAATLFbP3xrA78AAAAATLFbP3xrA78AAAAATLFbPwAAAADIwH4/dOTJvQAAAADIwH4/dOTJvQAAAADIwH4/dOTJvQAAAADIwH4/dOTJvQAAAADIwH4/dOTJvQAAAADIwH4/dOTJvQAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAADIwH6/dOTJPQAAAADIwH6/dOTJPQAAAADIwH6/dOTJPQAAAADIwH6/dOTJPQAAAADIwH6/dOTJPQAAAADIwH6/dOTJPQAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPxct8T4/uGA/RheyvRct8T4/uGA/RheyvRct8T4/uGA/RheyvRct8T4/uGA/RheyvRct8T4/uGA/RheyvRct8T4/uGA/RheyvXxrAz8AAAAATLFbv3xrAz8AAAAATLFbv3xrAz8AAAAATLFbv3xrAz8AAAAATLFbv3xrAz8AAAAATLFbv3xrAz8AAAAATLFbvxct8T4/uGC/RheyPRct8T4/uGC/RheyPRct8T4/uGC/RheyPRct8T4/uGC/RheyPRct8T4/uGC/RheyPRct8T4/uGC/RheyPXxrAz8AAAAATLFbP3xrAz8AAAAATLFbP3xrAz8AAAAATLFbP3xrAz8AAACATLFbP3xrAz8AAACATLFbP3xrAz8AAACATLFbPwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACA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AAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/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/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgInrHz9r5kc/JIueO4nrHz9r5kc/JIueO4nrHz9r5kc/JIueO4nrHz9r5kc/JIueO4nrHz9r5kc/JIueO4nrHz9r5kc/JIueOwAAAABf/38/TJGPOwAAAABf/38/TJGPOwAAAABf/38/TJGPOwAAAABf/38/TJGPOwAAAABf/38/TJGPOwAAAABf/38/TJGPO4nrH79r5kc/JIueO4nrH79r5kc/JIueO4nrH79r5kc/JIueO4nrH79r5kc/JIueO4nrH79r5kc/JIueO4nrH79r5kc/JIueOwT/f78V+vQlYHWzOwT/f78V+vQlYHWzOwT/f78V+vQlYHWzOwT/f78AAAAAYHWzOwT/f78AAAAAYHWzOwT/f78AAAAAYHWzO4nrH79r5ke/JIueO4nrH79r5ke/JIueO4nrH79r5ke/JIueO4nrH79r5ke/JIueO4nrH79r5ke/JIueO4nrH79r5ke/JIueOwAAAABf/3+/TJGPOwAAAABf/3+/TJGPOwAAAABf/3+/TJGPOwAAAABf/3+/TJGPOwAAAABf/3+/TJGPOwAAAABf/3+/TJGPO4nrHz9r5ke/JIueO4nrHz9r5ke/JIueO4nrHz9r5ke/JIueO4nrHz9r5ke/JIueO4nrHz9r5ke/JIueO4nrHz9r5ke/JIueOwT/fz8V+vSlYHWzOwT/fz8V+vSlYHWzOwT/fz8V+vSlYHWzOwT/fz8igUimYHWzOwT/fz8igUimYHWzOwT/fz8igUimYHWzOwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAgATsHz8F50c/AAAAgATsHz8F50c/AAAAgAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAAAAgD9KcEimAAAAAAAAgD9KcEimAAAAAAAAgD9KcEimAAAAAAAAgD9KcEimAAAAAAAAgD9KcEimAAAAAAAAgD9KcEimAAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAP/KM/74E1V2/AAAAAPKM/74E1V2/AAAAAPKM/74E1V2/AAAAAPKM/74E1V2/AAAAAPKM/74E1V2/AAAAAPKM/74E1V2/AAAAAI3rCr8AAAAAQwdXP43rCr8AAAAAQwdXP43rCr8AAAAAQwdXP43rCr8AAAAAQwdXP43rCr8AAAAAQwdXP43rCr8AAAAAQwdXP4XoB788Ieo+NaY2P4XoB788Ieo+NaY2P4XoB788Ieo+NaY2P4XoB788Ieo+NaY2P4XoB788Ieo+NaY2P4XoB788Ieo+NaY2P/KM/74E1V0/AAAAAPKM/74E1V0/AAAAAPKM/74E1V0/AAAAAPKM/74E1V0/AAAAAPKM/74E1V0/AAAAAPKM/74E1V0/AAAAAI3rCr8AAAAAQwdXv43rCr8AAAAAQwdXv43rCr8AAAAAQwdXv43rCr8AAACAQwdXv43rCr8AAACAQwdXv43rCr8AAACAQwdXvwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAC4Iwo/2odXPwAAAAC4Iwo/2odXPwAAAAC4Iwo/2odXPwAAAAC4Iwo/2odXPwAAAAC4Iwo/2odXPwAAAAC4Iwo/2odXPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAv/KM/z4E1V2/AAAAAPKM/z4E1V2/AAAAAPKM/z4E1V2/AAAAAPKM/z4E1V2/AAAAAPKM/z4E1V2/AAAAAPKM/z4E1V2/AAAAAI3rCj8AAAAAQwdXP43rCj8AAAAAQwdXP43rCj8AAAAAQwdXP43rCj8AAACAQwdXP43rCj8AAACAQwdXP43rCj8AAACAQwdXP4XoBz88Ieo+NaY2P4XoBz88Ieo+NaY2P4XoBz88Ieo+NaY2P4XoBz88Ieo+NaY2P4XoBz88Ieo+NaY2P4XoBz88Ieo+NaY2P/KM/z4E1V0/AAAAAPKM/z4E1V0/AAAAAPKM/z4E1V0/AAAAAPKM/z4E1V0/AAAAAPKM/z4E1V0/AAAAAPKM/z4E1V0/AAAAAI3rCj8AAAAAQwdXv43rCj8AAAAAQwdXv43rCj8AAAAAQwdXv43rCj8AAAAAQwdXv43rCj8AAAAAQwdXv43rCj8AAAAAQwdXvwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgFGw1j5KaGg/AAAAAFGw1j5KaGg/AAAAAFGw1j5KaGg/AAAAAFGw1j5KaGg/AAAAgFGw1j5KaGg/AAAAgFGw1j5KaGg/AAAAgFGw1r5KaGg/AAAAAFGw1r5KaGg/AAAAAFGw1r5KaGg/AAAAAFGw1r5KaGg/AAAAAFGw1r5KaGg/AAAAAFGw1r5KaGg/AAAAAAAAgL+37YUlAAAAAAAAgL+37YUlAAAAAAAAgL+37YUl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AAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAgATsHz8F50c/AAAAgATsHz8F50c/AAAAgAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAAAAgL+wwlklAAAAAAAAgL+wwlklAAAAAAAAgL+wwlklAAAAAAAAgL+wwlklAAAAAAAAgL+wwlklAAAAAAAAgL+wwlklAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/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HwEAACABAAAhAQAAIgEAACMBAAAkAQAAJQEAACYBAAAnAQAAKAEAACkBAAAqAQAAKwEAACwBAAAtAQAALgEAAC8BAAAwAQAAMQEAADIBAAAzAQAANAEAADUBAAA2AQAANwEAADgBAAA5AQAAOgEAADsBAAA8AQAAPQEAAD4BAAA/AQAAQAEAAEEBAABCAQAAQwEAAEQBAABFAQAARgEAAEcBAABIAQAASQEAAEoBAABLAQAATAEAAE0BAABOAQAATwEAAFABAABRAQAAUgEAAFMBAABUAQAAVQEAAFYBAABXAQAAWAEAAFkBAABaAQAAWwEAAFwBAABdAQAAXgEAAF8BAABgAQAAYQEAAGIBAABjAQAAZAEAAGUBAABmAQAAZwEAAGgBAABpAQAAagEAAGsBAABsAQAAbQEAAG4BAABvAQAAcAEAAHEBAAByAQAAcwEAAHQBAAB1AQAAdgEAAHcBAAB4AQAAeQEAAHoBAAB7AQAAfAEAAH0BAAB+AQAAfwEAAIABAACBAQAAggEAAIMBAACEAQAAhQEAAIYBAACHAQAAiAEAAIkBAACKAQAAiwEAAIwBAACNAQAAjgEAAI8BAACQAQAAkQEAAJIBAACTAQAAlAEAAJUBAACWAQAAlwEAAJgBAACZAQAAmgEAAJsBAACcAQAAnQEAAJ4BAACfAQAAoAEAAKEBAACiAQAAowEAAKQBAAClAQAApgEAAKcBAACoAQAAqQEAAKoBAACrAQAArAEAAK0BAACuAQAArwEAALABAACxAQAAsgEAALMBAAC0AQAAtQEAALYBAAC3AQAAuAEAALkBAAC6AQAAuwEAALwBAAC9AQAAvgEAAL8BAADAAQAAwQEAAMIBAADDAQAAxAEAAMUBAADGAQAAxwEAAMgBAADJAQAAygEAAMsBAADMAQAAzQEAAM4BAADPAQAA0AEAANEBAADSAQAA0wEAANQBAADVAQAA1gEAANcBAADYAQAA2QEAANoBAADbAQAA3AEAAN0BAADeAQAA3wEAAOABAADhAQAA4gEAAOMBAADkAQAA5QEAAOYBAADnAQAA6AEAAOkBAADqAQAA6wEAAOwBAADtAQAA7gEAAO8BAADwAQAA8QEAAPIBAADzAQAA9AEAAPUBAAD2AQAA9wEAAPgBAAD5AQAA+gEAAPsBAAD8AQAA/QEAAP4BAAD/AQAAAAIAAAECAAACAgAAAwIAAAQCAAAFAgAABgIAAAcCAAAIAgAACQIAAAoCAAALAgAADAIAAA0CAAAOAgAADwIAABACAAARAgAAEgIAABMCAAAUAgAAFQIAABYCAAAXAgAAGAIAABkCAAAaAgAAGwIAABwCAAAdAgAAHgIAAB8CAAAgAgAAIQIAACICAAAjAgAAJAIAACUCAAAmAgAAJwIAACgCAAApAgAAKgIAACsCAAAsAgAALQIAAC4CAAAvAgAAMAIAADECAAAyAgAAMwIAADQCAAA1AgAANgIAADcCAAA4AgAAOQIAADoCAAA7AgAAPAIAAD0CAAA+AgAAPwIAAEACAABBAgAAQgIAAEMCAABEAgAARQIAAEYCAABHAgAASAIAAEkCAABKAgAASwIAAEwCAABNAgAATgIAAE8CAABQAgAAUQIAAFICAABTAgAAVAIAAFUCAABWAgAAVwIAAFgCAABZAgAAWgIAAFsCAABcAgAAXQIAAF4CAABfAgAAYAIAAGECAABiAgAAYwIAAGQCAABlAgAAZgIAAGcCAABoAgAAaQIAAGoCAABrAgAAbAIAAG0CAABuAgAAbwIAAHACAABxAgAAcgIAAHMCAAB0AgAAdQIAAHYCAAB3AgAAeAIAAHkCAAB6AgAAewIAAHwCAAB9AgAAfgIAAH8CAACAAgAAgQIAAIICAACDAgAAhAIAAIUCAACGAgAAhwIAAIgCAACJAgAAigIAAIsCAACMAgAAjQIAAI4CAACPAgAAkAIAAJECAACSAgAAkwIAAJQCAACVAgAAlgIAAJcCAACYAgAAmQIAAJoCAACbAgAAnAIAAJ0CAACeAgAAnwIAAKACAAChAgAAogIAAKMCAACkAgAApQIAAKYCAACnAgAAqAIAAKkCAACqAgAAqwIAAKwCAACtAgAArgIAAK8CAACwAgAAsQIAALICAACzAgAAtAIAALUCAAC2AgAAtwIAALgCAAC5AgAAugIAALsCAAC8AgAAvQIAAL4CAAC/AgAAwAIAAMECAADCAgAAwwIAAMQCAADFAgAAxgIAAMcCAADIAgAAyQIAAMoCAADLAgAAzAIAAM0CAADOAgAAzwIAANACAADRAgAA0gIAANMCAADUAgAA1QIAANYCAADXAgAA2AIAANkCAADaAgAA2wIAANwCAADdAgAA3gIAAN8CAADgAgAA4QIAAOICAADjAgAA5AIAAOUCAADmAgAA5wIAAOgCAADpAgAA6gIAAOsCAADsAgAA7QIAAO4CAADvAgAA8AIAAPECAADyAgAA8wIAAPQCAAD1AgAA9gIAAPcCAAD4AgAA+QIAAPoCAAD7AgAA/AIAAP0CAAD+AgAA/wIAAAADAAABAwAAAgMAAAMDAAAEAwAABQMAAAYDAAAHAwAACAMAAAkDAAAKAwAACwMAAAwDAAANAwAADgMAAA8DAAAQAwAAEQMAABIDAAATAwAAFAMAABUDAAAWAwAAFwMAABgDAAAZAwAAGgMAABsDAAAcAwAAHQMAAB4DAAAfAwAAIAMAACEDAAAiAwAAIwMAACQDAAAlAwAAJgMAACcDAAAoAwAAKQMAACoDAAArAwAALAMAAC0DAAAuAwAALwMAADADAAAxAwAAMgMAADMDAAA0AwAANQMAADYDAAA3AwAAOAMAADkDAAA6AwAAOwMAADwDAAA9AwAAPgMAAD8DAABAAwAAQQMAAEIDAABDAwAARAMAAEUDAABGAwAARwMAAEgDAABJAwAASgMAAEsDAABMAwAATQMAAE4DAABPAwAAUAMAAFEDAABSAwAAUwMAAFQDAABVAwAAVgMAAFcDAABYAwAAWQMAAFoDAABbAwAAXAMAAF0DAABeAwAAXwMAAGADAABhAwAAYgMAAGMDAABkAwAAZQMAAGYDAABnAwAAaAMAAGkDAABqAwAAawMAAGwDAABtAwAAbgMAAG8DAABwAwAAcQMAAHIDAABzAwAAdAMAAHUDAAB2AwAAdwMAAHgDAAB5AwAAegMAAHsDAAB8AwAAfQMAAH4DAAB/AwAAgAMAAIEDAACCAwAAgwMAAIQDAACFAwAAhgMAAIcDAACIAwAAiQMAAIoDAACLAwAAjAMAAI0DAACOAwAAjwMAAJADAACRAwAAkgMAAJMDAACUAwAAlQMAAJYDAACXAwAAmAMAAJkDAACaAwAAmwMAAJwDAACdAwAAngMAAJ8DAACgAwAAoQMAAKIDAACjAwAApAMAAKUDAACmAwAApwMAAKgDAACpAwAAqgMAAKsDAACsAwAArQMAAK4DAACvAwAAsAMAALEDAACyAwAAswMAALQDAAC1AwAAtgMAALcDAAC4AwAAuQMAALoDAAC7AwAAvAMAAL0DAAC+AwAAvwMAAMADAADBAwAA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hAUAAIUFAACGBQAAhwUAAIgFAACJBQAAigUAAIsFAACMBQAAjQUAAI4FAACPBQAAkAUAAJEFAACSBQAAkwUAAJQFAACVBQAAlgUAAJcFAACYBQAAmQUAAJoFAACbBQAAnAUAAJ0FAACeBQAAnwUAAKAFAAChBQAAogUAAKMFAACkBQAApQUAAKYFAACnBQAAqAUAAKkFAACqBQAAqwUAAKwFAACtBQAArgUAAK8FAACwBQAAsQUAALIFAACzBQAAtAUAALUFAAC2BQAAtwUAALgFAAC5BQAAugUAALsFAAC8BQAAvQUAAL4FAAC/BQAAwAUAAMEFAADCBQAAwwUAAMQFAADFBQAAxgUAAMcFAADIBQAAyQUAAMoFAADLBQAAzAUAAM0FAADOBQAAzwUAANAFAADRBQAA0gUAANMFAADUBQAA1QUAANYFAADXBQAA2AUAANkFAADaBQAA2wUAANwFAADdBQAA3gUAAN8FAADgBQAA4QUAAOIFAADjBQAA5AUAAOUFAADmBQAA5wUAAOgFAADpBQAA6gUAAOsFAADsBQAA7QUAAO4FAADvBQAA8AUAAPEFAADyBQAA8wUAAPQFAAD1BQAA9gUAAPcFAAD4BQAA+QUAAPoFAAD7BQAA/AUAAP0FAAD+BQAA/wUAAAAGAAABBgAAAgYAAAMGAAAEBgAABQYAAAYGAAAHBgAACAYAAAkGAAAKBgAACwYAAAwGAAANBgAADgYAAA8GAAAQBgAAEQYAABIGAAATBgAAFAYAABUGAAAWBgAAFwYAABgGAAAZBgAAGgYAABsGAAAcBgAAHQYAAB4GAAAfBgAAIAYAACEGAAAiBgAAIwYAACQGAAAlBgAAJgYAACcGAAAoBgAAKQYAACoGAAArBgAALAYAAC0GAAAuBgAALwYAADAGAAAxBgAAMgYAADMGAAA0BgAANQYAADYGAAA3BgAAOAYAADkGAAA6BgAAOwYAADwGAAA9BgAAPgYAAD8GAABABgAAQQYAAEIGAABDBgAARAYAAEUGAABGBgAARwYAAEgGAABJBgAASgYAAEsGAABMBgAATQYAAE4GAABPBgAAUAYAAFEGAABSBgAAUwYAAFQGAABVBgAAVgYAAFcGAABYBgAAWQYAAFoGAABbBgAAXAYAAF0GAABeBgAAXwYAAGAGAABhBgAAYgYAAGMGAABkBgAAZQYAAGYGAABnBgAAaAYAAGkGAABqBgAAawYAAGwGAABtBgAAbgYAAG8GAABwBgAAcQYAAHIGAABzBgAAdAYAAHUGAAB2BgAAdwYAAHgGAAB5BgAAegYAAHsGAAB8BgAAfQYAAH4GAAB/BgAAgAYAAIEGAACCBgAAgwYAAIQGAACFBgAAhgYAAIcGAACIBgAAiQYAAIoGAACLBgAAjAYAAI0GAACOBgAAjwYAAJAGAACRBgAAkgYAAJMGAACUBgAAlQYAAJYGAACXBgAAmAYAAJkGAACaBgAAmwYAAJwGAACdBgAAngYAAJ8GAACgBgAAoQYAAKIGAACjBgAApAYAAKUGAACmBgAApwYAAKgGAACpBgAAqgYAAKsGAACsBgAArQYAAK4GAACvBgAAsAYAALEGAACyBgAAswYAALQGAAC1BgAAtgYAALcGAAC4BgAAuQYAALoGAAC7BgAAvAYAAL0GAAC+BgAAvwYAAMAGAADBBgAAwgYAAMMGAADEBgAAxQYAAMYGAADHBgAAyAYAAMkGAADKBgAAywYAAMwGAADNBgAAzgYAAM8GAADQBgAA0QYAANIGAADTBgAA1AYAANUGAADWBgAA1wYAANgGAADZBgAA2gYAANsGAADcBgAA3QYAAN4GAADfBgAA4AYAAOEGAADiBgAA4wYAAOQGAADlBgAA5gYAAOcGAADoBgAA6QYAAOoGAADrBgAA7AYAAO0GAADuBgAA7wYAAPAGAADxBgAA8gYAAPMGAAD0BgAA9QYAAPYGAAD3BgAA+AYAAPkGAAD6BgAA+wYAAPwGAAD9BgAA/gYAAP8GAAAABwAAAQcAAAIHAAADBwAABAcAAAUHAAAGBwAABwcAAAgHAAAJBwAACgcAAAsHAAAMBwAADQcAAA4HAAAPBwAAEAcAABEHAAASBwAAEwcAABQHAAAVBwAAFgcAABcHAAAYBwAAGQcAABoHAAAbBwAAHAcAAB0HAAAeBwAAHwcAACAHAAAhBwAAIgcAACMHAAAkBwAAJQcAACYHAAAnBwAAKAcAACkHAAAqBwAAKwcAACwHAAAtBwAALgcAAC8HAAAwBwAAMQcAADIHAAAzBwAANAcAADUHAAA2BwAANwcAADgHAAA5BwAAOgcAADsHAAA8BwAAPQcAAD4HAAA/BwAAQAcAAEEHAABCBwAAQwcAAEQHAABFBwAARgcAAEcHAABIBwAASQcAAEoHAABLBwAATAcAAE0HAABOBwAATwcAAFAHAABRBwAAUgcAAFMHAABUBwAAVQcAAFYHAABXBwAAWAcAAFkHAABaBwAAWwcAAFwHAABdBwAAXgcAAF8HAABgBwAAYQcAAGIHAABjBwAAZAcAAGUHAABmBwAAZwcAAGgHAABpBwAAagcAAGsHAABsBwAAbQcAAG4HAABvBwAAcAcAAHEHAAByBwAAcwcAAHQHAAB1BwAAdgcAAHcHAAB4BwAAeQcAAHoHAAB7BwAAfAcAAH0HAAB+BwAAfwcAAIAHAACBBwAAggcAAIMHAACEBwAAhQcAAIYHAACHBwAAiAcAAIkHAACKBwAAiwcAAIwHAACNBwAAjgcAAI8HAACQBwAAkQcAAJIHAACTBwAAlAcAAJUHAACWBwAAlwcAAJgHAACZBwAAmgcAAJsHAACcBwAAnQcAAJ4HAACfBwAAoAcAAKEHAACiBwAAowcAAKQHAAClBwAApgcAAKcHAACoBwAAqQcAAKoHAACrBwAArAcAAK0HAACuBwAArwcAALAHAACxBwAAsgcAALMHAAC0BwAAtQcAALYHAAC3BwAAuAcAALkHAAC6BwAAuwcAALwHAAC9BwAAvgcAAL8HAADABwAAwQcAAMIHAADDBwAAxAcAAMUHAADGBwAAxwcAAMgHAADJBwAAygcAAMsHAADMBwAAzQcAAM4HAADPBwAA0AcAANEHAADSBwAA0wcAANQHAADVBwAA1gcAANcHAADYBwAA2QcAANoHAADbBwAA3AcAAN0HAADeBwAA3wcAAOAHAADhBwAA4gcAAOMHAADkBwAA5QcAAOYHAADnBwAA6AcAAOkHAADqBwAA6wcAAOwHAADtBwAA7gcAAO8HAADwBwAA8QcAAPIHAADzBwAA9AcAAPUHAAD2BwAA9wcAAPgHAAD5BwAA+gcAAPsHAAD8BwAA/QcAAP4HAAD/BwAAAAgAAAEIAAACCAAAAwgAAAQIAAAFCAAABggAAAcIAAAICAAACQgAAAoIAAALCAAADAgAAA0IAAAOCAAADwgAABAIAAARCAAAEggAABMIAAAUCAAAFQgAABYIAAAXCAAAGAgAABkIAAAaCAAAGwgAABwIAAAdCAAAHggAAB8IAAAgCAAAIQgAACIIAAAjCAAAJAgAACUIAAAmCAAAJwgAAI/CdbwOdFq9/oMrvQrXo7wMxlG9Iv4bvQrXo7ziBIS70xy8vI/CdbxTBGm7R1rUvI/CdbwOdFq9/oMrvQrXo7ziBIS70xy8vI/CdbyYlHe9tq2COwrXo7yQ/mq9JkPVOgrXo7wMxlG9Iv4bvY/CdbwOdFq9/oMrvY/CdbyYlHe9tq2COwrXo7wMxlG9Iv4bvY/CdbxTBOm7tq2CPArXo7wfQtq7mwlVPArXo7yQ/mq9JkPVOo/CdbyYlHe9tq2CO4/CdbxTBOm7tq2CPArXo7yQ/mq9JkPVOo/Cdbw+wy49kATEPArXo7wK1yM9O8SnPArXo7wfQtq7mwlVPI/CdbxTBOm7tq2CPI/Cdbw+wy49kATEPArXo7wfQtq7mwlVPI/Cdbw+wy492q6zvArXo7wK1yM9Qf6cvArXo7wK1yM9O8SnPI/Cdbw+wy49kATEPI/Cdbw+wy492q6zvArXo7wK1yM9O8SnPI/CdbxTBGm7R1rUvArXo7ziBIS70xy8vArXo7wK1yM9Qf6cvI/Cdbw+wy492q6zvI/CdbxTBGm7R1rUvArXo7wK1yM9Qf6cvI/CdTwOdFq9/oMrvY/CdbwOdFq9/oMrvY/CdbxTBGm7R1rUvI/CdTxTBGm7R1rUvI/CdTwOdFq9/oMrvY/CdbxTBGm7R1rUvI/CdTyYlHe9tq2CO4/CdbyYlHe9tq2CO4/CdbwOdFq9/oMrvY/CdTwOdFq9/oMrvY/CdTyYlHe9tq2CO4/CdbwOdFq9/oMrvY/CdTxTBOm7tq2CPI/CdbxTBOm7tq2CPI/CdbyYlHe9tq2CO4/CdTyYlHe9tq2CO4/CdTxTBOm7tq2CPI/CdbyYlHe9tq2CO4/CdTw+wy49kATEPI/Cdbw+wy49kATEPI/CdbxTBOm7tq2CPI/CdTxTBOm7tq2CPI/CdTw+wy49kATEPI/CdbxTBOm7tq2CPI/CdTw+wy492q6zvI/Cdbw+wy492q6zvI/Cdbw+wy49kATEPI/CdTw+wy49kATEPI/CdTw+wy492q6zvI/Cdbw+wy49kATEPI/CdTxTBGm7R1rUvI/CdbxTBGm7R1rUvI/Cdbw+wy492q6zvI/CdTw+wy492q6zvI/CdTxTBGm7R1rUvI/Cdbw+wy492q6zvArXozwMxlG9Iv4bvY/CdTwOdFq9/oMrvY/CdTxTBGm7R1rUvArXozziBIS70xy8vArXozwMxlG9Iv4bvY/CdTxTBGm7R1rUvArXozyQ/mq9JkPVOo/CdTyYlHe9tq2CO4/CdTwOdFq9/oMrvQrXozwMxlG9Iv4bvQrXozyQ/mq9JkPVOo/CdTwOdFq9/oMrvQrXozwfQtq7mwlVPI/CdTxTBOm7tq2CPI/CdTyYlHe9tq2COwrXozyQ/mq9JkPVOgrXozwfQtq7mwlVPI/CdTyYlHe9tq2COwrXozwK1yM9O8SnPI/CdTw+wy49kATEPI/CdTxTBOm7tq2CPArXozwfQtq7mwlVPArXozwK1yM9O8SnPI/CdTxTBOm7tq2CPArXozwK1yM9Qf6cvI/CdTw+wy492q6zvI/CdTw+wy49kATEPArXozwK1yM9O8SnPArXozwK1yM9Qf6cvI/CdTw+wy49kATEPArXozziBIS70xy8vI/CdTxTBGm7R1rUvI/CdTw+wy492q6zvArXozwK1yM9Qf6cvArXozziBIS70xy8vI/CdTw+wy492q6zvArXo7ziBIS70xy8vArXo7wMxlG9Iv4bvQrXo7yQ/mq9JkPVOgrXo7ziBIS70xy8vArXo7yQ/mq9JkPVOgrXo7wfQtq7mwlVPArXo7ziBIS70xy8vArXo7wfQtq7mwlVPArXo7wK1yM9O8SnPArXo7ziBIS70xy8vArXo7wK1yM9O8SnPArXo7wK1yM9Qf6cvArXozyQ/mq9JkPVOgrXozwMxlG9Iv4bvQrXozziBIS70xy8vArXozwfQtq7mwlVPArXozyQ/mq9JkPVOgrXozziBIS70xy8vArXozwK1yM9O8SnPArXozwfQtq7mwlVPArXozziBIS70xy8vArXozwK1yM9Qf6cvArXozwK1yM9O8SnPArXozziBIS70xy8vMkvlrwce6c9/q9kvYwlv7z7MKE9R/BwvYwlv7xAUC89R/Bwvckvlrwceyc9/q9kvckvlrwce6c9/q9kvYwlv7xAUC89R/BwvckvlrzrK1M92hiXvowlv7ztr0k90ZCVvowlv7z7MKE9R/Bwvckvlrwce6c9/q9kvckvlrzrK1M92hiXvowlv7z7MKE9R/Bwvckvlry0ohG92hiXvowlv7x6zwG90ZCVvowlv7ztr0k90ZCVvskvlrzrK1M92hiXvskvlry0ohG92hiXvowlv7ztr0k90ZCVvskvlrxTBGk7R8Q3vowlv7xfxMY7K804vowlv7x6zwG90ZCVvskvlry0ohG92hiXvskvlrxTBGk7R8Q3vowlv7x6zwG90ZCVvskvlrwceyc9/q9kvYwlv7xAUC89R/BwvYwlv7xfxMY7K804vskvlrxTBGk7R8Q3vskvlrwceyc9/q9kvYwlv7xfxMY7K804vskvljwce6c9/q9kvckvlrwce6c9/q9kvckvlrwceyc9/q9kvckvljwceyc9/q9kvckvljwce6c9/q9kvckvlrwceyc9/q9kvckvljzrK1M92hiXvskvlrzrK1M92hiXvskvlrwce6c9/q9kvckvljwce6c9/q9kvckvljzrK1M92hiXvskvlrwce6c9/q9kvckvljy0ohG92hiXvskvlry0ohG92hiXvskvlrzrK1M92hiXvskvljzrK1M92hiXvskvljy0ohG92hiXvskvlrzrK1M92hiXvskvljxTBGk7R8Q3vskvlrxTBGk7R8Q3vskvlry0ohG92hiXvskvljy0ohG92hiXvskvljxTBGk7R8Q3vskvlry0ohG92hiXvskvljwceyc9/q9kvckvlrwceyc9/q9kvckvlrxTBGk7R8Q3vskvljxTBGk7R8Q3vskvljwceyc9/q9kvckvlrxTBGk7R8Q3vowlvzz7MKE9R/Bwvckvljwce6c9/q9kvckvljwceyc9/q9kvYwlvzxAUC89R/BwvYwlvzz7MKE9R/Bwvckvljwceyc9/q9kvYwlvzztr0k90ZCVvskvljzrK1M92hiXvskvljwce6c9/q9kvYwlvzz7MKE9R/BwvYwlvzztr0k90ZCVvskvljwce6c9/q9kvYwlvzx6zwG90ZCVvskvljy0ohG92hiXvskvljzrK1M92hiXvowlvzztr0k90ZCVvowlvzx6zwG90ZCVvskvljzrK1M92hiXvowlvzxfxMY7K804vskvljxTBGk7R8Q3vskvljy0ohG92hiXvowlvzx6zwG90ZCVvowlvzxfxMY7K804vskvljy0ohG92hiXvowlvzxAUC89R/Bwvckvljwceyc9/q9kvckvljxTBGk7R8Q3vowlvzxfxMY7K804vowlvzxAUC89R/BwvckvljxTBGk7R8Q3vowlv7xAUC89R/BwvYwlv7z7MKE9R/BwvYwlv7ztr0k90ZCVvowlv7xAUC89R/BwvYwlv7ztr0k90ZCVvowlv7x6zwG90ZCVvowlv7xfxMY7K804vowlv7x6zwG90ZCVvowlv7xAUC89R/BwvYwlvzztr0k90ZCVvowlvzz7MKE9R/BwvYwlvzxAUC89R/BwvYwlvzx6zwG90ZCVvowlvzztr0k90ZCVvowlvzxAUC89R/BwvYwlvzxAUC89R/BwvYwlvzx6zwG90ZCVvowlvzxfxMY7K804vjXxrLwceyc9NbS0Pg502ryHJTI9LCyzPg502rxpGiQ9fvRAPjXxrLzW6hg9bOQ9PjXxrLwceyc9NbS0Pg502rxpGiQ9fvRAPjXxrLz5MqA9NbS0Pg502rxrzZo9LCyzPg502ryHJTI9LCyzPjXxrLwceyc9NbS0PjXxrLz5MqA9NbS0Pg502ryHJTI9LCyzPjXxrLwK16M9bOQ9Pg502rwyUJ49fvRAPg502rxrzZo9LCyzPjXxrLz5MqA9NbS0PjXxrLwK16M9bOQ9Pg502rxrzZo9LCyzPjXxrLzW6hg9bOQ9Pg502rxpGiQ9fvRAPg502rwyUJ49fvRAPjXxrLwK16M9bOQ9PjXxrLzW6hg9bOQ9Pg502rwyUJ49fvRAPjXxrDwceyc9NbS0PjXxrLwceyc9NbS0PjXxrLzW6hg9bOQ9PjXxrDzW6hg9bOQ9PjXxrDwceyc9NbS0PjXxrLzW6hg9bOQ9PjXxrDz5MqA9NbS0PjXxrLz5MqA9NbS0PjXxrLwceyc9NbS0PjXxrDwceyc9NbS0PjXxrDz5MqA9NbS0PjXxrLwceyc9NbS0PjXxrDwK16M9bOQ9PjXxrLwK16M9bOQ9PjXxrLz5MqA9NbS0PjXxrDz5MqA9NbS0PjXxrDwK16M9bOQ9PjXxrLz5MqA9NbS0PjXxrDzW6hg9bOQ9PjXxrLzW6hg9bOQ9PjXxrLwK16M9bOQ9PjXxrDwK16M9bOQ9PjXxrDzW6hg9bOQ9PjXxrLwK16M9bOQ9Pg502jyHJTI9LCyzPjXxrDwceyc9NbS0PjXxrDzW6hg9bOQ9Pg502jxpGiQ9fvRAPg502jyHJTI9LCyzPjXxrDzW6hg9bOQ9Pg502jxrzZo9LCyzPjXxrDz5MqA9NbS0PjXxrDwceyc9NbS0Pg502jyHJTI9LCyzPg502jxrzZo9LCyzPjXxrDwceyc9NbS0Pg502jwyUJ49fvRAPjXxrDwK16M9bOQ9PjXxrDz5MqA9NbS0Pg502jxrzZo9LCyzPg502jwyUJ49fvRAPjXxrDz5MqA9NbS0Pg502jxpGiQ9fvRAPjXxrDzW6hg9bOQ9PjXxrDwK16M9bOQ9Pg502jwyUJ49fvRAPg502jxpGiQ9fvRAPjXxrDwK16M9bOQ9Pg502rxpGiQ9fvRAPg502ryHJTI9LCyzPg502rxrzZo9LCyzPg502rxpGiQ9fvRAPg502rxrzZo9LCyzPg502rwyUJ49fvRAPg502jxrzZo9LCyzPg502jyHJTI9LCyzPg502jxpGiQ9fvRAPg502jwyUJ49fvRAPg502jxrzZo9LCyzPg502jxpGiQ9fvRAPskvlrwK16M9I6SxPowlv7wgZKg9cV2wPowlv7wgZKg99dxUPskvlrwK16M9kE9SPskvlrwK16M9I6SxPowlv7wgZKg99dxUPskvlrwOdNo9I6SxPowlv7xD99U9cV2wPowlv7wgZKg9cV2wPskvlrwK16M9I6SxPskvlrwOdNo9I6SxPowlv7wgZKg9cV2wPskvlrwfGN49kE9SPowlv7yDetk99dxUPowlv7xD99U9cV2wPskvlrwOdNo9I6SxPskvlrwfGN49kE9SPowlv7xD99U9cV2wPskvlrwK16M9kE9SPowlv7wgZKg99dxUPowlv7yDetk99dxUPskvlrwfGN49kE9SPskvlrwK16M9kE9SPowlv7yDetk99dxUPskvljwK16M9I6SxPskvlrwK16M9I6SxPskvlrwK16M9kE9SPskvljwK16M9kE9SPskvljwK16M9I6SxPskvlrwK16M9kE9SPskvljwOdNo9I6SxPskvlrwOdNo9I6SxPskvlrwK16M9I6SxPskvljwK16M9I6SxPskvljwOdNo9I6SxPskvlrwK16M9I6SxPskvljwfGN49kE9SPskvlrwfGN49kE9SPskvlrwOdNo9I6SxPskvljwOdNo9I6SxPskvljwfGN49kE9SPskvlrwOdNo9I6SxPskvljwK16M9kE9SPskvlrwK16M9kE9SPskvlrwfGN49kE9SPskvljwfGN49kE9SPskvljwK16M9kE9SPskvlrwfGN49kE9SPowlvzwgZKg9cV2wPskvljwK16M9I6SxPskvljwK16M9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yAiUPbc/SLxQjN09BruYPE9nMrxPG+g9yAiUPbc/SLwR7OU9hpWRPbc/SLxQjN09hpWRPU9nMrwSXds9yAiUPU9nMrxPG+g9yAiUPbc/SLxQjN09hpWRPU9nMrxPG+g9/+2OPLc/SLwR7OU9BruYPLc/SLwR7OU9hpWRPU9nMrxPG+g9yAiUPU9nMrxPG+g9/+2OPLc/SLwR7OU9hpWRPU9nMrwSXds9/+2OPLc/SLxQjN09BruYPLc/SLwR7OU9BruYPE9nMrxPG+g9/+2OPE9nMrwSXds9/+2OPLc/SLwR7OU9BruYPE9nMjwSXds9yAiUPU9nMrwSXds9yAiUPU9nMrwSXds9/+2OPE9nMjwSXds9/+2OPE9nMjwSXds9yAiUPU9nMrwSXds9/+2OPE9nMjxPG+g9yAiUPU9nMrxPG+g9yAiUPU9nMrwSXds9yAiUPU9nMjwSXds9yAiUPU9nMjxPG+g9yAiUPU9nMrwSXds9yAiUPU9nMjxPG+g9/+2OPE9nMrxPG+g9/+2OPE9nMrxPG+g9yAiUPU9nMjxPG+g9yAiUPU9nMjxPG+g9/+2OPE9nMrxPG+g9yAiUPU9nMjwSXds9/+2OPE9nMrwSXds9/+2OPE9nMrxPG+g9/+2OPE9nMjxPG+g9/+2OPE9nMjwSXds9/+2OPE9nMrxPG+g9/+2OPLc/SDxQjN09hpWRPU9nMjwSXds9yAiUPU9nMjwSXds9/+2OPLc/SDxQjN09BruYPLc/SDxQjN09hpWRPU9nMjwSXds9/+2OPLc/SDwR7OU9hpWRPU9nMjxPG+g9yAiUPU9nMjwSXds9yAiUPbc/SDxQjN09hpWRPbc/SDwR7OU9hpWRPU9nMjwSXds9yAiUPbc/SDwR7OU9BruYPE9nMjxPG+g9/+2OPE9nMjxPG+g9yAiUPbc/SDwR7OU9hpWRPbc/SDwR7OU9BruYPE9nMjxPG+g9yAiUPbc/SDxQjN09BruYPE9nMjwSXds9/+2OPE9nMjxPG+g9/+2OPLc/SDwR7OU9BruYPLc/SDxQjN09BruYPE9nMjxPG+g9/+2OPLc/SLxQjN09BruYPLc/SLxQjN09hpWRPbc/SLwR7OU9hpWRPbc/SLxQjN09BruYPLc/SLwR7OU9hpWRPbc/SLwR7OU9BruYPLc/SDwR7OU9hpWRPbc/SDxQjN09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f8gHP5YHyruKdZs9f8gHPxHfc7xpLI09bLgEPxHfc7zo8HE9bLgEPxHfc7zo8HE9f8gHPxHfc7xpLI09bLgEPxHfc7zo8HE9f8gHPxHfc7xpLI09f8gHPxHfc7zo8HE9bLgEP5YHyrunXlU9bLgEP5YHyrunXlU9f8gHPxHfc7zo8HE9bLgEP5YHyrunXlU9f8gHPxHfc7zo8HE9f8gHP5YHyrunXlU9bLgEP5YHyjunXlU9bLgEP5YHyjunXlU9f8gHP5YHyrunXlU9bLgEP5YHyjunXlU9f8gHP5YHyrunXlU9f8gHP5YHyjunXlU9bLgEPxHfczzo8HE9bLgEPxHfczzo8HE9f8gHP5YHyjunXlU9bLgEPxHfczzo8HE9f8gHP5YHyjunXlU9f8gHPxHfczzo8HE9bLgEPxHfczxpLI09bLgEPxHfczxpLI09f8gHPxHfczzo8HE9bLgEPxHfczxpLI09f8gHPxHfczzo8HE9f8gHPwAAAABvEoM9bLgEP5YHyjuKdZs9bLgEPxHfczxpLI09bLgEPwAAAABvEoM9f8gHPxHfczxpLI09f8gHP5YHyjuKdZs9f8gHPwAAAABvEoM9bLgEP5YHyruKdZs9bLgEP5YHyjuKdZs9bLgEPwAAAABvEoM9f8gHP5YHyjuKdZs9f8gHP5YHyruKdZs9f8gHPwAAAABvEoM9bLgEPxHfc7xpLI09bLgEP5YHyruKdZs9bLgEPwAAAABvEoM9f8gHP5YHyruKdZs9f8gHPxHfc7xpLI09f8gHPwAAAABvEoM9bLgEPxHfc7zo8HE9bLgEPxHfc7xpLI09bLgEPwAAAABvEoM9f8gHPxHfc7xpLI09f8gHPxHfc7zo8HE9f8gHPwAAAABvEoM9bLgEP5YHyrunXlU9bLgEPxHfc7zo8HE9bLgEPwAAAABvEoM9f8gHPxHfc7zo8HE9f8gHP5YHyrunXlU9f8gHPwAAAABvEoM9bLgEP5YHyjunXlU9bLgEP5YHyrunXlU9bLgEPwAAAABvEoM9f8gHP5YHyrunXlU9f8gHP5YHyjunXlU9f8gHPwAAAABvEoM9bLgEPxHfczzo8HE9bLgEP5YHyjunXlU9bLgEPwAAAABvEoM9f8gHP5YHyjunXlU9f8gHPxHfczzo8HE9f8gHPwAAAABvEoM9bLgEPxHfczxpLI09bLgEPxHfczzo8HE9bLgEPwAAAABvEoM9f8gHPxHfczzo8HE9f8gHPxHfczxpLI09f8gHP+Ej3r5vvGO/njASvuEj3r5vvGO/njASvuEj3r5vvGO/njASvuEj3r5vvGO/njASvuEj3r5vvGO/njASvuEj3r5vvGO/njASvvsL8b7tIYS+svlXP/sL8b7tIYS+svlXP/sL8b7tIYS+svlXP/sL8b7tIYS+svlXP/sL8b7tIYS+svlXP/sL8b7tIYS+svlXP+Ej3r5vvGM/njASPuEj3r5vvGM/njASPuEj3r5vvGM/njASPuEj3r5vvGM/njASPuEj3r5vvGM/njASPuEj3r5vvGM/njASPvsL8b7tIYQ+svlXv/sL8b7tIYQ+svlXv/sL8b7tIYQ+svlXv/sL8b7tIYQ+svlXv/sL8b7tIYQ+svlXv/sL8b7tIYQ+svlXvwAAAIAKxHy/1UEivgAAAIAKxHy/1UEivgAAAIAKxHy/1UEivgAAAIAKxHy/1UEivgAAAIAKxHy/1UEivgAAAIAKxHy/1UEivgAAAADUxJW+eM10PwAAAADUxJW+eM10PwAAAADUxJW+eM10PwAAAADUxJW+eM10PwAAAADUxJW+eM10PwAAAADUxJW+eM10PwAAAAAKxHw/1UEiPgAAAAAKxHw/1UEiPgAAAAAKxHw/1UEiPgAAAAAKxHw/1UEiPgAAAAAKxHw/1UEiPgAAAAAKxHw/1UEiPgAAAADUxJU+eM10vwAAAADUxJU+eM10vwAAAADUxJU+eM10vwAAAADUxJU+eM10vwAAAADUxJU+eM10vwAAAADUxJU+eM10v+Ej3j5vvGO/njASvuEj3j5vvGO/njASvuEj3j5vvGO/njASvuEj3j5vvGO/njASvuEj3j5vvGO/njASvuEj3j5vvGO/njASvvsL8T7tIYS+svlXP/sL8T7tIYS+svlXP/sL8T7tIYS+svlXP/sL8T7tIYS+svlXP/sL8T7tIYS+svlXP/sL8T7tIYS+svlXP+Ej3j5vvGM/njASPuEj3j5vvGM/njASPuEj3j5vvGM/njASPuEj3j5vvGM/njASPuEj3j5vvGM/njASPuEj3j5vvGM/njASPvsL8T7tIYQ+svlXv/sL8T7tIYQ+svlXv/sL8T7tIYQ+svlXv/sL8T7tIYQ+svlXv/sL8T7tIYQ+svlXv/sL8T7tIYQ+svlXvwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgG7l3b65BWU/PcDevW7l3b65BWU/PcDevW7l3b65BWU/PcDevW7l3b65BWU/PcDevW7l3b65BWU/PcDevW7l3b65BWU/PcDevdW18r4AAAAAimhhv9W18r4AAAAAimhhv9W18r4AAAAAimhhv9W18r4AAACAimhhv9W18r4AAACAimhhv9W18r4AAACAimhhvxZB4L7BNFi/1radPhZB4L7BNFi/1radPhZB4L7BNFi/1radPhZB4L7BNFi/1radPhZB4L7BNFi/1radPhZB4L7BNFi/1radPtW18r4AAAAAimhhP9W18r4AAAAAimhhP9W18r4AAAAAimhhP9W18r4AAAAAimhhP9W18r4AAAAAimhhP9W18r4AAAAAimhhPwAAAAD2IH4/eiv3vQAAAAD2IH4/eiv3vQAAAAD2IH4/eiv3vQAAAAD2IH4/eiv3vQAAAAD2IH4/eiv3vQAAAAD2IH4/eiv3vQAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAACggHC//2+vPgAAAACggHC//2+vPgAAAACggHC//2+vPgAAAACggHC//2+vPgAAAACggHC//2+vPgAAAACggHC//2+vPgAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAP27l3T65BWU/PcDevW7l3T65BWU/PcDevW7l3T65BWU/PcDevW7l3T65BWU/PcDevW7l3T65BWU/PcDevW7l3T65BWU/PcDevdW18j4AAAAAimhhv9W18j4AAAAAimhhv9W18j4AAAAAimhhv9W18j4AAAAAimhhv9W18j4AAAAAimhhv9W18j4AAAAAimhhvxZB4D7BNFi/1radPhZB4D7BNFi/1radPhZB4D7BNFi/1radPhZB4D7BNFi/1radPhZB4D7BNFi/1radPhZB4D7BNFi/1radPtW18j4AAAAAimhhP9W18j4AAAAAimhhP9W18j4AAAAAimhhP9W18j4AAACAimhhP9W18j4AAACAimhhP9W18j4AAACAimhhPwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAIGR675JHQi/RAg2v4GR675JHQi/RAg2v4GR675JHQi/RAg2v4GR675JHQi/RAg2v4GR675JHQi/RAg2v4GR675JHQi/RAg2v5db3r7KlGK/cGcrPpdb3r7KlGK/cGcrPpdb3r7KlGK/cGcrPpdb3r7KlGK/cGcrPpdb3r7KlGK/cGcrPpdb3r7KlGK/cGcrPoGR675JHQg/RAg2P4GR675JHQg/RAg2P4GR675JHQg/RAg2P4GR675JHQg/RAg2P4GR675JHQg/RAg2P4GR675JHQg/RAg2P5db3r7KlGI/cGcrvpdb3r7KlGI/cGcrvpdb3r7KlGI/cGcrvpdb3r7KlGI/cGcrvpdb3r7KlGI/cGcrvpdb3r7KlGI/cGcrvgAAAIDwTRm/dwVNvwAAAIDwTRm/dwVNvwAAAIDwTRm/dwVNvwAAAIDwTRm/dwVNvwAAAIDwTRm/dwVNvwAAAIDwTRm/dwVNvwAAAACKinu/Jkk+PgAAAACKinu/Jkk+PgAAAACKinu/Jkk+PgAAAACKinu/Jkk+PgAAAACKinu/Jkk+PgAAAACKinu/Jkk+PgAAAADwTRk/dwVNPwAAAADwTRk/dwVNPwAAAADwTRk/dwVNPwAAAADwTRk/dwVNPwAAAADwTRk/dwVNPwAAAADwTRk/dwVNPwAAAACKins/Jkk+vgAAAACKins/Jkk+vgAAAACKins/Jkk+vgAAAACKins/Jkk+vgAAAACKins/Jkk+vgAAAACKins/Jkk+voGR6z5JHQi/RAg2v4GR6z5JHQi/RAg2v4GR6z5JHQi/RAg2v4GR6z5JHQi/RAg2v4GR6z5JHQi/RAg2v4GR6z5JHQi/RAg2v5db3j7KlGK/cGcrPpdb3j7KlGK/cGcrPpdb3j7KlGK/cGcrPpdb3j7KlGK/cGcrPpdb3j7KlGK/cGcrPpdb3j7KlGK/cGcrPoGR6z5JHQg/RAg2P4GR6z5JHQg/RAg2P4GR6z5JHQg/RAg2P4GR6z5JHQg/RAg2P4GR6z5JHQg/RAg2P4GR6z5JHQg/RAg2P5db3j7KlGI/cGcrvpdb3j7KlGI/cGcrvpdb3j7KlGI/cGcrvpdb3j7KlGI/cGcrvpdb3j7KlGI/cGcrvpdb3j7KlGI/cGcrvgAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAGv4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+P2v4Kr8AAAAA/4k+PwTsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAGv4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAAAA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+v2v4Kr8AAACA/4k+vwAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAIAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwAAAIAAAACAAACAvwTsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAGv4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAAAA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+P2v4Kj8AAACA/4k+PwTsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAGv4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+v2v4Kj8AAAAA/4k+vwAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAAATsHz8F50c/AAAAgATsHz8F50c/AAAAgATsHz8F50c/AAAAgAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAATsH78F50c/AAAAAAAAgL8WvkolAAAAAAAAgL8WvkolAAAAAAAAgL8WvkolAAAAAAAAgL8WvkolAAAAAAAAgL8WvkolAAAAAAAAgL8WvkolAAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAATsH78F50e/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAATsHz8F50e/AAAAAAAAgD+RDhimAAAAAAAAgD+RDhimAAAAAAAAgD+RDhimAAAAAAAAgD+RDhimAAAAAAAAgD+RDhimAAAAAAAAgD+RDhimAAAAAAAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAACAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAIAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAAABAAAAAgAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACQAAAAlAAAAJgAAACcAAAAoAAAAKQAAACoAAAArAAAALAAAAC0AAAAuAAAALwAAADAAAAAxAAAAMgAAADMAAAA0AAAANQAAADYAAAA3AAAAOAAAADkAAAA6AAAAOwAAADwAAAA9AAAAPgAAAD8AAABAAAAAQQAAAEIAAABDAAAARAAAAEUAAABGAAAARwAAAEgAAABJAAAASgAAAEsAAABMAAAATQAAAE4AAABPAAAAUAAAAFEAAABSAAAAUwAAAFQAAABVAAAAVgAAAFcAAABYAAAAWQAAAFoAAABbAAAAXAAAAF0AAABeAAAAXwAAAGAAAABhAAAAYgAAAGMAAABkAAAAZQAAAGYAAABnAAAAaAAAAGkAAABqAAAAawAAAGwAAABtAAAAbgAAAG8AAABwAAAAcQAAAHIAAABzAAAAdAAAAHUAAAB2AAAAdwAAAHgAAAB5AAAAegAAAHsAAAB8AAAAfQAAAH4AAAB/AAAAgAAAAIEAAACCAAAAgwAAAIQAAACFAAAAhgAAAIcAAACIAAAAiQAAAIoAAACLAAAAjAAAAI0AAACOAAAAjwAAAJAAAACRAAAAkgAAAJMAAACUAAAAlQAAAJYAAACXAAAAmAAAAJkAAACaAAAAmwAAAJwAAACdAAAAngAAAJ8AAACgAAAAoQAAAKIAAACjAAAApAAAAKUAAACmAAAApwAAAKgAAACpAAAAqgAAAKsAAACsAAAArQAAAK4AAACvAAAAsAAAALEAAACyAAAAswAAALQAAAC1AAAAtgAAALcAAAC4AAAAuQAAALoAAAC7AAAAvAAAAL0AAAC+AAAAvwAAAMAAAADBAAAAwgAAAMMAAADEAAAAxQAAAMYAAADHAAAAyAAAAMkAAADKAAAAywAAAMwAAADNAAAAzgAAAM8AAADQAAAA0QAAANIAAADTAAAA1AAAANUAAADWAAAA1wAAANgAAADZAAAA2gAAANsAAADcAAAA3QAAAN4AAADfAAAA4AAAAOEAAADiAAAA4wAAAOQAAADlAAAA5gAAAOcAAADoAAAA6QAAAOoAAADrAAAA7AAAAO0AAADuAAAA7wAAAPAAAADxAAAA8gAAAPMAAAD0AAAA9QAAAPYAAAD3AAAA+AAAAPkAAAD6AAAA+wAAAPwAAAD9AAAA/gAAAP8AAAAAAQAAAQEAAAIBAAADAQAABAEAAAUBAAAGAQAABwEAAAgBAAAJAQAACgEAAAsBAAAMAQAADQEAAA4BAAAPAQAAEAEAABEBAAASAQAAEwEAABQBAAAVAQAAFgEAABcBAAAYAQAAGQEAABoBAAAbAQAAHAEAAB0BAAAeAQAAHwEAACABAAAhAQAAIgEAACMBAAAkAQAAJQEAACYBAAAnAQAAKAEAACkBAAAqAQAAKwEAACwBAAAtAQAALgEAAC8BAAAwAQAAMQEAADIBAAAzAQAANAEAADUBAAA2AQAANwEAADgBAAA5AQAAOgEAADsBAAA8AQAAPQEAAD4BAAA/AQAAQAEAAEEBAABCAQAAQwEAAEQBAABFAQAARgEAAEcBAABIAQAASQEAAEoBAABLAQAATAEAAE0BAABOAQAATwEAAFABAABRAQAAUgEAAFMBAABUAQAAVQEAAFYBAABXAQAAWAEAAFkBAABaAQAAWwEAAFwBAABdAQAAXgEAAF8BAABgAQAAYQEAAGIBAABjAQAAZAEAAGUBAABmAQAAZwEAAGgBAABpAQAAagEAAGsBAABsAQAAbQEAAG4BAABvAQAAcAEAAHEBAAByAQAAcwEAAHQBAAB1AQAAdgEAAHcBAAB4AQAAeQEAAHoBAAB7AQAAfAEAAH0BAAB+AQAAfwEAAIABAACBAQAAggEAAIMBAACEAQAAhQEAAIYBAACHAQAAiAEAAIkBAACKAQAAiwEAAIwBAACNAQAAjgEAAI8BAACQAQAAkQEAAJIBAACTAQAAlAEAAJUBAACWAQAAlwEAAJgBAACZAQAAmgEAAJsBAACcAQAAnQEAAJ4BAACfAQAAoAEAAKEBAACiAQAAowEAAKQBAAClAQAApgEAAKcBAACoAQAAqQEAAKoBAACrAQAArAEAAK0BAACuAQAArwEAALABAACxAQAAsgEAALMBAAC0AQAAtQEAALYBAAC3AQAAuAEAALkBAAC6AQAAuwEAALwBAAC9AQAAvgEAAL8BAADAAQAAwQEAAMIBAADDAQAAxAEAAMUBAADGAQAAxwEAAMgBAADJAQAAygEAAMsBAADMAQAAzQEAAM4BAADPAQAA0AEAANEBAADSAQAA0wEAANQBAADVAQAA1gEAANcBAADYAQAA2QEAANoBAADbAQAA3AEAAN0BAADeAQAA3wEAAOABAADhAQAA4gEAAOMBAADkAQAA5QEAAOYBAADnAQAA6AEAAOkBAADqAQAA6wEAAOwBAADtAQAA7gEAAO8BAADwAQAA8QEAAPIBAADzAQAA9AEAAPUBAAD2AQAA9wEAAPgBAAD5AQAA+gEAAPsBAAD8AQAA/QEAAP4BAAD/AQAAAAIAAAECAAACAgAAAwIAAAQCAAAFAgAABgIAAAcCAAAIAgAACQIAAAoCAAALAgAADAIAAA0CAAAOAgAADwIAABACAAARAgAAEgIAABMCAAAUAgAAFQIAABYCAAAXAgAAGAIAABkCAAAaAgAAGwIAABwCAAAdAgAAHgIAAB8CAAAgAgAAIQIAACICAAAjAgAAJAIAACUCAAAmAgAAJwIAACgCAAApAgAAKgIAACsCAAAsAgAALQIAAC4CAAAvAgAAMAIAADECAAAyAgAAMwIAADQCAAA1AgAANgIAADcCAAA4AgAAOQIAADoCAAA7AgAAPAIAAD0CAAA+AgAAPwIAAEACAABBAgAAQgIAAEMCAABEAgAARQIAAEYCAABHAgAASAIAAEkCAABKAgAASwIAAEwCAABNAgAATgIAAE8CAABQAgAAUQIAAFICAABTAgAAVAIAAFUCAABWAgAAVwIAAFgCAABZAgAAWgIAAFsCAABcAgAAXQIAAF4CAABfAgAAYAIAAGECAABiAgAAYwIAAGQCAABlAgAAZgIAAGcCAABoAgAAaQIAAGoCAABrAgAAbAIAAG0CAABuAgAAbwIAAHACAABxAgAAcgIAAHMCAAB0AgAAdQIAAHYCAAB3AgAAeAIAAHkCAAB6AgAAewIAAHwCAAB9AgAAfgIAAH8CAACAAgAAgQIAAIICAACDAgAAhAIAAIUCAACGAgAAhwIAAIgCAACJAgAAigIAAIsCAACMAgAAjQIAAI4CAACPAgAAkAIAAJECAACSAgAAkwIAAJQCAACVAgAAlgIAAJcCAACYAgAAmQIAAJoCAACbAgAAnAIAAJ0CAACeAgAAnwIAAKACAAChAgAAogIAAKMCAACkAgAApQIAAKYCAACnAgAAqAIAAKkCAACqAgAAqwIAAKwCAACtAgAArgIAAK8CAACwAgAAsQIAALICAACzAgAAtAIAALUCAAC2AgAAtwIAALgCAAC5AgAAugIAALsCAAC8AgAAvQIAAL4CAAC/AgAAwAIAAMECAADCAgAAwwIAAMQCAADFAgAAxgIAAMcCAADIAgAAyQIAAMoCAADLAgAAzAIAAM0CAADOAgAAzwIAANACAADRAgAA0gIAANMCAADUAgAA1QIAANYCAADXAgAA2AIAANkCAADaAgAA2wIAANwCAADdAgAA3gIAAN8CAADgAgAA4QIAAOICAADjAgAA5AIAAOUCAADmAgAA5wIAAOgCAADpAgAA6gIAAOsCAADsAgAA7QIAAO4CAADvAgAA8AIAAPECAADyAgAA8wIAAPQCAAD1AgAA9gIAAPcCAAD4AgAA+QIAAPoCAAD7AgAA/AIAAP0CAAD+AgAA/wIAAAADAAABAwAAAgMAAAMDAAAEAwAABQMAAAYDAAAHAwAACAMAAAkDAAAKAwAACwMAAAwDAAANAwAADgMAAA8DAAAQAwAAEQMAABIDAAATAwAAFAMAABUDAAAWAwAAFwMAABgDAAAZAwAAGgMAABsDAAAcAwAAHQMAAB4DAAAfAwAAIAMAACEDAAAiAwAAIwMAACQDAAAlAwAAJgMAACcDAAAoAwAAKQMAACoDAAArAwAALAMAAC0DAAAuAwAALwMAADADAAAxAwAAMgMAADMDAAA0AwAANQMAADYDAAA3AwAAOAMAADkDAAA6AwAAOwMAADwDAAA9AwAAPgMAAD8DAABAAwAAQQMAAEIDAABDAwAARAMAAEUDAABGAwAARwMAAEgDAABJAwAASgMAAEsDAABMAwAATQMAAE4DAABPAwAAUAMAAFEDAABSAwAAUwMAAA==";
      const b64_102 = "Z2xURgIAAADYmAEAxBsAAEpTT057ImFzc2V0Ijp7InZlcnNpb24iOiIyLjAiLCJnZW5lcmF0b3IiOiJTdHlsaXplZCBMb3ctUG9seSBBSy00NyBSZWxvYWQgQW5pbWF0aW9uIEJ1aWxkZXIifSwic2NlbmUiOjAsInNjZW5lcyI6W3sibmFtZSI6IkFLNDdfUmVsb2FkX1NjZW5lIiwibm9kZXMiOlswXX1dLCJub2RlcyI6W3sibmFtZSI6IkFLNDdfUm9vdCIsIm1lc2giOjAsImNoaWxkcmVuIjpbMSwyXSwidHJhbnNsYXRpb24iOlswLjAsMC4wLDAuMF0sInJvdGF0aW9uIjpbMC4wLDAuMCwwLjAsMS4wXX0seyJuYW1lIjoiTWFnYXppbmVfTm9kZSIsIm1lc2giOjEsInRyYW5zbGF0aW9uIjpbMC4wLDAuMDQwODg4ODg4ODg4ODg4ODg0LDAuMTk3MzkwNjU0OTMwMTE1MjZdLCJyb3RhdGlvbiI6WzAuMCwwLjAsMC4wLDEuMF19LHsibmFtZSI6IkNoYXJnaW5nSGFuZGxlX05vZGUiLCJtZXNoIjoyLCJ0cmFuc2xhdGlvbiI6WzAuMDMyMjIyMjIyMjIyMjIyMjUsMC4wODA4ODg4ODg4ODg4ODkxLDAuMTE5NjM5Nzg4Mjk2NzY2MzJdLCJyb3RhdGlvbiI6WzAuMCwwLjAsMC4wLDEuMF19XSwibWVzaGVzIjpbeyJuYW1lIjoiQUs0N19Cb2R5X01lc2giLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjowLCJOT1JNQUwiOjF9LCJpbmRpY2VzIjoyLCJtYXRlcmlhbCI6MCwibW9kZSI6NH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjozLCJOT1JNQUwiOjR9LCJpbmRpY2VzIjo1LCJtYXRlcmlhbCI6MSwibW9kZSI6NH0seyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo2LCJOT1JNQUwiOjd9LCJpbmRpY2VzIjo4LCJtYXRlcmlhbCI6MiwibW9kZSI6NH1dfSx7Im5hbWUiOiJBSzQ3X01hZ2F6aW5lX01lc2giLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo5LCJOT1JNQUwiOjEwfSwiaW5kaWNlcyI6MTEsIm1hdGVyaWFsIjowLCJtb2RlIjo0fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjEyLCJOT1JNQUwiOjEzfSwiaW5kaWNlcyI6MTQsIm1hdGVyaWFsIjoyLCJtb2RlIjo0fV19LHsibmFtZSI6IkFLNDdfQ2hhcmdpbmdIYW5kbGVfTWVzaCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE1LCJOT1JNQUwiOjE2fSwiaW5kaWNlcyI6MTcsIm1hdGVyaWFsIjowLCJtb2RlIjo0fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE4LCJOT1JNQUwiOjE5fSwiaW5kaWNlcyI6MjAsIm1hdGVyaWFsIjoyLCJtb2RlIjo0fV19XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiTWF0X0d1bm1ldGFsXzFGMjkzNyIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDEzNzAyMDgzMDQ3Mjg5Njg2LDAuMDIyMTczODg0NzkzMzg3MzgsMC4wMzgyMDQzNzE1OTUzNDY1LDEuMF0sIm1ldGFsbGljRmFjdG9yIjowLjEyLCJyb3VnaG5lc3NGYWN0b3IiOjAuODh9LCJkb3VibGVTaWRlZCI6ZmFsc2V9LHsibmFtZSI6Ik1hdF9Xb29kXzkyNDAwRSIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMjg3NDQwODM3NzI2OTE3NSwwLjA1MTI2OTQ1ODM3NDA0MzI0LDAuMDA0MzkxNDQyMDM3NDEwMjkzLDEuMF0sIm1ldGFsbGljRmFjdG9yIjowLjAsInJvdWdobmVzc0ZhY3RvciI6MC45fSwiZG91YmxlU2lkZWQiOmZhbHNlfSx7Im5hbWUiOiJNYXRfQWNjZW50X0Y1OUUwQiIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuOTEzMDk4NjUxNzkzNDE5MiwwLjM0MTkxNDQyNDkwODY2MDksMC4wMDMzNDY1MzU3NjM4OTkxNjEsMS4wXSwibWV0YWxsaWNGYWN0b3IiOjAuMDUsInJvdWdobmVzc0ZhY3RvciI6MC43OH0sImRvdWJsZVNpZGVkIjpmYWxzZX1dLCJhbmltYXRpb25zIjpbeyJuYW1lIjoiUmVsb2FkIiwic2FtcGxlcnMiOlt7ImlucHV0IjoyMSwiaW50ZXJwb2xhdGlvbiI6IkxJTkVBUiIsIm91dHB1dCI6MjJ9LHsiaW5wdXQiOjIxLCJpbnRlcnBvbGF0aW9uIjoiTElORUFSIiwib3V0cHV0IjoyM30seyJpbnB1dCI6MjEsImludGVycG9sYXRpb24iOiJMSU5FQVIiLCJvdXRwdXQiOjI0fSx7ImlucHV0IjoyMSwiaW50ZXJwb2xhdGlvbiI6IkxJTkVBUiIsIm91dHB1dCI6MjV9LHsiaW5wdXQiOjIxLCJpbnRlcnBvbGF0aW9uIjoiTElORUFSIiwib3V0cHV0IjoyNn0seyJpbnB1dCI6MjEsImludGVycG9sYXRpb24iOiJMSU5FQVIiLCJvdXRwdXQiOjI3fV0sImNoYW5uZWxzIjpbeyJzYW1wbGVyIjowLCJ0YXJnZXQiOnsibm9kZSI6MCwicGF0aCI6InRyYW5zbGF0aW9uIn19LHsic2FtcGxlciI6MSwidGFyZ2V0Ijp7Im5vZGUiOjAsInBhdGgiOiJyb3RhdGlvbiJ9fSx7InNhbXBsZXIiOjIsInRhcmdldCI6eyJub2RlIjoxLCJwYXRoIjoidHJhbnNsYXRpb24ifX0seyJzYW1wbGVyIjozLCJ0YXJnZXQiOnsibm9kZSI6MSwicGF0aCI6InJvdGF0aW9uIn19LHsic2FtcGxlciI6NCwidGFyZ2V0Ijp7Im5vZGUiOjIsInBhdGgiOiJ0cmFuc2xhdGlvbiJ9fSx7InNhbXBsZXIiOjUsInRhcmdldCI6eyJub2RlIjoyLCJwYXRoIjoicm90YXRpb24ifX1dfV0sImJ1ZmZlclZpZXdzIjpbeyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjAsImJ5dGVMZW5ndGgiOjIwODgwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MjA4ODAsImJ5dGVMZW5ndGgiOjIwODgwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NDE3NjAsImJ5dGVMZW5ndGgiOjY5NjAsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo0ODcyMCwiYnl0ZUxlbmd0aCI6NDg5NiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjUzNjE2LCJieXRlTGVuZ3RoIjo0ODk2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NTg1MTIsImJ5dGVMZW5ndGgiOjE2MzIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo2MDE0NCwiYnl0ZUxlbmd0aCI6ODIwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjY4MzUyLCJieXRlTGVuZ3RoIjo4MjA4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NzY1NjAsImJ5dGVMZW5ndGgiOjI3MzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo3OTI5NiwiYnl0ZUxlbmd0aCI6MzE2OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjgyNDY0LCJieXRlTGVuZ3RoIjozMTY4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6ODU2MzIsImJ5dGVMZW5ndGgiOjEwNTYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo4NjY4OCwiYnl0ZUxlbmd0aCI6MTAwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjg3Njk2LCJieXRlTGVuZ3RoIjoxMDA4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6ODg3MDQsImJ5dGVMZW5ndGgiOjMzNiwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjg5MDQwLCJieXRlTGVuZ3RoIjoxMDA4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6OTAwNDgsImJ5dGVMZW5ndGgiOjEwMDgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5MTA1NiwiYnl0ZUxlbmd0aCI6MzM2LCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6OTEzOTIsImJ5dGVMZW5ndGgiOjEwMDgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5MjQwMCwiYnl0ZUxlbmd0aCI6MTAwOCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjkzNDA4LCJieXRlTGVuZ3RoIjozMzYsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5Mzc0NCwiYnl0ZUxlbmd0aCI6MTcyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6OTM5MTYsImJ5dGVMZW5ndGgiOjUxNn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjk0NDMyLCJieXRlTGVuZ3RoIjo2ODh9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5NTEyMCwiYnl0ZUxlbmd0aCI6NTE2fSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6OTU2MzYsImJ5dGVMZW5ndGgiOjY4OH0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjk2MzI0LCJieXRlTGVuZ3RoIjo1MTZ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5Njg0MCwiYnl0ZUxlbmd0aCI6Njg4fV0sImFjY2Vzc29ycyI6W3siYnVmZmVyVmlldyI6MCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjE3NDAsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMDI2NjY2NjY3MzEyMzgzNjUsLTAuMDM4MjIyMjIzNTIwMjc4OTMsLTAuMzExMDYzNDM4NjUzOTQ1OV0sIm1heCI6WzAuMDM1NTU1NTU2NDE2NTExNTM2LDAuMTIyNjY2NjY0NDIxNTU4MzgsMC41NTg5MzY1MzYzMTIxMDMzXX0seyJidWZmZXJWaWV3IjoxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTc0MCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjIsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50IjoxNzQwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDA4LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjAyNjY2NjY2NzMxMjM4MzY1LC0wLjA2MDQ0NDQ0NDQxNzk1MzQ5LC0wLjI5NTExMTQ3NzM3NTAzMDVdLCJtYXgiOlswLjAyNjY2NjY2NzMxMjM4MzY1LDAuMTA4NDQ0NDQ0ODM1MTg2LDAuMzUyOTM3MzcwNTM4NzExNTVdfSx7ImJ1ZmZlclZpZXciOjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MDgsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3Ijo1LCJjb21wb25lbnRUeXBlIjo1MTI1LCJjb3VudCI6NDA4LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Njg0LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjAyODg4ODg4ODY1NzA5MzA0OCwtMC4wNzExMTExMTI4MzMwMjMwNywtMC4yNDMyNjc1NjU5NjU2NTI0N10sIm1heCI6WzAuMDI4ODg4ODg4NjU3MDkzMDQ4LDAuMTIyNjY2NjY0NDIxNTU4MzgsMC41MzA0MDMwNzc2MDIzODY1XX0seyJidWZmZXJWaWV3Ijo3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Njg0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6OCwiY29tcG9uZW50VHlwZSI6NTEyNSwiY291bnQiOjY4NCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI2NCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMjE2NjY2NjY0OTI4MTk3ODYsLTAuMTU4MjIyMjI4Mjg4NjUwNSwtMC4wOTU2OTY4MzY3MDk5NzYyXSwibWF4IjpbMC4wMjE2NjY2NjY0OTI4MTk3ODYsMC4wLDAuMDUxODU4OTA1NzAyODI5MzZdfSx7ImJ1ZmZlclZpZXciOjEwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjY0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTEsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50IjoyNjQsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjEyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6ODQsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMDIxMTExMTEwMjI1MzE5ODYyLC0wLjEyNDQ0NDQ0NzQ1Nzc5MDM3LC0wLjA1MTgyODkxMzM5MDYzNjQ0NF0sIm1heCI6WzAuMDIxMTExMTEwMjI1MzE5ODYyLC0wLjA5MDY2NjY2NjYyNjkzMDI0LDAuMDI5OTI0OTQyMTgwNTE0MzM2XX0seyJidWZmZXJWaWV3IjoxMywiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTQsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50Ijo4NCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MTUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMTQ0NDQ0NDQzMjg1NDY1MjQsLTAuMDA1MzMzMzMzMjc2MjEyMjE1LC0wLjAwODk3Mjk4MzgwNzMyNTM2M10sIm1heCI6WzAuMDA3Nzc3Nzc3OTY2MTExODk4LDAuMDA1MzMzMzMzMjc2MjEyMjE1LDAuMDA4OTcyOTgzODA3MzI1MzYzXX0seyJidWZmZXJWaWV3IjoxNiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MTcsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50Ijo4NCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MTgsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo4NCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4wMDIyMjIyMjIyNzYwMzE5NzEsLTAuMDA2MjIyMjIyMDAwMzYwNDg5LC0wLjAwNjk3ODk4NzcxNjEzODM2M10sIm1heCI6WzAuMDA4ODg4ODg5MTA0MTI3ODg0LDAuMDA2MjIyMjIyMDAwMzYwNDg5LDAuMDA2OTc4OTg3NzE2MTM4MzYzXX0seyJidWZmZXJWaWV3IjoxOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjg0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjAsImNvbXBvbmVudFR5cGUiOjUxMjUsImNvdW50Ijo4NCwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MywidHlwZSI6IlNDQUxBUiIsIm1pbiI6WzAuMF0sIm1heCI6WzEuMzk5OTk5OTc2MTU4MTQyXX0seyJidWZmZXJWaWV3IjoyMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjMsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MywidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjI0LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDMsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyNSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjQzLCJ0eXBlIjoiVkVDNCJ9LHsiYnVmZmVyVmlldyI6MjYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MywidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDMsInR5cGUiOiJWRUM0In1dLCJidWZmZXJzIjpbeyJieXRlTGVuZ3RoIjo5NzUyOH1dfSAg+HwBAEJJTgAgZKi8ov4NPUda1DxhC7a8vHQTPf4ZyDxhC7a8vHQTPUfEt7wgZKi8ov4NPZAExLwgZKi8ov4NPUda1DxhC7a8vHQTPUfEt7wgZKi8T2cyPUda1DxhC7a8NfEsPf4ZyDxhC7a8vHQTPf4ZyDwgZKi8ov4NPUda1DwgZKi8T2cyPUda1DxhC7a8vHQTPf4ZyDwgZKi8T2cyPZAExLxhC7a8NfEsPUfEt7xhC7a8NfEsPf4ZyDwgZKi8T2cyPUda1DwgZKi8T2cyPZAExLxhC7a8NfEsPf4ZyDwgZKi8ov4NPZAExLxhC7a8vHQTPUfEt7xhC7a8NfEsPUfEt7wgZKi8T2cyPZAExLwgZKi8ov4NPZAExLxhC7a8NfEsPUfEt7wgZKg8ov4NPUda1DwgZKi8ov4NPUda1DwgZKi8ov4NPZAExLwgZKg8ov4NPZAExLwgZKg8ov4NPUda1DwgZKi8ov4NPZAExLwgZKg8T2cyPUda1DwgZKi8T2cyPUda1DwgZKi8ov4NPUda1DwgZKg8ov4NPUda1DwgZKg8T2cyPUda1DwgZKi8ov4NPUda1DwgZKg8T2cyPZAExLwgZKi8T2cyPZAExLwgZKi8T2cyPUda1DwgZKg8T2cyPUda1DwgZKg8T2cyPZAExLwgZKi8T2cyPUda1DwgZKg8ov4NPZAExLwgZKi8ov4NPZAExLwgZKi8T2cyPZAExLwgZKg8T2cyPZAExLwgZKg8ov4NPZAExLwgZKi8T2cyPZAExLxhC7Y8vHQTPf4ZyDwgZKg8ov4NPUda1DwgZKg8ov4NPZAExLxhC7Y8vHQTPUfEt7xhC7Y8vHQTPf4ZyDwgZKg8ov4NPZAExLxhC7Y8NfEsPf4ZyDwgZKg8T2cyPUda1DwgZKg8ov4NPUda1DxhC7Y8vHQTPf4ZyDxhC7Y8NfEsPf4ZyDwgZKg8ov4NPUda1DxhC7Y8NfEsPUfEt7wgZKg8T2cyPZAExLwgZKg8T2cyPUda1DxhC7Y8NfEsPf4ZyDxhC7Y8NfEsPUfEt7wgZKg8T2cyPUda1DxhC7Y8vHQTPUfEt7wgZKg8ov4NPZAExLwgZKg8T2cyPZAExLxhC7Y8NfEsPUfEt7xhC7Y8vHQTPUfEt7wgZKg8T2cyPZAExLxhC7a8vHQTPUfEt7xhC7a8vHQTPf4ZyDxhC7a8NfEsPf4ZyDxhC7a8vHQTPUfEt7xhC7a8NfEsPf4ZyDxhC7a8NfEsPUfEt7xhC7Y8NfEsPf4ZyDxhC7Y8vHQTPf4ZyDxhC7Y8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OY7jPf6DK731SZ88OY7jPf6DK731SZ886yvTPSOFXL31SZ+8OY7jPf6DK731SZ88LR+rPSOFXL31SZ+8LR+rPSOFXL31SZ+86yvTPSOFXL31SZ886yvTPSOFXL31SZ88LR+rPSOFXL31SZ+86yvTPSOFXL2issM8QqyvPdUKEj71SZ88LR+rPSMOFT71SZ88LR+rPSOFXL2issM8QqyvPZBPUr2issM8QqyvPdUKEj71SZ88LR+rPSOFXL2issM8WpHTPfGvDj71SZ88/M/WPbb4ED71SZ88LR+rPSMOFT6issM8QqyvPdUKEj6issM8WpHTPfGvDj71SZ88LR+rPSMOFT6issM8IwHfPcM4/j31SZ88OY7jPUc7/z31SZ88/M/WPbb4ED6issM8WpHTPfGvDj6issM8IwHfPcM4/j31SZ88/M/WPbb4ED6issM8IwHfPc4cKL31SZ88OY7jPf6DK731SZ88OY7jPUc7/z2issM8IwHfPcM4/j2issM8IwHfPc4cKL31SZ88OY7jPUc7/z2issM8YOXQPZBPUr31SZ886yvTPSOFXL31SZ88OY7jPf6DK72issM8IwHfPc4cKL2issM8YOXQPZBPUr31SZ88OY7jPf6DK72issM8QqyvPZBPUr31SZ88LR+rPSOFXL31SZ886yvTPSOFXL2issM8YOXQPZBPUr2issM8QqyvPZBPUr31SZ886yvTPSOFXL2issO8QqyvPZBPUr2issO8QqyvPdUKEj6issO8WpHTPfGvDj6issO8QqyvPZBPUr2issO8WpHTPfGvDj6issO8IwHfPcM4/j2issO8QqyvPZBPUr2issO8IwHfPcM4/j2issO8IwHfPc4cKL2issO8QqyvPZBPUr2issO8IwHfPc4cKL2issO8YOXQPZBPUr2issM8WpHTPfGvDj6issM8QqyvPdUKEj6issM8QqyvPZBPUr2issM8IwHfPcM4/j2issM8WpHTPfGvDj6issM8QqyvPZBPUr2issM8IwHfPc4cKL2issM8IwHfPcM4/j2issM8QqyvPZBPUr2issM8YOXQPZBPUr2issM8IwHfPc4cKL2issM8QqyvPZBPUr228/086ytTPSPvvz2PwvU8GtdWPbEYvj2PwvU8/uSAPQZRNby28/08u9x+PZAERLy28/086ytTPSPvvz2PwvU8/uSAPQZRNby28/08ZkCBPSPvvz2PwvU8i5N/PbEYvj2PwvU8GtdWPbEYvj228/086ytTPSPvvz228/08ZkCBPSPvvz2PwvU8GtdWPbEYvj228/08zhiXPZAERLyPwvU8NkOVPQZRNbyPwvU8i5N/PbEYvj228/08ZkCBPSPvvz228/08zhiXPZAERLyPwvU8i5N/PbEYvj228/08u9x+PZAERLyPwvU8/uSAPQZRNbyPwvU8NkOVPQZRNby28/08zhiXPZAERLy28/08u9x+PZAERLyPwvU8NkOVPQZRNbwgig096ytTPSPvvz228/086ytTPSPvvz228/08u9x+PZAERLwgig09u9x+PZAERLwgig096ytTPSPvvz228/08u9x+PZAERLwgig09ZkCBPSPvvz228/08ZkCBPSPvvz228/086ytTPSPvvz0gig096ytTPSPvvz0gig09ZkCBPSPvvz228/086ytTPSPvvz0gig09zhiXPZAERLy28/08zhiXPZAERLy28/08ZkCBPSPvvz0gig09ZkCBPSPvvz0gig09zhiXPZAERLy28/08ZkCBPSPvvz0gig09u9x+PZAERLy28/08u9x+PZAERLy28/08zhiXPZAERLwgig09zhiXPZAERLwgig09u9x+PZAERLy28/08zhiXPZAERLy0ohE9GtdWPbEYvj0gig096ytTPSPvvz0gig09u9x+PZAERLy0ohE9/uSAPQZRNby0ohE9GtdWPbEYvj0gig09u9x+PZAERLy0ohE9i5N/PbEYvj0gig09ZkCBPSPvvz0gig096ytTPSPvvz20ohE9GtdWPbEYvj20ohE9i5N/PbEYvj0gig096ytTPSPvvz20ohE9NkOVPQZRNbwgig09zhiXPZAERLwgig09ZkCBPSPvvz20ohE9i5N/PbEYvj20ohE9NkOVPQZRNbwgig09ZkCBPSPvvz20ohE9/uSAPQZRNbwgig09u9x+PZAERLwgig09zhiXPZAERLy0ohE9NkOVPQZRNby0ohE9/uSAPQZRNbwgig09zhiXPZAERLyPwvU8/uSAPQZRNbyPwvU8GtdWPbEYvj2PwvU8i5N/PbEYvj2PwvU8/uSAPQZRNbyPwvU8i5N/PbEYvj2PwvU8NkOVPQZRNby0ohE9i5N/PbEYvj20ohE9GtdWPbEYvj20ohE9/uSAPQZRNby0ohE9NkOVPQZRNby0ohE9i5N/PbEYvj20ohE9/uSAPQZRNbw18ay86ytTPbVDn763P8i8cKdMPVo+nr63P8i8UlFSPdoYl7418ay8DnRaPX8Tlr418ay86ytTPbVDn763P8i8UlFSPdoYl7418ay86I4cvbVDn763P8i8LGwUvVo+nr63P8i8cKdMPVo+nr418ay86ytTPbVDn7418ay86I4cvbVDn763P8i8cKdMPVo+nr418ay8xUYVvX8Tlr63P8i8SsIOvdoYl763P8i8LGwUvVo+nr418ay86I4cvbVDn7418ay8xUYVvX8Tlr63P8i8LGwUvVo+nr418ay8DnRaPX8Tlr63P8i8UlFSPdoYl763P8i8SsIOvdoYl7418ay8xUYVvX8Tlr418ay8DnRaPX8Tlr63P8i8SsIOvdoYl7418aw86ytTPbVDn7418ay86ytTPbVDn7418ay8DnRaPX8Tlr418aw8DnRaPX8Tlr418aw86ytTPbVDn7418ay8DnRaPX8Tlr418aw86I4cvbVDn7418ay86I4cvbVDn7418ay86ytTPbVDn7418aw86ytTPbVDn7418aw86I4cvbVDn7418ay86ytTPbVDn7418aw8xUYVvX8Tlr418ay8xUYVvX8Tlr418ay86I4cvbVDn7418aw86I4cvbVDn7418aw8xUYVvX8Tlr418ay86I4cvbVDn7418aw8DnRaPX8Tlr418ay8DnRaPX8Tlr418ay8xUYVvX8Tlr418aw8xUYVvX8Tlr418aw8DnRaPX8Tlr418ay8xUYVvX8Tlr63P8g8cKdMPVo+nr418aw86ytTPbVDn7418aw8DnRaPX8Tlr63P8g8UlFSPdoYl763P8g8cKdMPVo+nr418aw8DnRaPX8Tlr63P8g8LGwUvVo+nr418aw86I4cvbVDn7418aw86ytTPbVDn763P8g8cKdMPVo+nr63P8g8LGwUvVo+nr418aw86ytTPbVDn763P8g8SsIOvdoYl7418aw8xUYVvX8Tlr418aw86I4cvbVDn763P8g8LGwUvVo+nr63P8g8SsIOvdoYl7418aw86I4cvbVDn763P8g8UlFSPdoYl7418aw8DnRaPX8Tlr418aw8xUYVvX8Tlr63P8g8SsIOvdoYl763P8g8UlFSPdoYl7418aw8xUYVvX8Tlr63P8i8UlFSPdoYl763P8i8cKdMPVo+nr63P8i8LGwUvVo+nr63P8i8UlFSPdoYl763P8i8LGwUvVo+nr63P8i8SsIOvdoYl763P8g8LGwUvVo+nr63P8g8cKdMPVo+nr63P8g8UlFSPdoYl763P8g8SsIOvdoYl763P8g8LGwUvVo+nr63P8g8UlFSPdoYl75kqOy7yONLOyPvvz20ohG8tKKROxHfvD20ohG8tKKROyPvvzxkqOy7yONLO9quszxkqOy7yONLOyPvvz20ohG8tKKROyPvvzxkqOy7YQs2PCPvvz20ohG8+TIgPBHfvD20ohG8tKKROxHfvD1kqOy7yONLOyPvvz1kqOy7YQs2PCPvvz20ohG8tKKROxHfvD1kqOy7YQs2PNquszy0ohG8+TIgPCPvvzy0ohG8+TIgPBHfvD1kqOy7YQs2PCPvvz1kqOy7YQs2PNquszy0ohG8+TIgPBHfvD1kqOy7yONLO9quszy0ohG8tKKROyPvvzy0ohG8+TIgPCPvvzxkqOy7YQs2PNquszxkqOy7yONLO9quszy0ohG8+TIgPCPvvzxkqOw7yONLOyPvvz1kqOy7yONLOyPvvz1kqOy7yONLO9quszxkqOw7yONLO9quszxkqOw7yONLOyPvvz1kqOy7yONLO9quszxkqOw7YQs2PCPvvz1kqOy7YQs2PCPvvz1kqOy7yONLOyPvvz1kqOw7yONLOyPvvz1kqOw7YQs2PCPvvz1kqOy7yONLOyPvvz1kqOw7YQs2PNquszxkqOy7YQs2PNquszxkqOy7YQs2PCPvvz1kqOw7YQs2PCPvvz1kqOw7YQs2PNquszxkqOy7YQs2PCPvvz1kqOw7yONLO9quszxkqOy7yONLO9quszxkqOy7YQs2PNquszxkqOw7YQs2PNquszxkqOw7yONLO9quszxkqOy7YQs2PNquszy0ohE8tKKROxHfvD1kqOw7yONLOyPvvz1kqOw7yONLO9quszy0ohE8tKKROyPvvzy0ohE8tKKROxHfvD1kqOw7yONLO9quszy0ohE8+TIgPBHfvD1kqOw7YQs2PCPvvz1kqOw7yONLOyPvvz20ohE8tKKROxHfvD20ohE8+TIgPBHfvD1kqOw7yONLOyPvvz20ohE8+TIgPCPvvzxkqOw7YQs2PNquszxkqOw7YQs2PCPvvz20ohE8+TIgPBHfvD20ohE8+TIgPCPvvzxkqOw7YQs2PCPvvz20ohE8tKKROyPvvzxkqOw7yONLO9quszxkqOw7YQs2PNquszy0ohE8+TIgPCPvvzy0ohE8tKKROyPvvzxkqOw7YQs2PNquszy0ohG8tKKROyPvvzy0ohG8tKKROxHfvD20ohG8+TIgPBHfvD20ohG8tKKROyPvvzy0ohG8+TIgPBHfvD20ohG8+TIgPCPvvzy0ohE8+TIgPBHfvD20ohE8tKKROxHfvD20ohE8tKKROyPvvzy0ohE8+TIgPCPvvzy0ohE8+TIgPBHfvD20ohE8tKKROyPvvzxkqOy7bxIDPH70wD20ohG81uoYPGzkvT20ohG81uoYPCOksT1kqOy7bxIDPBGUrj1kqOy7bxIDPH70wD20ohG81uoYPCOksT1kqOy7CtcjPX70wD20ohG88GAePWzkvT20ohG81uoYPGzkvT1kqOy7bxIDPH70wD1kqOy7CtcjPX70wD20ohG81uoYPGzkvT1kqOy7CtcjPRGUrj20ohG88GAePSOksT20ohG88GAePWzkvT1kqOy7CtcjPX70wD1kqOy7CtcjPRGUrj20ohG88GAePWzkvT1kqOy7bxIDPBGUrj20ohG81uoYPCOksT20ohG88GAePSOksT1kqOy7CtcjPRGUrj1kqOy7bxIDPBGUrj20ohG88GAePSOksT1kqOw7bxIDPH70wD1kqOy7bxIDPH70wD1kqOy7bxIDPBGUrj1kqOw7bxIDPBGUrj1kqOw7bxIDPH70wD1kqOy7bxIDPBGUrj1kqOw7CtcjPX70wD1kqOy7CtcjPX70wD1kqOy7bxIDPH70wD1kqOw7bxIDPH70wD1kqOw7CtcjPX70wD1kqOy7bxIDPH70wD1kqOw7CtcjPRGUrj1kqOy7CtcjPRGUrj1kqOy7CtcjPX70wD1kqOw7CtcjPX70wD1kqOw7CtcjPRGUrj1kqOy7CtcjPX70wD1kqOw7bxIDPBGUrj1kqOy7bxIDPBGUrj1kqOy7CtcjPRGUrj1kqOw7CtcjPRGUrj1kqOw7bxIDPBGUrj1kqOy7CtcjPRGUrj20ohE81uoYPGzkvT1kqOw7bxIDPH70wD1kqOw7bxIDPBGUrj20ohE81uoYPCOksT20ohE81uoYPGzkvT1kqOw7bxIDPBGUrj20ohE88GAePWzkvT1kqOw7CtcjPX70wD1kqOw7bxIDPH70wD20ohE81uoYPGzkvT20ohE88GAePWzkvT1kqOw7bxIDPH70wD20ohE88GAePSOksT1kqOw7CtcjPRGUrj1kqOw7CtcjPX70wD20ohE88GAePWzkvT20ohE88GAePSOksT1kqOw7CtcjPX70wD20ohE81uoYPCOksT1kqOw7bxIDPBGUrj1kqOw7CtcjPRGUrj20ohE88GAePSOksT20ohE81uoYPCOksT1kqOw7CtcjPRGUrj20ohG81uoYPCOksT20ohG81uoYPGzkvT20ohG88GAePWzkvT20ohG81uoYPCOksT20ohG88GAePWzkvT20ohG88GAePSOksT20ohE88GAePWzkvT20ohE81uoYPGzkvT20ohE81uoYPCOksT20ohE88GAePSOksT20ohE88GAePWzkvT20ohE81uoYPCOksT3I40u7bxKDPP4ZSD20opG70xKMPBa/RD20opG7jiKXPNLuKz3I40u7tKKRPJFuJz3I40u7bxKDPP4ZSD20opG7jiKXPNLuKz3I40u7+TIgPbVvWD20opG76I4cPSWtUz20opG70xKMPBa/RD3I40u7bxKDPP4ZSD3I40u7+TIgPbVvWD20opG70xKMPBa/RD3I40u7+TIgPdquMz20opG76I4cPbxJNz20opG76I4cPSWtUz3I40u7+TIgPbVvWD3I40u7+TIgPdquMz20opG76I4cPSWtUz3I40u7tKKRPJFuJz20opG7jiKXPNLuKz20opG76I4cPbxJNz3I40u7+TIgPdquMz3I40u7tKKRPJFuJz20opG76I4cPbxJNz3I40s7bxKDPP4ZSD3I40u7bxKDPP4ZSD3I40u7tKKRPJFuJz3I40s7tKKRPJFuJz3I40s7bxKDPP4ZSD3I40u7tKKRPJFuJz3I40s7+TIgPbVvWD3I40u7+TIgPbVvWD3I40u7bxKDPP4ZSD3I40s7bxKDPP4ZSD3I40s7+TIgPbVvWD3I40u7bxKDPP4ZSD3I40s7+TIgPdquMz3I40u7+TIgPdquMz3I40u7+TIgPbVvWD3I40s7+TIgPbVvWD3I40s7+TIgPdquMz3I40u7+TIgPbVvWD3I40s7tKKRPJFuJz3I40u7tKKRPJFuJz3I40u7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VpymPUWf3D6MJT+8DnTaPRAqyz5kqGy8MS3XPUkVzD5kqGy8MS3XPSHX1D6MJT+8DnTaPaNf1T6MJT+8DnTaPRAqyz5kqGy8MS3XPSHX1D6MJT+86ytTPRAqyz5kqGy8pLlZPUkVzD5kqGy8MS3XPUkVzD6MJT+8DnTaPRAqyz6MJT+86ytTPRAqyz5kqGy8MS3XPUkVzD6MJT886ytTPX6K3T6MJT+86ytTPX6K3T6MJT+86ytTPRAqyz6MJT886ytTPRAqyz6MJT886ytTPX6K3T6MJT+86ytTPRAqyz6MJT88HHunPX6K3T6MJT+8HHunPX6K3T6MJT+86ytTPX6K3T6MJT886ytTPX6K3T6MJT88HHunPX6K3T6MJT+86ytTPX6K3T6MJT88DnTaPaNf1T6MJT+8DnTaPaNf1T6MJT+8HHunPX6K3T6MJT88HHunPX6K3T6MJT88DnTaPaNf1T6MJT+8HHunPX6K3T6MJT88DnTaPRAqyz6MJT+8DnTaPRAqyz6MJT+8DnTaPaNf1T6MJT88DnTaPaNf1T6MJT88DnTaPRAqyz6MJT+8DnTaPaNf1T6MJT886ytTPRAqyz6MJT+86ytTPRAqyz6MJT+8DnTaPRAqyz6MJT88DnTaPRAqyz6MJT886ytTPRAqyz6MJT+8DnTaPRAqyz5kqGw8pLlZPUWf3D6MJT886ytTPX6K3T6MJT886ytTPRAqyz5kqGw8pLlZPUkVzD5kqGw8pLlZPUWf3D6MJT886ytTPRAqyz5kqGw8VpymPUWf3D6MJT88HHunPX6K3T6MJT886ytTPX6K3T5kqGw8pLlZPUWf3D5kqGw8VpymPUWf3D6MJT886ytTPX6K3T5kqGw8MS3XPSHX1D6MJT88DnTaPaNf1T6MJT88HHunPX6K3T5kqGw8VpymPUWf3D5kqGw8MS3XPSHX1D6MJT88HHunPX6K3T5kqGw8MS3XPUkVzD6MJT88DnTaPRAqyz6MJT88DnTaPaNf1T5kqGw8MS3XPSHX1D5kqGw8MS3XPUkVzD6MJT88DnTaPaNf1T5kqGw8pLlZPUkVzD6MJT886ytTPRAqyz6MJT88DnTaPRAqyz5kqGw8MS3XPUkVzD5kqGw8pLlZPUkVzD6MJT88DnTaPRAqyz5kqGy8pLlZPUkVzD5kqGy8pLlZPUWf3D5kqGy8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2ofPPX4g+j7fvBq8qTj7PVqoAT/iWVG8qTj7PVqoAT/iWVG82ofPPVqoAT/fvBq82ofPPVqoAT/fvBq8qTj7PVqoAT/iWVG82ofPPVqoAT/fvBq8qTj7PX4g+j7iWVG8qTj7PX4g+j7iWVG8qTj7PVqoAT/fvBq8qTj7PVqoAT/fvBq8qTj7PX4g+j7iWVG8qTj7PVqoAT/fvBq82ofPPX4g+j7iWVG82ofPPX4g+j7iWVG8qTj7PX4g+j7fvBq8qTj7PX4g+j7fvBq82ofPPX4g+j7iWVG8qTj7PX4g+j6JiAi84lnRPQNnAT/fvBq82ofPPVqoAT/fvBq82ofPPX4g+j6JiAi84lnRPSuj+j6JiAi84lnRPQNnAT/fvBq82ofPPX4g+j6JiAi8oWb5PQNnAT/fvBq8qTj7PVqoAT/fvBq82ofPPVqoAT+JiAi84lnRPQNnAT+JiAi8oWb5PQNnAT/fvBq82ofPPVqoAT+JiAi8oWb5PSuj+j7fvBq8qTj7PX4g+j7fvBq8qTj7PVqoAT+JiAi8oWb5PQNnAT+JiAi8oWb5PSuj+j7fvBq8qTj7PVqoAT+JiAi84lnRPSuj+j7fvBq82ofPPX4g+j7fvBq8qTj7PX4g+j6JiAi8oWb5PSuj+j6JiAi84lnRPSuj+j7fvBq8qTj7PX4g+j45jmO84lnRPSuj+j45jmO84lnRPQNnAT85jmO8oWb5PQNnAT85jmO84lnRPSuj+j45jmO8oWb5PQNnAT85jmO8oWb5PSuj+j6JiAi8oWb5PQNnAT+JiAi84lnRPQNnAT+JiAi84lnRPSuj+j6JiAi8oWb5PSuj+j6JiAi8oWb5PQNnAT+JiAi84lnRPSuj+j7fvBo82ofPPVqoAT+JiAg84lnRPQNnAT+JiAg84lnRPSuj+j7fvBo82ofPPX4g+j7fvBo82ofPPVqoAT+JiAg84lnRPSuj+j7fvBo8qTj7PVqoAT+JiAg8oWb5PQNnAT+JiAg84lnRPQNnAT/fvBo82ofPPVqoAT/fvBo8qTj7PVqoAT+JiAg84lnRPQNnAT/fvBo8qTj7PX4g+j6JiAg8oWb5PSuj+j6JiAg8oWb5PQNnAT/fvBo8qTj7PVqoAT/fvBo8qTj7PX4g+j6JiAg8oWb5PQNnAT/fvBo82ofPPX4g+j6JiAg84lnRPSuj+j6JiAg8oWb5PSuj+j7fvBo8qTj7PX4g+j7fvBo82ofPPX4g+j6JiAg8oWb5PSuj+j7iWVE82ofPPVqoAT/fvBo82ofPPVqoAT/fvBo82ofPPX4g+j7iWVE82ofPPX4g+j7iWVE82ofPPVqoAT/fvBo82ofPPX4g+j7iWVE8qTj7PVqoAT/fvBo8qTj7PVqoAT/fvBo82ofPPVqoAT/iWVE82ofPPVqoAT/iWVE8qTj7PVqoAT/fvBo82ofPPVqoAT/iWVE8qTj7PX4g+j7fvBo8qTj7PX4g+j7fvBo8qTj7PVqoAT/iWVE8qTj7PVqoAT/iWVE8qTj7PX4g+j7fvBo8qTj7PVqoAT/iWVE82ofPPX4g+j7fvBo82ofPPX4g+j7fvBo8qTj7PX4g+j7iWVE8qTj7PX4g+j7iWVE82ofPPX4g+j7fvBo8qTj7PX4g+j45jmM84lnRPQNnAT/iWVE82ofPPVqoAT/iWVE82ofPPX4g+j45jmM84lnRPSuj+j45jmM84lnRPQNnAT/iWVE82ofPPX4g+j45jmM8oWb5PQNnAT/iWVE8qTj7PVqoAT/iWVE82ofPPVqoAT85jmM84lnRPQNnAT85jmM8oWb5PQNnAT/iWVE82ofPPVqoAT85jmM8oWb5PSuj+j7iWVE8qTj7PX4g+j7iWVE8qTj7PVqoAT85jmM8oWb5PQNnAT85jmM8oWb5PSuj+j7iWVE8qTj7PVqoAT85jmM84lnRPSuj+j7iWVE82ofPPX4g+j7iWVE8qTj7PX4g+j45jmM8oWb5PSuj+j45jmM84lnRPSuj+j7iWVE8qTj7PX4g+j6JiAg84lnRPSuj+j6JiAg84lnRPQNnAT+JiAg8oWb5PQNnAT+JiAg84lnRPSuj+j6JiAg8oWb5PQNnAT+JiAg8oWb5PSuj+j45jmM8oWb5PQNnAT85jmM84lnRPQNnAT85jmM84lnRPSuj+j45jmM8oWb5PSuj+j45jmM8oWb5PQNnAT85jmM84lnRPSuj+j55DWM8EXqMPdFFBz+4GLw7+8aZPdFFBz+4GLw7+8aZPc+6DD95DWM8EXqMPdFFBz+4GLw7+8aZPc+6DD95DWM8EXqMPZ5rDT+4GLw7+8aZPdFFBz+4GLy7+8aZPdFFBz+4GLy7+8aZPc+6DD+4GLw7+8aZPdFFBz+4GLy7+8aZPc+6DD+4GLw7+8aZPc+6DD+4GLy7+8aZPdFFBz95DWO8EXqMPdFFBz95DWO8EXqMPZ5rDT+4GLy7+8aZPdFFBz95DWO8EXqMPZ5rDT+4GLy7+8aZPc+6DD95DWO8EXqMPdFFBz95DWO8mFVzPdFFBz95DWO8mFVzPallDj95DWO8EXqMPdFFBz95DWO8mFVzPallDj95DWO8EXqMPZ5rDT95DWO8mFVzPdFFBz+4GLy7xbtYPdFFBz+4GLy7xbtYPXcWDz95DWO8mFVzPdFFBz+4GLy7xbtYPXcWDz95DWO8mFVzPallDj+4GLy7xbtYPdFFBz+4GLw7xbtYPdFFBz+4GLw7xbtYPXcWDz+4GLy7xbtYPdFFBz+4GLw7xbtYPXcWDz+4GLy7xbtYPXcWDz+4GLw7xbtYPdFFBz95DWM8mFVzPdFFBz95DWM8mFVzPallDj+4GLw7xbtYPdFFBz95DWM8mFVzPallDj+4GLw7xbtYPXcWDz95DWM8mFVzPdFFBz95DWM8EXqMPdFFBz95DWM8EXqMPZ5rDT95DWM8mFVzPdFFBz95DWM8EXqMPZ5rDT95DWM8mFVzPallDj8AAAAAbxKDPdFFBz+4GLw7+8aZPdFFBz95DWM8EXqMPdFFBz8AAAAAbxKDPaPoDT95DWM8EXqMPZ5rDT+4GLw7+8aZPc+6DD8AAAAAbxKDPdFFBz+4GLy7+8aZPdFFBz+4GLw7+8aZPdFFBz8AAAAAbxKDPaPoDT+4GLw7+8aZPc+6DD+4GLy7+8aZPc+6DD8AAAAAbxKDPdFFBz95DWO8EXqMPdFFBz+4GLy7+8aZPdFFBz8AAAAAbxKDPaPoDT+4GLy7+8aZPc+6DD95DWO8EXqMPZ5rDT8AAAAAbxKDPdFFBz95DWO8mFVzPdFFBz95DWO8EXqMPdFFBz8AAAAAbxKDPaPoDT95DWO8EXqMPZ5rDT95DWO8mFVzPallDj8AAAAAbxKDPdFFBz+4GLy7xbtYPdFFBz95DWO8mFVzPdFFBz8AAAAAbxKDPaPoDT95DWO8mFVzPallDj+4GLy7xbtYPXcWDz8AAAAAbxKDPdFFBz+4GLw7xbtYPdFFBz+4GLy7xbtYPdFFBz8AAAAAbxKDPaPoDT+4GLy7xbtYPXcWDz+4GLw7xbtYPXcWDz8AAAAAbxKDPdFFBz95DWM8mFVzPdFFBz+4GLw7xbtYPdFFBz8AAAAAbxKDPaPoDT+4GLw7xbtYPXcWDz95DWM8mFVzPallDj8AAAAAbxKDPdFFBz95DWM8EXqMPdFFBz95DWM8mFVzPdFFBz8AAAAAbxKDPaPoDT95DWM8mFVzPallDj95DWM8EXqMPZ5rDT8E7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIDVAA6/QAFVvwAAAADVAA6/QAFVvwAAAADVAA6/QAFVvwAAAADVAA6/QAFVvwAAAADVAA6/QAFVvwAAAADVAA6/QAFVvwAAAADwTRm/AAAAAHcFTT/wTRm/AAAAAHcFTT/wTRm/AAAAAHcFTT/wTRm/AAAAAHcFTT/wTRm/AAAAAHcFTT/wTRm/AAAAAHcFTT/VAA6/QAFVPwAAAADVAA6/QAFVPwAAAADVAA6/QAFVPwAAAADVAA6/QAFVPwAAAADVAA6/QAFVPwAAAADVAA6/QAFVPwAAAADwTRm/AAAAAHcFTb/wTRm/AAAAAHcFTb/wTRm/AAAAAHcFTb/wTRm/AAAAgHcFTb/wTRm/AAAAgHcFTb/wTRm/AAAAgHcFTb8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL/VAA4/QAFVvwAAAADVAA4/QAFVvwAAAADVAA4/QAFVvwAAAADVAA4/QAFVvwAAAADVAA4/QAFVvwAAAADVAA4/QAFVvwAAAADwTRk/AAAAAHcFTT/wTRk/AAAAAHcFTT/wTRk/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AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIBzDCC/fspGv8yDoL1zDCC/fspGv8yDoL1zDCC/fspGv8yDoL1zDCC/fspGv8yDoL1zDCC/fspGv8yDoL1zDCC/fspGv8yDoL1r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9zDCC/fspGP8yDoD1zDCC/fspGP8yDoD1zDCC/fspGP8yDoD1zDCC/fspGP8yDoD1zDCC/fspGP8yDoD1zDCC/fspGP8yDoD1r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAt7R+v+Opzb0AAACAt7R+v+Opzb0AAACAt7R+v+Opzb0AAACAt7R+v+Opzb0AAACAt7R+v+Opzb0AAACAt7R+v+Opzb0AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAt7R+P+OpzT0AAAAAt7R+P+OpzT0AAAAAt7R+P+OpzT0AAAAAt7R+P+OpzT0AAAAAt7R+P+OpzT0AAAAAt7R+P+OpzT0AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL9zDCA/fspGv8yDoL1zDCA/fspGv8yDoL1zDCA/fspGv8yDoL1zDCA/fspGv8yDoL1zDCA/fspGv8yDoL1zDCA/fspGv8yDoL1r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9zDCA/fspGP8yDoD1zDCA/fspGP8yDoD1zDCA/fspGP8yDoD1zDCA/fspGP8yDoD1zDCA/fspGP8yDoD1zDCA/fspGP8yDoD1r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAXLfG+P7hgP0YXsr0XLfG+P7hgP0YXsr0XLfG+P7hgP0YXsr0XLfG+P7hgP0YXsr0XLfG+P7hgP0YXsr0XLfG+P7hgP0YXsr18awO/AAAAAEyxW798awO/AAAAAEyxW798awO/AAAAAEyxW798awO/AAAAgEyxW798awO/AAAAgEyxW798awO/AAAAgEyxW78XLfG+P7hgv0YXsj0XLfG+P7hgv0YXsj0XLfG+P7hgv0YXsj0XLfG+P7hgv0YXsj0XLfG+P7hgv0YXsj0XLfG+P7hgv0YXsj18awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz8AAAAAyMB+P3Tkyb0AAAAAyMB+P3Tkyb0AAAAAyMB+P3Tkyb0AAAAAyMB+P3Tkyb0AAAAAyMB+P3Tkyb0AAAAAyMB+P3Tkyb0AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAAAAyMB+v3TkyT0AAAAAyMB+v3TkyT0AAAAAyMB+v3TkyT0AAAAAyMB+v3TkyT0AAAAAyMB+v3TkyT0AAAAAyMB+v3TkyT0AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8XLfE+P7hgP0YXsr0XLfE+P7hgP0YXsr0XLfE+P7hgP0YXsr0XLfE+P7hgP0YXsr0XLfE+P7hgP0YXsr0XLfE+P7hgP0YXsr18awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW78XLfE+P7hgv0YXsj0XLfE+P7hgv0YXsj0XLfE+P7hgv0YXsj0XLfE+P7hgv0YXsj0XLfE+P7hgv0YXsj0XLfE+P7hgv0YXsj18awM/AAAAAEyxWz98awM/AAAAAEyxWz98awM/AAAAAEyxWz98awM/AAAAgEyxWz98awM/AAAAgEyxWz98awM/AAAAgEyxWz8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAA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AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIDx8PC+4uFhvwAAAADx8PC+4uFhvwAAAADx8PC+4uFhvwAAAADx8PC+4uFhvwAAAADx8PC+4uFhvwAAAADx8PC+4uFhvwAAAAB8awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz98awO/AAAAAEyxWz8o4vS+S1dNPysTtz4o4vS+S1dNPysTtz4o4vS+S1dNPysTtz4o4vS+S1dNPysTtz4o4vS+S1dNPysTtz4o4vS+S1dNPysTtz5CHfG+wwZhP5HbmL1CHfG+wwZhP5HbmL1CHfG+wwZhP5HbmL1CHfG+wwZhP5HbmL1CHfG+wwZhP5HbmL1CHfG+wwZhP5HbmL18awO/AAAAAEyxW798awO/AAAAAEyxW798awO/AAAAAEyxW798awO/AAAAgEyxW798awO/AAAAgEyxW798awO/AAAAgEyxW78AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAytFpPx930D4AAAAAytFpPx930D4AAAAAytFpPx930D4AAAAAytFpPx930D4AAAAAytFpPx930D4AAAAAytFpPx930D4AAAAABBV/Py5Grb0AAAAABBV/Py5Grb0AAAAABBV/Py5Grb0AAAAABBV/Py5Grb0AAAAABBV/Py5Grb0AAAAABBV/Py5Grb0AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL/x8PA+4uFhvwAAAADx8PA+4uFhvwAAAADx8PA+4uFhvwAAAADx8PA+4uFhvwAAAADx8PA+4uFhvwAAAADx8PA+4uFhvwAAAAB8awM/AAAAAEyxWz98awM/AAAAAEyxWz98awM/AAAAAEyxWz98awM/AAAAgEyxWz98awM/AAAAgEyxWz98awM/AAAAgEyxWz8o4vQ+S1dNPysTtz4o4vQ+S1dNPysTtz4o4vQ+S1dNPysTtz4o4vQ+S1dNPysTtz4o4vQ+S1dNPysTtz4o4vQ+S1dNPysTtz5CHfE+wwZhP5HbmL1CHfE+wwZhP5HbmL1CHfE+wwZhP5HbmL1CHfE+wwZhP5HbmL1CHfE+wwZhP5HbmL1CHfE+wwZhP5HbmL18awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW798awM/AAAAAEyxW78AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAICJ6x8/a+ZHPySLnjuJ6x8/a+ZHPySLnjuJ6x8/a+ZHPySLnjuJ6x8/a+ZHPySLnjuJ6x8/a+ZHPySLnjuJ6x8/a+ZHPySLnjsAAAAAX/9/P0yRjzsAAAAAX/9/P0yRjzsAAAAAX/9/P0yRjzsAAAAAX/9/P0yRjzsAAAAAX/9/P0yRjzsAAAAAX/9/P0yRjzuJ6x+/a+ZHPySLnjuJ6x+/a+ZHPySLnjuJ6x+/a+ZHPySLnjuJ6x+/a+ZHPySLnjuJ6x+/a+ZHPySLnjuJ6x+/a+ZHPySLnjsE/3+/Ffr0JWB1szsE/3+/Ffr0JWB1szsE/3+/Ffr0JWB1szsE/3+/AAAAAGB1szsE/3+/AAAAAGB1szsE/3+/AAAAAGB1szuJ6x+/a+ZHvySLnjuJ6x+/a+ZHvySLnjuJ6x+/a+ZHvySLnjuJ6x+/a+ZHvySLnjuJ6x+/a+ZHvySLnjuJ6x+/a+ZHvySLnjsAAAAAX/9/v0yRjzsAAAAAX/9/v0yRjzsAAAAAX/9/v0yRjzsAAAAAX/9/v0yRjzsAAAAAX/9/v0yRjzsAAAAAX/9/v0yRjzuJ6x8/a+ZHvySLnjuJ6x8/a+ZHvySLnjuJ6x8/a+ZHvySLnjuJ6x8/a+ZHvySLnjuJ6x8/a+ZHvySLnjuJ6x8/a+ZHvySLnjsE/38/Ffr0pWB1szsE/38/Ffr0pWB1szsE/38/Ffr0pWB1szsE/38/IoFIpmB1szsE/38/IoFIpmB1szsE/38/IoFIpmB1szsAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAAAIA/SnBIpgAAAAAAAIA/SnBIpgAAAAAAAIA/SnBIpgAAAAAAAIA/SnBIpgAAAAAAAIA/SnBIpgAAAAAAAIA/SnBIpgAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD/yjP++BNVdvwAAAADyjP++BNVdvwAAAADyjP++BNVdvwAAAADyjP++BNVdvwAAAADyjP++BNVdvwAAAADyjP++BNVdvwAAAACN6wq/AAAAAEMHVz+N6wq/AAAAAEMHVz+N6wq/AAAAAEMHVz+N6wq/AAAAAEMHVz+N6wq/AAAAAEMHVz+N6wq/AAAAAEMHVz+F6Ae/PCHqPjWmNj+F6Ae/PCHqPjWmNj+F6Ae/PCHqPjWmNj+F6Ae/PCHqPjWmNj+F6Ae/PCHqPjWmNj+F6Ae/PCHqPjWmNj/yjP++BNVdPwAAAADyjP++BNVdPwAAAADyjP++BNVdPwAAAADyjP++BNVdPwAAAADyjP++BNVdPwAAAADyjP++BNVdPwAAAACN6wq/AAAAAEMHV7+N6wq/AAAAAEMHV7+N6wq/AAAAAEMHV7+N6wq/AAAAgEMHV7+N6wq/AAAAgEMHV7+N6wq/AAAAgEMHV78AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAuCMKP9qHVz8AAAAAuCMKP9qHVz8AAAAAuCMKP9qHVz8AAAAAuCMKP9qHVz8AAAAAuCMKP9qHVz8AAAAAuCMKP9qHVz8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL/yjP8+BNVdvwAAAADyjP8+BNVdvwAAAADyjP8+BNVdvwAAAADyjP8+BNVdvwAAAADyjP8+BNVdvwAAAADyjP8+BNVdvwAAAACN6wo/AAAAAEMHVz+N6wo/AAAAAEMHVz+N6wo/AAAAAEMHVz+N6wo/AAAAgEMHVz+N6wo/AAAAgEMHVz+N6wo/AAAAgEMHVz+F6Ac/PCHqPjWmNj+F6Ac/PCHqPjWmNj+F6Ac/PCHqPjWmNj+F6Ac/PCHqPjWmNj+F6Ac/PCHqPjWmNj+F6Ac/PCHqPjWmNj/yjP8+BNVdPwAAAADyjP8+BNVdPwAAAADyjP8+BNVdPwAAAADyjP8+BNVdPwAAAADyjP8+BNVdPwAAAADyjP8+BNVdPwAAAACN6wo/AAAAAEMHV7+N6wo/AAAAAEMHV7+N6wo/AAAAAEMHV7+N6wo/AAAAAEMHV7+N6wo/AAAAAEMHV7+N6wo/AAAAAEMHV78AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIBRsNY+SmhoPwAAAABRsNY+SmhoPwAAAABRsNY+SmhoPwAAAABRsNY+SmhoPwAAAIBRsNY+SmhoPwAAAIBRsNY+SmhoPwAAAIBRsNa+SmhoPwAAAABRsNa+SmhoPwAAAABRsNa+SmhoPwAAAABRsNa+SmhoPwAAAABRsNa+SmhoPwAAAABRsNa+SmhoPwAAAAAAAIC/t+2FJQAAAAAAAIC/t+2FJQAAAAAAAIC/t+2FJQAAAAAAAIC/t+2FJQAAAAAAAIC/t+2FJQAAAAAAAIC/t+2FJQAAAABRsNa+SmhovwAAAABRsNa+SmhovwAAAABRsNa+SmhovwAAAABRsNa+SmhovwAAAABRsNa+SmhovwAAAABRsNa+SmhovwAAAABRsNY+SmhovwAAAABRsNY+SmhovwAAAABRsNY+SmhovwAAAABRsNY+SmhovwAAAABRsNY+SmhovwAAAABRsNY+SmhovwAAAAAAAIA/t+2FpQAAAAAAAIA/t+2FpQAAAAAAAIA/t+2FpQAAAAAAAIA/t+2FpQAAAAAAAIA/t+2FpQAAAAAAAIA/t+2FpQAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8bLPW+xL1gvwAAAAAbLPW+xL1gvwAAAAAbLPW+xL1gvwAAAAAbLPW+xL1gvwAAAAAbLPW+xL1gvwAAAAAbLPW+xL1gvwAAAACOmQW/AAAAAK1fWj+OmQW/AAAAAK1fWj+OmQW/AAAAAK1fWj+OmQW/AAAAAK1fWj+OmQW/AAAAAK1fWj+OmQW/AAAAAK1fWj97kwS/8a6LPrWPTz97kwS/8a6LPrWPTz97kwS/8a6LPrWPTz97kwS/8a6LPrWPTz97kwS/8a6LPrWPTz97kwS/8a6LPrWPTz8bLPW+xL1gPwAAAAAbLPW+xL1gPwAAAAAbLPW+xL1gPwAAAAAbLPW+xL1gPwAAAAAbLPW+xL1gPwAAAAAbLPW+xL1gPwAAAABsdgW/VerMPWbzWL9sdgW/VerMPWbzWL9sdgW/VerMPWbzWL9sdgW/VerMPWbzWL9sdgW/VerMPWbzWL9sdgW/VerMPWbzWL8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAABkmjPuWhcj8AAAAABkmjPuWhcj8AAAAABkmjPuWhcj8AAAAABkmjPuWhcj8AAAAABkmjPuWhcj8AAAAABkmjPuWhcj8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAZSHwPfQ7fr8AAAAAZSHwPfQ7fr8AAAAAZSHwPfQ7fr8AAAAAZSHwPfQ7fr8AAAAAZSHwPfQ7fr8AAAAAZSHwPfQ7fr8bLPU+xL1gvwAAAAAbLPU+xL1gvwAAAAAbLPU+xL1gvwAAAAAbLPU+xL1gvwAAAAAbLPU+xL1gvwAAAAAbLPU+xL1gvwAAAACOmQU/AAAAAK1fWj+OmQU/AAAAAK1fWj+OmQU/AAAAAK1fWj+OmQU/AAAAgK1fWj+OmQU/AAAAgK1fWj+OmQU/AAAAgK1fWj97kwQ/8a6LPrWPTz97kwQ/8a6LPrWPTz97kwQ/8a6LPrWPTz97kwQ/8a6LPrWPTz97kwQ/8a6LPrWPTz97kwQ/8a6LPrWPTz8bLPU+xL1gPwAAAAAbLPU+xL1gPwAAAAAbLPU+xL1gPwAAAAAbLPU+xL1gPwAAAAAbLPU+xL1gPwAAAAAbLPU+xL1gPwAAAABsdgU/VerMPWbzWL9sdgU/VerMPWbzWL9sdgU/VerMPWbzWL9sdgU/VerMPWbzWL9sdgU/VerMPWbzWL9sdgU/VerMPWbzWL8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAAAIC/sMJZJQAAAAAAAIC/sMJZJQAAAAAAAIC/sMJZJQAAAAAAAIC/sMJZJQAAAAAAAIC/sMJZJQAAAAAAAIC/sMJZJQAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAAAIA/BFIjpgAAAAAAAIA/BFIjpgAAAAAAAIA/BFIjpgAAAAAAAIA/BFIjpgAAAAAAAIA/BFIjpgAAAAAAAIA/BFIjpgAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL9mBhMnSGvEPpxpbD9mBhMnSGvEPpxpbD9mBhMnSGvEPpxpbD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAASGvEPpxpbD8AAAAASGvEPpxpbD8AAAAASGvEPpxpbD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL9mBhOnSGvEPpxpbD9mBhOnSGvEPpxpbD9mBhOnSGvEPpxpbD8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL/CvGIlSGvEPpxpbD/CvGIlSGvEPpxpbD/CvGIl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WQIAAFoCAABbAgAAXAIAAF0CAABeAgAAXwIAAGACAABhAgAAYgIAAGMCAABkAgAAZQIAAGYCAABnAgAAaAIAAGkCAABqAgAAawIAAGwCAABtAgAAbgIAAG8CAABwAgAAcQIAAHICAABzAgAAdAIAAHUCAAB2AgAAdwIAAHgCAAB5AgAAegIAAHsCAAB8AgAAfQIAAH4CAAB/AgAAgAIAAIECAACCAgAAgwIAAIQCAACFAgAAhgIAAIcCAACIAgAAiQIAAIoCAACLAgAAjAIAAI0CAACOAgAAjwIAAJACAACRAgAAkgIAAJMCAACUAgAAlQIAAJYCAACXAgAAmAIAAJkCAACaAgAAmwIAAJwCAACdAgAAngIAAJ8CAACgAgAAoQIAAKICAACjAgAApAIAAKUCAACmAgAApwIAAKgCAACpAgAAqgIAAKsCAACsAgAArQIAAK4CAACvAgAAsAIAALECAACyAgAAswIAALQCAAC1AgAAtgIAALcCAAC4AgAAuQIAALoCAAC7AgAAvAIAAL0CAAC+AgAAvwIAAMACAADBAgAAwgIAAMMCAADEAgAAxQIAAMYCAADHAgAAyAIAAMkCAADKAgAAywIAAMwCAADNAgAAzgIAAM8CAADQAgAA0QIAANICAADTAgAA1AIAANUCAADWAgAA1wIAANgCAADZAgAA2gIAANsCAADcAgAA3QIAAN4CAADfAgAA4AIAAOECAADiAgAA4wIAAOQCAADlAgAA5gIAAOcCAADoAgAA6QIAAOoCAADrAgAA7AIAAO0CAADuAgAA7wIAAPACAADxAgAA8gIAAPMCAAD0AgAA9QIAAPYCAAD3AgAA+AIAAPkCAAD6AgAA+wIAAPwCAAD9AgAA/gIAAP8CAAAAAwAAAQMAAAIDAAADAwAABAMAAAUDAAAGAwAABwMAAAgDAAAJAwAACgMAAAsDAAAMAwAADQMAAA4DAAAPAwAAEAMAABEDAAASAwAAEwMAABQDAAAVAwAAFgMAABcDAAAYAwAAGQMAABoDAAAbAwAAHAMAAB0DAAAeAwAAHwMAACADAAAhAwAAIgMAACMDAAAkAwAAJQMAACYDAAAnAwAAKAMAACkDAAAqAwAAKwMAACwDAAAtAwAALgMAAC8DAAAwAwAAMQMAADIDAAAzAwAANAMAADUDAAA2AwAANwMAADgDAAA5AwAAOgMAADsDAAA8AwAAPQMAAD4DAAA/AwAAQAMAAEEDAABCAwAAQwMAAEQDAABFAwAARgMAAEcDAABIAwAASQMAAEoDAABLAwAATAMAAE0DAABOAwAATwMAAFADAABRAwAAUgMAAFMDAABUAwAAVQMAAFYDAABXAwAAWAMAAFkDAABaAwAAWwMAAFwDAABdAwAAXgMAAF8DAABgAwAAYQMAAGIDAABjAwAAZAMAAGUDAABmAwAAZwMAAGgDAABpAwAAagMAAGsDAABsAwAAbQMAAG4DAABvAwAAcAMAAHEDAAByAwAAcwMAAHQDAAB1AwAAdgMAAHcDAAB4AwAAeQMAAHoDAAB7AwAAfAMAAH0DAAB+AwAAfwMAAIADAACBAwAAggMAAIMDAACEAwAAhQMAAIYDAACHAwAAiAMAAIkDAACKAwAAiwMAAIwDAACNAwAAjgMAAI8DAACQAwAAkQMAAJIDAACTAwAAlAMAAJUDAACWAwAAlwMAAJgDAACZAwAAmgMAAJsDAACcAwAAnQMAAJ4DAACfAwAAoAMAAKEDAACiAwAAowMAAKQDAAClAwAApgMAAKcDAACoAwAAqQMAAKoDAACrAwAArAMAAK0DAACuAwAArwMAALADAACxAwAAsgMAALMDAAC0AwAAtQMAALYDAAC3AwAAuAMAALkDAAC6AwAAuwMAALwDAAC9AwAAvgMAAL8DAADAAwAAwQMAAMIDAADDAwAAxAMAAMUDAADGAwAAxwMAAMgDAADJAwAAygMAAMsDAADMAwAAzQMAAM4DAADPAwAA0AMAANEDAADSAwAA0wMAANQDAADVAwAA1gMAANcDAADYAwAA2QMAANoDAADbAwAA3AMAAN0DAADeAwAA3wMAAOADAADhAwAA4gMAAOMDAADkAwAA5QMAAOYDAADnAwAA6AMAAOkDAADqAwAA6wMAAOwDAADtAwAA7gMAAO8DAADwAwAA8QMAAPIDAADzAwAA9AMAAPUDAAD2AwAA9wMAAPgDAAD5AwAA+gMAAPsDAAD8AwAA/QMAAP4DAAD/AwAAAAQAAAEEAAACBAAAAwQAAAQEAAAFBAAABgQAAAcEAAAIBAAACQQAAAoEAAALBAAADAQAAA0EAAAOBAAADwQAABAEAAARBAAAEgQAABMEAAAUBAAAFQQAABYEAAAXBAAAGAQAABkEAAAaBAAAGwQAABwEAAAdBAAAHgQAAB8EAAAgBAAAIQQAACIEAAAjBAAAJAQAACUEAAAmBAAAJwQAACgEAAApBAAAKgQAACsEAAAsBAAALQQAAC4EAAAvBAAAMAQAADEEAAAyBAAAMwQAADQEAAA1BAAANgQAADcEAAA4BAAAOQQAADoEAAA7BAAAPAQAAD0EAAA+BAAAPwQAAEAEAABBBAAAQgQAAEMEAABEBAAARQQAAEYEAABHBAAASAQAAEkEAABKBAAASwQAAEwEAABNBAAATgQAAE8EAABQBAAAUQQAAFIEAABTBAAAVAQAAFUEAABWBAAAVwQAAFgEAABZBAAAWgQAAFsEAABcBAAAXQQAAF4EAABfBAAAYAQAAGEEAABiBAAAYwQAAGQEAABlBAAAZgQAAGcEAABoBAAAaQQAAGoEAABrBAAAbAQAAG0EAABuBAAAbwQAAHAEAABxBAAAcgQAAHMEAAB0BAAAdQQAAHYEAAB3BAAAeAQAAHkEAAB6BAAAewQAAHwEAAB9BAAAfgQAAH8EAACABAAAgQQAAIIEAACDBAAAhAQAAIUEAACGBAAAhwQAAIgEAACJBAAAigQAAIsEAACMBAAAjQQAAI4EAACPBAAAkAQAAJEEAACSBAAAkwQAAJQEAACVBAAAlgQAAJcEAACYBAAAmQQAAJoEAACbBAAAnAQAAJ0EAACeBAAAnwQAAKAEAAChBAAAogQAAKMEAACkBAAApQQAAKYEAACnBAAAqAQAAKkEAACqBAAAqwQAAKwEAACtBAAArgQAAK8EAACwBAAAsQQAALIEAACzBAAAtAQAALUEAAC2BAAAtwQAALgEAAC5BAAAugQAALsEAAC8BAAAvQQAAL4EAAC/BAAAwAQAAMEEAADCBAAAwwQAAMQEAADFBAAAxgQAAMcEAADIBAAAyQQAAMoEAADLBAAAzAQAAM0EAADOBAAAzwQAANAEAADRBAAA0gQAANMEAADUBAAA1QQAANYEAADXBAAA2AQAANkEAADaBAAA2wQAANwEAADdBAAA3gQAAN8EAADgBAAA4QQAAOIEAADjBAAA5AQAAOUEAADmBAAA5wQAAOgEAADpBAAA6gQAAOsEAADsBAAA7QQAAO4EAADvBAAA8AQAAPEEAADyBAAA8wQAAPQEAAD1BAAA9gQAAPcEAAD4BAAA+QQAAPoEAAD7BAAA/AQAAP0EAAD+BAAA/wQAAAAFAAABBQAAAgUAAAMFAAAEBQAABQUAAAYFAAAHBQAACAUAAAkFAAAKBQAACwUAAAwFAAANBQAADgUAAA8FAAAQBQAAEQUAABIFAAATBQAAFAUAABUFAAAWBQAAFwUAABgFAAAZBQAAGgUAABsFAAAcBQAAHQUAAB4FAAAfBQAAIAUAACEFAAAiBQAAIwUAACQFAAAlBQAAJgUAACcFAAAoBQAAKQUAACoFAAArBQAALAUAAC0FAAAuBQAALwUAADAFAAAxBQAAMgUAADMFAAA0BQAANQUAADYFAAA3BQAAOAUAADkFAAA6BQAAOwUAADwFAAA9BQAAPgUAAD8FAABABQAAQQUAAEIFAABDBQAARAUAAEUFAABGBQAARwUAAEgFAABJBQAASgUAAEsFAABMBQAATQUAAE4FAABPBQAAUAUAAFEFAABSBQAAUwUAAFQFAABVBQAAVgUAAFcFAABYBQAAWQUAAFoFAABbBQAAXAUAAF0FAABeBQAAXwUAAGAFAABhBQAAYgUAAGMFAABkBQAAZQUAAGYFAABnBQAAaAUAAGkFAABqBQAAawUAAGwFAABtBQAAbgUAAG8FAABwBQAAcQUAAHIFAABzBQAAdAUAAHUFAAB2BQAAdwUAAHgFAAB5BQAAegUAAHsFAAB8BQAAfQUAAH4FAAB/BQAAgAUAAIEFAACCBQAAgwUAAIQFAACFBQAAhgUAAIcFAACIBQAAiQUAAIoFAACLBQAAjAUAAI0FAACOBQAAjwUAAJAFAACRBQAAkgUAAJMFAACUBQAAlQUAAJYFAACXBQAAmAUAAJkFAACaBQAAmwUAAJwFAACdBQAAngUAAJ8FAACgBQAAoQUAAKIFAACjBQAApAUAAKUFAACmBQAApwUAAKgFAACpBQAAqgUAAKsFAACsBQAArQUAAK4FAACvBQAAsAUAALEFAACyBQAAswUAALQFAAC1BQAAtgUAALcFAAC4BQAAuQUAALoFAAC7BQAAvAUAAL0FAAC+BQAAvwUAAMAFAADBBQAAwgUAAMMFAADEBQAAxQUAAMYFAADHBQAAyAUAAMkFAADKBQAAywUAAMwFAADNBQAAzgUAAM8FAADQBQAA0QUAANIFAADTBQAA1AUAANUFAADWBQAA1wUAANgFAADZBQAA2gUAANsFAADcBQAA3QUAAN4FAADfBQAA4AUAAOEFAADiBQAA4wUAAOQFAADlBQAA5gUAAOcFAADoBQAA6QUAAOoFAADrBQAA7AUAAO0FAADuBQAA7wUAAPAFAADxBQAA8gUAAPMFAAD0BQAA9QUAAPYFAAD3BQAA+AUAAPkFAAD6BQAA+wUAAPwFAAD9BQAA/gUAAP8FAAAABgAAAQYAAAIGAAADBgAABAYAAAUGAAAGBgAABwYAAAgGAAAJBgAACgYAAAsGAAAMBgAADQYAAA4GAAAPBgAAEAYAABEGAAASBgAAEwYAABQGAAAVBgAAFgYAABcGAAAYBgAAGQYAABoGAAAbBgAAHAYAAB0GAAAeBgAAHwYAACAGAAAhBgAAIgYAACMGAAAkBgAAJQYAACYGAAAnBgAAKAYAACkGAAAqBgAAKwYAACwGAAAtBgAALgYAAC8GAAAwBgAAMQYAADIGAAAzBgAANAYAADUGAAA2BgAANwYAADgGAAA5BgAAOgYAADsGAAA8BgAAPQYAAD4GAAA/BgAAQAYAAEEGAABCBgAAQwYAAEQGAABFBgAARgYAAEcGAABIBgAASQYAAEoGAABLBgAATAYAAE0GAABOBgAATwYAAFAGAABRBgAAUgYAAFMGAABUBgAAVQYAAFYGAABXBgAAWAYAAFkGAABaBgAAWwYAAFwGAABdBgAAXgYAAF8GAABgBgAAYQYAAGIGAABjBgAAZAYAAGUGAABmBgAAZwYAAGgGAABpBgAAagYAAGsGAABsBgAAbQYAAG4GAABvBgAAcAYAAHEGAAByBgAAcwYAAHQGAAB1BgAAdgYAAHcGAAB4BgAAeQYAAHoGAAB7BgAAfAYAAH0GAAB+BgAAfwYAAIAGAACBBgAAggYAAIMGAACEBgAAhQYAAIYGAACHBgAAiAYAAIkGAACKBgAAiwYAAIwGAACNBgAAjgYAAI8GAACQBgAAkQYAAJIGAACTBgAAlAYAAJUGAACWBgAAlwYAAJgGAACZBgAAmgYAAJsGAACcBgAAnQYAAJ4GAACfBgAAoAYAAKEGAACiBgAAowYAAKQGAAClBgAApgYAAKcGAACoBgAAqQYAAKoGAACrBgAArAYAAK0GAACuBgAArwYAALAGAACxBgAAsgYAALMGAAC0BgAAtQYAALYGAAC3BgAAuAYAALkGAAC6BgAAuwYAALwGAAC9BgAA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QFAvPUfwcL3JL5Y8UwRpO0fEN76MJb+8QFAvPUfwcL2MJb+8+zChPUfwcL2MJb+87a9JPdGQlb6MJb+8QFAvPUfwcL2MJb+87a9JPdGQlb6MJb+8es8BvdGQlb6MJb+8X8TGOyvNOL6MJb+8es8BvdGQlb6MJb+8QFAvPUfwcL2MJb887a9JPdGQlb6MJb88+zChPUfwcL2MJb88QFAvPUfwcL2MJb88es8BvdGQlb6MJb887a9JPdGQlb6MJb88QFAvPUfwcL2MJb88QFAvPUfwcL2MJb88es8BvdGQlb6MJb88X8TGOyvNOL418ay8HHsnPTW0tD4OdNq8hyUyPSwssz4OdNq8aRokPX70QD418ay81uoYPWzkPT418ay8HHsnPTW0tD4OdNq8aRokPX70QD418ay8+TKgPTW0tD4OdNq8a82aPSwssz4OdNq8hyUyPSwssz418ay8HHsnPTW0tD418ay8+TKgPTW0tD4OdNq8hyUyPSwssz418ay8CtejPWzkPT4OdNq8MlCePX70QD4OdNq8a82aPSwssz418ay8+TKgPTW0tD418ay8CtejPWzkPT4OdNq8a82aPSwssz418ay81uoYPWzkPT4OdNq8aRokPX70QD4OdNq8MlCePX70QD418ay8CtejPWzkPT418ay81uoYPWzkPT4OdNq8MlCePX70QD418aw8HHsnPTW0tD418ay8HHsnPTW0tD418ay81uoYPWzkPT418aw81uoYPWzkPT418aw8HHsnPTW0tD418ay81uoYPWzkPT418aw8+TKgPTW0tD418ay8+TKgPTW0tD418ay8HHsnPTW0tD418aw8HHsnPTW0tD418aw8+TKgPTW0tD418ay8HHsnPTW0tD418aw8CtejPWzkPT418ay8CtejPWzkPT418ay8+TKgPTW0tD418aw8+TKgPTW0tD418aw8CtejPWzkPT418ay8+TKgPTW0tD418aw81uoYPWzkPT418ay81uoYPWzkPT418ay8CtejPWzkPT418aw8CtejPWzkPT418aw81uoYPWzkPT418ay8CtejPWzkPT4OdNo8hyUyPSwssz418aw8HHsnPTW0tD418aw81uoYPWzkPT4OdNo8aRokPX70QD4OdNo8hyUyPSwssz418aw81uoYPWzkPT4OdNo8a82aPSwssz418aw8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ZkCBvSPvP7018ay8QVJ9vdq6Nr018ay8V/dhva5cLr20opG8DnRavdquM720opG8ZkCBvSPvP7018ay8V/dhva5cLr20opE8tKKRvZAERDu0opG8tKKRvZAERDu0opG8ZkCBvSPvP720opE8ZkCBvSPvP720opE8tKKRvZAERDu0opG8ZkCBvSPvP720opE8qTh7vZAExDu0opG8qTh7vZAExDu0opG8tKKRvZAERDu0opE8tKKRvZAERDu0opE8qTh7vZAExDu0opG8tKKRvZAERDu0opE8DnRavdquM720opG8DnRavdquM720opG8qTh7vZAExDu0opE8qTh7vZAExDu0opE8DnRavdquM720opG8qTh7vZAExDu0opE8ZkCBvSPvP720opG8ZkCBvSPvP720opG8DnRavdquM720opE8DnRavdquM720opE8ZkCBvSPvP720opG8DnRavdquM7018aw8D+GNvajD3Tq0opE8tKKRvZAERDu0opE8ZkCBvSPvP7018aw8QVJ9vdq6Nr018aw8D+GNvajD3Tq0opE8ZkCBvSPvP7018aw8mjOAvZHEdDu0opE8qTh7vZAExDu0opE8tKKRvZAERDs18aw8D+GNvajD3To18aw8mjOAvZHEdDu0opE8tKKRvZAERDs18aw8V/dhva5cLr20opE8DnRavdquM720opE8qTh7vZAExDs18aw8mjOAvZHEdDs18aw8V/dhva5cLr20opE8qTh7vZAExDs18aw8QVJ9vdq6Nr20opE8ZkCBvSPvP720opE8DnRavdquM7018aw8V/dhva5cLr018aw8QVJ9vdq6Nr20opE8DnRavdquM7018ay8QVJ9vdq6Nr018ay8D+GNvajD3To18ay8mjOAvZHEdDs18ay8QVJ9vdq6Nr018ay8mjOAvZHEdDs18ay8V/dhva5cLr018aw8mjOAvZHEdDs18aw8D+GNvajD3To18aw8QVJ9vdq6Nr018aw8V/dhva5cLr018aw8mjOAvZHEdDs18aw8QVJ9vdq6Nr0jAd+8WDk0PWwDEz5kqOy8cq85PWN7ET5kqOy8cq85PUda1LsjAd+8WDk0PbatArwjAd+8WDk0PWwDEz5kqOy8cq85PUda1LsjAd+8FkZcPWwDEz5kqOy8/M9WPWN7ET5kqOy8cq85PWN7ET4jAd+8WDk0PWwDEz4jAd+8FkZcPWwDEz5kqOy8cq85PWN7ET4jAd+8FkZcPbatArxkqOy8/M9WPUda1LtkqOy8/M9WPWN7ET4jAd+8FkZcPWwDEz4jAd+8FkZcPbatArxkqOy8/M9WPWN7ET4jAd+8WDk0PbatArxkqOy8cq85PUda1LtkqOy8/M9WPUda1LsjAd+8FkZcPbatArwjAd+8WDk0PbatArxkqOy8/M9WPUda1LsjAd88WDk0PWwDEz4jAd+8WDk0PWwDEz4jAd+8WDk0PbatArwjAd88WDk0PbatArwjAd88WDk0PWwDEz4jAd+8WDk0PbatArwjAd88FkZcPWwDEz4jAd+8FkZcPWwDEz4jAd+8WDk0PWwDEz4jAd88WDk0PWwDEz4jAd88FkZcPWwDEz4jAd+8WDk0PWwDEz4jAd88FkZcPbatArwjAd+8FkZcPbatArwjAd+8FkZcPWwDEz4jAd88FkZcPWwDEz4jAd88FkZcPbatArwjAd+8FkZcPWwDEz4jAd88WDk0PbatArwjAd+8WDk0PbatArwjAd+8FkZcPbatArwjAd88FkZcPbatArwjAd88WDk0PbatArwjAd+8FkZcPbatArxkqOw8cq85PWN7ET4jAd88WDk0PWwDEz4jAd88WDk0PbatArxkqOw8cq85PUda1LtkqOw8cq85PWN7ET4jAd88WDk0PbatArxkqOw8/M9WPWN7ET4jAd88FkZcPWwDEz4jAd88WDk0PWwDEz5kqOw8cq85PWN7ET5kqOw8/M9WPWN7ET4jAd88WDk0PWwDEz5kqOw8/M9WPUda1LsjAd88FkZcPbatArwjAd88FkZcPWwDEz5kqOw8/M9WPWN7ET5kqOw8/M9WPUda1LsjAd88FkZcPWwDEz5kqOw8cq85PUda1LsjAd88WDk0PbatArwjAd88FkZcPbatArxkqOw8/M9WPUda1LtkqOw8cq85PUda1LsjAd88FkZcPbatArxkqOy8cq85PUda1LtkqOy8cq85PWN7ET5kqOy8/M9WPWN7ET5kqOy8cq85PUda1LtkqOy8/M9WPWN7ET5kqOy8/M9WPUda1LtkqOw8/M9WPWN7ET5kqOw8cq85PWN7ET5kqOw8cq85PUda1LtkqOw8/M9WPUda1LtkqOw8/M9WPWN7ET5kqOw8cq85PUda1LtPZzK8El3bPcgIlD23P0i8UIzdPYaVkT23P0i8UIzdPQa7mDxPZzK8El3bPf/tjjxPZzK8El3bPcgIlD23P0i8UIzdPQa7mDxPZzK8TxvoPcgIlD23P0i8EezlPYaVkT23P0i8UIzdPYaVkT1PZzK8El3bPcgIlD1PZzK8TxvoPcgIlD23P0i8UIzdPYaVkT1PZzK8TxvoPf/tjjy3P0i8EezlPQa7mDy3P0i8EezlPYaVkT1PZzK8TxvoPcgIlD1PZzK8TxvoPf/tjjy3P0i8EezlPYaVkT1PZzK8El3bPf/tjjy3P0i8UIzdPQa7mDy3P0i8EezlPQa7mDxPZzK8TxvoPf/tjjxPZzK8El3bPf/tjjy3P0i8EezlPQa7mDxPZzI8El3bPcgIlD1PZzK8El3bPcgIlD1PZzK8El3bPf/tjjxPZzI8El3bPf/tjjxPZzI8El3bPcgIlD1PZzK8El3bPf/tjjxPZzI8TxvoPcgIlD1PZzK8TxvoPcgIlD1PZzK8El3bPcgIlD1PZzI8El3bPcgIlD1PZzI8TxvoPcgIlD1PZzK8El3bPcgIlD1PZzI8TxvoPf/tjjxPZzK8TxvoPf/tjjxPZzK8TxvoPcgIlD1PZzI8TxvoPcgIlD1PZzI8TxvoPf/tjjxPZzK8TxvoPcgIlD1PZzI8El3bPf/tjjxPZzK8El3bPf/tjjxPZzK8TxvoPf/tjjxPZzI8TxvoPf/tjjxPZzI8El3bPf/tjjxPZzK8TxvoPf/tjjy3P0g8UIzdPYaVkT1PZzI8El3bPcgIlD1PZzI8El3bPf/tjjy3P0g8UIzdPQa7mDy3P0g8UIzdPYaVkT1PZzI8El3bPf/tjjy3P0g8EezlPYaVkT1PZzI8TxvoPcgIlD1PZzI8El3bPcgIlD23P0g8UIzdPYaVkT23P0g8EezlPYaVkT1PZzI8El3bPcgIlD23P0g8EezlPQa7mDxPZzI8TxvoPf/tjjxPZzI8TxvoPcgIlD23P0g8EezlPYaVkT23P0g8EezlPQa7mDxPZzI8TxvoPcgIlD23P0g8UIzdPQa7mDxPZzI8El3bPf/tjjxPZzI8TxvoPf/tjjy3P0g8EezlPQa7mDy3P0g8UIzdPQa7mDxPZzI8TxvoPf/tjjy3P0i8UIzdPQa7mDy3P0i8UIzdPYaVkT23P0i8EezlPYaVkT23P0i8UIzdPQa7mDy3P0i8EezlPYaVkT23P0i8EezlPQa7mDy3P0g8EezlPYaVkT23P0g8UIzdPYaVkT23P0g8UIzdPQa7mDy3P0g8EezlPQa7mDy3P0g8EezlPYaVkT23P0g8UIzdPQa7mDx2mLq8ZKhsPSIbeb7NzMy8FNhoPYHhd77NzMy8PpNyPejeY752mLq8mJR3PUelYr52mLq8ZKhsPSIbeb7NzMy8PpNyPejeY752mLq81uqYvCIbeb7NzMy8z+aLvIHhd77NzMy8FNhoPYHhd752mLq8ZKhsPSIbeb52mLq81uqYvCIbeb7NzMy8FNhoPYHhd752mLq8PsMuvEelYr7NzMy8qwcjvOjeY77NzMy8z+aLvIHhd752mLq81uqYvCIbeb52mLq8PsMuvEelYr7NzMy8z+aLvIHhd752mLq8mJR3PUelYr7NzMy8PpNyPejeY77NzMy8qwcjvOjeY752mLq8PsMuvEelYr52mLq8mJR3PUelYr7NzMy8qwcjvOjeY752mLo8ZKhsPSIbeb52mLq8ZKhsPSIbeb52mLq8mJR3PUelYr52mLo8mJR3PUelYr52mLo8ZKhsPSIbeb52mLq8mJR3PUelYr52mLo81uqYvCIbeb52mLq81uqYvCIbeb52mLq8ZKhsPSIbeb52mLo8ZKhsPSIbeb52mLo81uqYvCIbeb52mLq8ZKhsPSIbeb52mLo8PsMuvEelYr52mLq8PsMuvEelYr52mLq81uqYvCIbeb52mLo81uqYvCIbeb52mLo8PsMuvEelYr52mLq81uqYvCIbeb52mLo8mJR3PUelYr52mLq8mJR3PUelYr52mLq8PsMuvEelYr52mLo8PsMuvEelYr52mLo8mJR3PUelYr52mLq8PsMuvEelYr7NzMw8FNhoPYHhd752mLo8ZKhsPSIbeb52mLo8mJR3PUelYr7NzMw8PpNyPejeY77NzMw8FNhoPYHhd752mLo8mJR3PUelYr7NzMw8z+aLvIHhd752mLo81uqYvCIbeb52mLo8ZKhsPSIbeb7NzMw8FNhoPYHhd77NzMw8z+aLvIHhd752mLo8ZKhsPSIbeb7NzMw8qwcjvOjeY752mLo8PsMuvEelYr52mLo81uqYvCIbeb7NzMw8z+aLvIHhd77NzMw8qwcjvOjeY752mLo81uqYvCIbeb7NzMw8PpNyPejeY752mLo8mJR3PUelYr52mLo8PsMuvEelYr7NzMw8qwcjvOjeY77NzMw8PpNyPejeY752mLo8PsMuvEelYr7NzMy8PpNyPejeY77NzMy8FNhoPYHhd77NzMy8z+aLvIHhd77NzMy8PpNyPejeY77NzMy8z+aLvIHhd77NzMy8qwcjvOjeY77NzMw8z+aLvIHhd77NzMw8FNhoPYHhd77NzMw8PpNyPejeY77NzMw8qwcjvOjeY77NzMw8z+aLvIHhd77NzMw8PpNyPejeY76i/g28ZKjsPdpjJT4K1yO8otfuPTkqJD4K1yO8otfuPXtSGD6i/g28ZKjsPdoYFz6i/g28ZKjsPdpjJT4K1yO8otfuPXtSGD6i/g28qTj7PdpjJT4K1yO8bAn5PTkqJD4K1yO8otfuPTkqJD6i/g28ZKjsPdpjJT6i/g28qTj7PdpjJT4K1yO8otfuPTkqJD6i/g28qTj7PdoYFz4K1yO8bAn5PXtSGD4K1yO8bAn5PTkqJD6i/g28qTj7PdpjJT6i/g28qTj7PdoYFz4K1yO8bAn5PTkqJD6i/g28ZKjsPdoYFz4K1yO8otfuPXtSGD4K1yO8bAn5PXtSGD6i/g28qTj7PdoYFz6i/g28ZKjsPdoYFz4K1yO8bAn5PXtSGD6i/g08ZKjsPdpjJT6i/g28ZKjsPdpjJT6i/g28ZKjsPdoYFz6i/g08ZKjsPdoYFz6i/g08ZKjsPdpjJT6i/g28ZKjsPdoYFz6i/g08qTj7PdpjJT6i/g28qTj7PdpjJT6i/g28ZKjsPdpjJT6i/g08ZKjsPdpjJT6i/g08qTj7PdpjJT6i/g28ZKjsPdpjJT6i/g08qTj7PdoYFz6i/g28qTj7PdoYFz6i/g28qTj7PdpjJT6i/g08qTj7PdpjJT6i/g08qTj7PdoYFz6i/g28qTj7PdpjJT6i/g08ZKjsPdoYFz6i/g28ZKjsPdoYFz6i/g28qTj7PdoYFz6i/g08qTj7PdoYFz6i/g08ZKjsPdoYFz6i/g28qTj7PdoYFz4K1yM8otfuPTkqJD6i/g08ZKjsPdpjJT6i/g08ZKjsPdoYFz4K1yM8otfuPXtSGD4K1yM8otfuPTkqJD6i/g08ZKjsPdoYFz4K1yM8bAn5PTkqJD6i/g08qTj7PdpjJT6i/g08ZKjsPdpjJT4K1yM8otfuPTkqJD4K1yM8bAn5PTkqJD6i/g08ZKjsPdpjJT4K1yM8bAn5PXtSGD6i/g08qTj7PdoYFz6i/g08qTj7PdpjJT4K1yM8bAn5PTkqJD4K1yM8bAn5PXtSGD6i/g08qTj7PdpjJT4K1yM8otfuPXtSGD6i/g08ZKjsPdoYFz6i/g08qTj7PdoYFz4K1yM8bAn5PXtSGD4K1yM8otfuPXtSGD6i/g08qTj7PdoYFz4K1yO8otfuPXtSGD4K1yO8otfuPTkqJD4K1yO8bAn5PTkqJD4K1yO8otfuPXtSGD4K1yO8bAn5PTkqJD4K1yO8bAn5PXtSGD4K1yM8bAn5PTkqJD4K1yM8otfuPTkqJD4K1yM8otfuPXtSGD4K1yM8bAn5PXtSGD4K1yM8bAn5PTkqJD4K1yM8otfuPXtSGD745tW8xUYVPdoYlz5kqOy88GAePSjSlT5kqOy88GAePZ8kjT745tW8xUYVPezdiz745tW8xUYVPdoYlz5kqOy88GAePZ8kjT745tW8FkbcPdoYlz5kqOy8AbnXPSjSlT5kqOy88GAePSjSlT745tW8xUYVPdoYlz745tW8FkbcPdoYlz5kqOy88GAePSjSlT745tW8FkbcPezdiz5kqOy8AbnXPZ8kjT5kqOy8AbnXPSjSlT745tW8FkbcPdoYlz745tW8FkbcPezdiz5kqOy8AbnXPSjSlT745tW8xUYVPezdiz5kqOy88GAePZ8kjT5kqOy8AbnXPZ8kjT745tW8FkbcPezdiz745tW8xUYVPezdiz5kqOy8AbnXPZ8kjT745tU8xUYVPdoYlz745tW8xUYVPdoYlz745tW8xUYVPezdiz745tU8xUYVPezdiz745tU8xUYVPdoYlz745tW8xUYVPezdiz745tU8FkbcPdoYlz745tW8FkbcPdoYlz745tW8xUYVPdoYlz745tU8xUYVPdoYlz745tU8FkbcPdoYlz745tW8xUYVPdoYlz745tU8FkbcPezdiz745tW8FkbcPezdiz745tW8FkbcPdoYlz745tU8FkbcPdoYlz745tU8FkbcPezdiz745tW8FkbcPdoYlz745tU8xUYVPezdiz745tW8xUYVPezdiz745tW8FkbcPezdiz745tU8FkbcPezdiz745tU8xUYVPezdiz745tW8FkbcPezdiz5kqOw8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7SGEvrL5Vz/7C/G+7SGEvrL5Vz/7C/G+7SGEvrL5Vz/hI96+b7xjP54wEj7hI96+b7xjP54wEj7hI96+b7xjP54wEj7hI96+b7xjP54wEj7hI96+b7xjP54wEj7hI96+b7xjP54wEj77C/G+7SGEPrL5V7/7C/G+7SGEPrL5V7/7C/G+7SGEPrL5V7/7C/G+7SGEPrL5V7/7C/G+7SGEPrL5V7/7C/G+7SGEPrL5V78AAACACsR8v9VBIr4AAACACsR8v9VBIr4AAACACsR8v9VBIr4AAACACsR8v9VBIr4AAACACsR8v9VBIr4AAACACsR8v9VBIr4AAAAA1MSVvnjNdD8AAAAA1MSVvnjNdD8AAAAA1MSVvnjNdD8AAAAA1MSVvnjNdD8AAAAA1MSVvnjNdD8AAAAA1MSVvnjNdD8AAAAACsR8P9VBIj4AAAAACsR8P9VBIj4AAAAACsR8P9VBIj4AAAAACsR8P9VBIj4AAAAACsR8P9VBIj4AAAAACsR8P9VBIj4AAAAA1MSVPnjNdL8AAAAA1MSVPnjNdL8AAAAA1MSVPnjNdL8AAAAA1MSVPnjNdL8AAAAA1MSVPnjNdL8AAAAA1MSVPnjNdL/hI94+b7xjv54wEr7hI94+b7xjv54wEr7hI94+b7xjv54wEr7hI94+b7xjv54wEr7hI94+b7xjv54wEr7hI94+b7xjv54wEr77C/E+7SGEvrL5Vz/7C/E+7SGEvrL5Vz/7C/E+7SGEvrL5Vz/7C/E+7SGEvrL5Vz/7C/E+7SGEvrL5Vz/7C/E+7SGEvrL5Vz/hI94+b7xjP54wEj7hI94+b7xjP54wEj7hI94+b7xjP54wEj7hI94+b7xjP54wEj7hI94+b7xjP54wEj7hI94+b7xjP54wEj77C/E+7SGEPrL5V7/7C/E+7SGEPrL5V7/7C/E+7SGEPrL5V7/7C/E+7SGEPrL5V7/7C/E+7SGEPrL5V7/7C/E+7SGEPrL5V78AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIBu5d2+uQVlPz3A3r1u5d2+uQVlPz3A3r1u5d2+uQVlPz3A3r1u5d2+uQVlPz3A3r1u5d2+uQVlPz3A3r1u5d2+uQVlPz3A3r3VtfK+AAAAAIpoYb/VtfK+AAAAAIpoYb/VtfK+AAAAAIpoYb/VtfK+AAAAgIpoYb/VtfK+AAAAgIpoYb/VtfK+AAAAgIpoYb8WQeC+wTRYv9a2nT4WQeC+wTRYv9a2nT4WQeC+wTRYv9a2nT4WQeC+wTRYv9a2nT4WQeC+wTRYv9a2nT4WQeC+wTRYv9a2nT7VtfK+AAAAAIpoYT/VtfK+AAAAAIpoYT/VtfK+AAAAAIpoYT/VtfK+AAAAAIpoYT/VtfK+AAAAAIpoYT/VtfK+AAAAAIpoYT8AAAAA9iB+P3or970AAAAA9iB+P3or970AAAAA9iB+P3or970AAAAA9iB+P3or970AAAAA9iB+P3or970AAAAA9iB+P3or970AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAAAAoIBwv/9vrz4AAAAAoIBwv/9vrz4AAAAAoIBwv/9vrz4AAAAAoIBwv/9vrz4AAAAAoIBwv/9vrz4AAAAAoIBwv/9vrz4AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD9u5d0+uQVlPz3A3r1u5d0+uQVlPz3A3r1u5d0+uQVlPz3A3r1u5d0+uQVlPz3A3r1u5d0+uQVlPz3A3r1u5d0+uQVlPz3A3r3VtfI+AAAAAIpoYb/VtfI+AAAAAIpoYb/VtfI+AAAAAIpoYb/VtfI+AAAAAIpoYb/VtfI+AAAAAIpoYb/VtfI+AAAAAIpoYb8WQeA+wTRYv9a2nT4WQeA+wTRYv9a2nT4WQeA+wTRYv9a2nT4WQeA+wTRYv9a2nT4WQeA+wTRYv9a2nT4WQeA+wTRYv9a2nT7VtfI+AAAAAIpoYT/VtfI+AAAAAIpoYT/VtfI+AAAAAIpoYT/VtfI+AAAAgIpoYT/VtfI+AAAAgIpoYT/VtfI+AAAAgIpoYT8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIC/AAAAgAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAAAIA/AAAAgAAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAE7B8/BedHPwAAAIAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAAAAAAAACAPwAAAIAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAAAIC/Fr5KJQAAAAAAAIC/Fr5KJQAAAAAAAIC/Fr5KJQAAAAAAAIC/Fr5KJQAAAAAAAIC/Fr5KJQAAAAAAAIC/Fr5KJQAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAAAIA/kQ4YpgAAAAAAAIA/kQ4YpgAAAAAAAIA/kQ4YpgAAAAAAAIA/kQ4YpgAAAAAAAIA/kQ4YpgAAAAAAAIA/kQ4YpgAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAACAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAgAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAACAAAAAAAAAgD8AAAAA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pAIAAKUCAACmAgAApwIAAKgCAACpAgAAqgIAAKsCAAC73H68UwRpvdk7n73fvJq8eGdmvVtnm73fvJq8UwTpurCYvr273H68AAAAALT8w7273H68UwRpvdk7n73fvJq8UwTpurCYvr273H68FkbcvbIfTL3fvJq8c3zavX3+RL3fvJq8eGdmvVtnm7273H68UwRpvdk7n7273H68FkbcvbIfTL3fvJq8eGdmvVtnm7273H681uoYvrA5o7zfvJq8sOEWvpKBm7zfvJq8c3zavX3+RL273H68FkbcvbIfTL273H681uoYvrA5o7zfvJq8c3zavX3+RL273H68miwMvkoURD3fvJq8nu8KvkqPNj3fvJq8sOEWvpKBm7y73H681uoYvrA5o7y73H68miwMvkoURD3fvJq8sOEWvpKBm7y73H68lffAvSjNgjzfvJq8M9rCvb6daTzfvJq8nu8KvkqPNj273H68miwMvkoURD273H68lffAvSjNgjzfvJq8nu8KvkqPNj273H68cq85vRhxZLzfvJq8vYs8vd1TgbzfvJq8M9rCvb6daTy73H68lffAvSjNgjy73H68cq85vRhxZLzfvJq8M9rCvb6daTy73H68AAAAAELm9LzfvJq8UwTpuoNyAL3fvJq8vYs8vd1Tgby73H68cq85vRhxZLy73H68AAAAAELm9LzfvJq8vYs8vd1Tgby73H68AAAAALT8w73fvJq8UwTpurCYvr3fvJq8UwTpuoNyAL273H68AAAAAELm9Ly73H68AAAAALT8w73fvJq8UwTpuoNyAL273H48UwRpvdk7n7273H68UwRpvdk7n7273H68AAAAALT8w7273H48AAAAALT8w7273H48UwRpvdk7n7273H68AAAAALT8w7273H48FkbcvbIfTL273H68FkbcvbIfTL273H68UwRpvdk7n7273H48UwRpvdk7n7273H48FkbcvbIfTL273H68UwRpvdk7n7273H481uoYvrA5o7y73H681uoYvrA5o7y73H68FkbcvbIfTL273H48FkbcvbIfTL273H481uoYvrA5o7y73H68FkbcvbIfTL273H48miwMvkoURD273H68miwMvkoURD273H681uoYvrA5o7y73H481uoYvrA5o7y73H48miwMvkoURD273H681uoYvrA5o7y73H48lffAvSjNgjy73H68lffAvSjNgjy73H68miwMvkoURD273H48miwMvkoURD273H48lffAvSjNgjy73H68miwMvkoURD273H48cq85vRhxZLy73H68cq85vRhxZLy73H68lffAvSjNgjy73H48lffAvSjNgjy73H48cq85vRhxZLy73H68lffAvSjNgjy73H48AAAAAELm9Ly73H68AAAAAELm9Ly73H68cq85vRhxZLy73H48cq85vRhxZLy73H48AAAAAELm9Ly73H68cq85vRhxZLy73H48AAAAALT8w7273H68AAAAALT8w7273H68AAAAAELm9Ly73H48AAAAAELm9Ly73H48AAAAALT8w7273H68AAAAAELm9LzfvJo8eGdmvVtnm7273H48UwRpvdk7n7273H48AAAAALT8w73fvJo8UwTpurCYvr3fvJo8eGdmvVtnm7273H48AAAAALT8w73fvJo8c3zavX3+RL273H48FkbcvbIfTL273H48UwRpvdk7n73fvJo8eGdmvVtnm73fvJo8c3zavX3+RL273H48UwRpvdk7n73fvJo8sOEWvpKBm7y73H481uoYvrA5o7y73H48FkbcvbIfTL3fvJo8c3zavX3+RL3fvJo8sOEWvpKBm7y73H48FkbcvbIfTL3fvJo8nu8KvkqPNj273H48miwMvkoURD273H481uoYvrA5o7zfvJo8sOEWvpKBm7zfvJo8nu8KvkqPNj273H481uoYvrA5o7zfvJo8M9rCvb6daTy73H48lffAvSjNgjy73H48miwMvkoURD3fvJo8nu8KvkqPNj3fvJo8M9rCvb6daTy73H48miwMvkoURD3fvJo8vYs8vd1Tgby73H48cq85vRhxZLy73H48lffAvSjNgjzfvJo8M9rCvb6daTzfvJo8vYs8vd1Tgby73H48lffAvSjNgjzfvJo8UwTpuoNyAL273H48AAAAAELm9Ly73H48cq85vRhxZLzfvJo8vYs8vd1TgbzfvJo8UwTpuoNyAL273H48cq85vRhxZLzfvJo8UwTpurCYvr273H48AAAAALT8w7273H48AAAAAELm9LzfvJo8UwTpuoNyAL3fvJo8UwTpurCYvr273H48AAAAAELm9LzfvJq8UwTpurCYvr3fvJq8eGdmvVtnm73fvJq8c3zavX3+RL3fvJq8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PsOuO2wDEzxkqGy8bxKDu7UF9TviWVG8PsOuO2wDE7xkqGy8bxKDO7UF9btkqGy8bxKDO7UF9TviWVG8PsOuO2wDEzziWVG8PsOuO2wDE7xkqGy8bxKDO7UF9TviWVG8PsOuu2wDE7xkqGy8bxKDu7UF9btkqGy8bxKDO7UF9bviWVG8PsOuO2wDE7ziWVG8PsOuu2wDE7xkqGy8bxKDO7UF9bu3P8g7PsOuu2wDEzziWVG8PsOuu2wDEzziWVG8PsOuu2wDE7y3P8g7PsOuu2wDE7y3P8g7PsOuu2wDEzziWVG8PsOuu2wDE7y3P8g7PsOuO2wDEzziWVG8PsOuO2wDEzziWVG8PsOuu2wDEzy3P8g7PsOuu2wDEzy3P8g7PsOuO2wDEzziWVG8PsOuu2wDEzy3P8g7PsOuO2wDE7ziWVG8PsOuO2wDE7ziWVG8PsOuO2wDEzy3P8g7PsOuO2wDEzy3P8g7PsOuO2wDE7ziWVG8PsOuO2wDEzy3P8g7PsOuu2wDE7ziWVG8PsOuu2wDE7ziWVG8PsOuO2wDE7y3P8g7PsOuO2wDE7y3P8g7PsOuu2wDE7ziWVG8PsOuO2wDE7y73P47bxKDu7UF9Tu3P8g7PsOuu2wDEzy3P8g7PsOuu2wDE7y73P47bxKDu7UF9bu73P47bxKDu7UF9Tu3P8g7PsOuu2wDE7y73P47bxKDO7UF9Tu3P8g7PsOuO2wDEzy3P8g7PsOuu2wDEzy73P47bxKDu7UF9Tu73P47bxKDO7UF9Tu3P8g7PsOuu2wDEzy73P47bxKDO7UF9bu3P8g7PsOuO2wDE7y3P8g7PsOuO2wDEzy73P47bxKDO7UF9Tu73P47bxKDO7UF9bu3P8g7PsOuO2wDEzy73P47bxKDu7UF9bu3P8g7PsOuu2wDE7y3P8g7PsOuO2wDE7y73P47bxKDO7UF9bu73P47bxKDu7UF9bu3P8g7PsOuO2wDE7xkqGy8bxKDu7UF9btkqGy8bxKDu7UF9TtkqGy8bxKDO7UF9TtkqGy8bxKDu7UF9btkqGy8bxKDO7UF9TtkqGy8bxKDO7UF9bu73P47bxKDO7UF9Tu73P47bxKDu7UF9Tu73P47bxKDu7UF9bu73P47bxKDO7UF9bu73P47bxKDO7UF9Tu73P47bxKDu7UF9bsE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAACAAAAAhAAAAIgAAACMAAAAkAAAAJQAAACYAAAAnAAAAKAAAACkAAAAqAAAAKwAAACwAAAAtAAAALgAAAC8AAAAwAAAAMQAAADIAAAAzAAAANAAAADUAAAA2AAAANwAAADgAAAA5AAAAOgAAADsAAAA8AAAAPQAAAD4AAAA/AAAAQAAAAEEAAABCAAAAQwAAAEQAAABFAAAARgAAAEcAAABIAAAASQAAAEoAAABLAAAATAAAAE0AAABOAAAATwAAAFAAAABRAAAAUgAAAFMAAAC0ohG6yOPLu/6v5Du0ohG7+TKgu9quszu0ohG7+TKgu9qus7u0ohG6yOPLu/6v5Lu0ohG6yOPLu/6v5Du0ohG7+TKgu9qus7u0ohG6yOPLO/6v5Du0ohG7+TKgO9quszu0ohG7+TKgu9quszu0ohG6yOPLu/6v5Du0ohG6yOPLO/6v5Du0ohG7+TKgu9quszu0ohG6yOPLO/6v5Lu0ohG7+TKgO9qus7u0ohG7+TKgO9quszu0ohG6yOPLO/6v5Du0ohG6yOPLO/6v5Lu0ohG7+TKgO9quszu0ohG6yOPLu/6v5Lu0ohG7+TKgu9qus7u0ohG7+TKgO9qus7u0ohG6yOPLO/6v5Lu0ohG6yOPLu/6v5Lu0ohG7+TKgO9qus7tkqOw7yOPLu/6v5Du0ohG6yOPLu/6v5Du0ohG6yOPLu/6v5LtkqOw7yOPLu/6v5LtkqOw7yOPLu/6v5Du0ohG6yOPLu/6v5LtkqOw7yOPLO/6v5Du0ohG6yOPLO/6v5Du0ohG6yOPLu/6v5DtkqOw7yOPLu/6v5DtkqOw7yOPLO/6v5Du0ohG6yOPLu/6v5DtkqOw7yOPLO/6v5Lu0ohG6yOPLO/6v5Lu0ohG6yOPLO/6v5DtkqOw7yOPLO/6v5DtkqOw7yOPLO/6v5Lu0ohG6yOPLO/6v5DtkqOw7yOPLu/6v5Lu0ohG6yOPLu/6v5Lu0ohG6yOPLO/6v5LtkqOw7yOPLO/6v5LtkqOw7yOPLu/6v5Lu0ohG6yOPLO/6v5Lu0ohE8+TKgu9qusztkqOw7yOPLu/6v5DtkqOw7yOPLu/6v5Lu0ohE8+TKgu9qus7u0ohE8+TKgu9qusztkqOw7yOPLu/6v5Lu0ohE8+TKgO9qusztkqOw7yOPLO/6v5DtkqOw7yOPLu/6v5Du0ohE8+TKgu9quszu0ohE8+TKgO9qusztkqOw7yOPLu/6v5Du0ohE8+TKgO9qus7tkqOw7yOPLO/6v5LtkqOw7yOPLO/6v5Du0ohE8+TKgO9quszu0ohE8+TKgO9qus7tkqOw7yOPLO/6v5Du0ohE8+TKgu9qus7tkqOw7yOPLu/6v5LtkqOw7yOPLO/6v5Lu0ohE8+TKgO9qus7u0ohE8+TKgu9qus7tkqOw7yOPLO/6v5Lu0ohG7+TKgu9qus7u0ohG7+TKgu9quszu0ohG7+TKgO9quszu0ohG7+TKgu9qus7u0ohG7+TKgO9quszu0ohG7+TKgO9qus7u0ohE8+TKgO9quszu0ohE8+TKgu9quszu0ohE8+TKgu9qus7u0ohE8+TKgO9qus7u0ohE8+TKgO9quszu0ohE8+TKgu9qus7sE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAAAE7B+/BedHvwAAAABr+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj9r+Cq/AAAAAP+JPj8E7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAAAE7B+/BedHPwAAAABr+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAAP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr9r+Cq/AAAAgP+JPr8AAACAAACAvwAAAAAAAACAAACAvwAAAAAAAACAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAAAAgAAAgD8AAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8AAACAAAAAgAAAgL8E7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAAAE7B8/BedHvwAAAABr+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAAP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj9r+Co/AAAAgP+JPj8E7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAAAE7B8/BedHPwAAAABr+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr9r+Co/AAAAAP+JPr8AAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAIA/AAAAAAAAAIAAAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAACAAAAAhAAAAIgAAACMAAAAkAAAAJQAAACYAAAAnAAAAKAAAACkAAAAqAAAAKwAAACwAAAAtAAAALgAAAC8AAAAwAAAAMQAAADIAAAAzAAAANAAAADUAAAA2AAAANwAAADgAAAA5AAAAOgAAADsAAAA8AAAAPQAAAD4AAAA/AAAAQAAAAEEAAABCAAAAQwAAAEQAAABFAAAARgAAAEcAAABIAAAASQAAAEoAAABLAAAATAAAAE0AAABOAAAATwAAAFAAAABRAAAAUgAAAFMAAAAAAAAAiYgIPYmIiD3NzMw9iYgIPquqKj7NzEw+7+5uPomIiD6amZk+q6qqPry7uz7NzMw+3t3dPu/u7j4AAAA/iYgIPxERET+amRk/IiIiP6uqKj8zMzM/vLs7P0RERD/NzEw/VVVVP97dXT9mZmY/7+5uP3d3dz8AAIA/RESEP4mIiD/NzIw/ERGRP1VVlT+amZk/3t2dPyIioj9mZqY/q6qqP+/urj8zM7M/AAAAAAAAAAAAAAAAQTAlujxslzpRfE66IFUUu7P4hztoajm7P+mTu8+VBzyP47i7vT3lu0MjUjyWRg+82MEYvAYHjDxO8j68YQs2vMPfpjw5jmO8TClEvIbQszyfM3W8pptEvErEpzyPwnW8pptEvLPNgDyPwnW8pptEvIKeRjyPwnW8pptEvKl6YjyPwnW8pptEvKzumTyPwnW8pptEvJ1iszyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvFg5tDyPwnW8pptEvCwO5jyPwnW8pptEvJIYEz2PwnW8pptEvAAg9zyPwnW8pptEvNqYtjyPwnW8pptEvPs0szwD1Hm8pptEvFeNlzxJObS8pptEvG5hgzwbkdy8pptEvB/enjy5l6W8pptEvFg5tDyPwnW8YAs2vMPfpjw4jmO8taIRvNF/hTxiCza8r5vEu2E5NDybwvW7u+NLuxbmujuq3H67TARpukaZ1TqwopG6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAP1+npbs9CRQ7P5nSu6X9fz+S0pW8ZOP/O4Xwvbxr4X8/VccWvS5FcTxzcj69ioV/P1Haa71o6a48w2CUvb/Xfj86ZJ69XNPZPGGcxr2F7n0/eci9vURy9TyvYO29oAx9P4L/zL0PiwA92A0AvhaRfD+wM9i9nPv7PAWFAL41aXw/GrL5vQTh6jxbBgG+cu17P4mACb564908NGIBvvCDez8whwO+RwfkPHk3Ab4Jt3s/Bhrkvejq9Tz9swC+Tj98P9Ezzr3wiAA9s1wAvquKfD/1es296rcAPcJZAL4GjXw/9XrNveq3AD3CWQC+Bo18P/V6zb3qtwA9wlkAvgaNfD/1es296rcAPcJZAL4GjXw/9XrNveq3AD3CWQC+Bo18P/V6zb3qtwA9wlkAvgaNfD/1es296rcAPcJZAL4GjXw/9XrNveq3AD3CWQC+Bo18P/V6zb3qtwA9wlkAvgaNfD/1es296rcAPcJZAL4GjXw/9XrNveq3AD3CWQC+Bo18P/V6zb3qtwA9wlkAvgaNfD/1es296rcAPcJZAL4GjXw/9XrNveq3AD3CWQC+Bo18Py/h9r3ON/c88wrrvZVPfD8ZDxa+Wn/vPAImz71AzHs/MYcCvvOQ9DxZnuO9XzJ8P7Rzz73qbgA9rqv/veeKfD+nccy9nqAAPcc+Ab4iiXw/okiwvWY5/zyfjBm+sQR8PwjKm70opQA9Qz0rvqqDez9Sure9vzb/PP0fE768LHw/9XrNveq3AD3CWQC+Bo18P3jIvb1DcvU8rmDtvaAMfT8izJa91mfSPO40vb1JH34/0Y1JvSYumjyU/H29siZ/PySszryQRiw8JNICvRLGfz8d8um7M5ZPO4qkFLxO+38/AAAAAAAAAAAAAAAAAACAPwAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAADfZic9O3pKPgAAAAB7FyQ9zX5NPgAAAAAVaBY9+FZRPgAAAAAT3+08/TZTPgAAAADKEnk8BxFSPgAAAACsDNi7Fx1QPgAAAAByTBy9DUlNPgAAAACFgqa9amtJPgAAAAAgJQ2+rVpEPgAAAAAFmVa+Ve09PgAAAACn546+vnQtPgAAAACn546+vnQtPgAAAACn546+vnQtPgAAAACn546+vnQtPgAAAAAffVy+Fl07PgAAAAAj9wO+AxxDPgAAAABQ/4O9quFIPgAAAAB3K5q8XPhMPgAAAADQijg8Qb9OPgAAAAAW3+08Ny1OPgAAAAB3lRo9G3BMPgAAAABAWSY9yLVKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAceyc9xyBKPgAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD/H9v47AAAAAAAAAAAE/n8/CQScPQAAAAAAAAAAj0F/PxhLKz4AAAAAAAAAAJNkfD+2VGQ+AAAAAAAAAAADjnk/kllmPgAAAAAAAAAAUXB5P5JZZj4AAAAAAAAAAFFweT+SWWY+AAAAAAAAAABRcHk/kllmPgAAAAAAAAAAUXB5P5JZZj4AAAAAAAAAAFFweT+SWWY+AAAAAAAAAABRcHk/kllmPgAAAAAAAAAAUXB5P5JZZj4AAAAAAAAAAFFweT+SWWY+AAAAAAAAAABRcHk/kllmPgAAAAAAAAAAUXB5P5JZZj4AAAAAAAAAAFFweT+SWWY+AAAAAAAAAABRcHk/kllmPgAAAAAAAAAAUXB5P5JZZj4AAAAAAAAAAFFweT8o5Uw+AAAAAAAAAACq0no/f3UQPgAAAAAAAAAAlnB9P3/mkj0AAAAAAAAAADFXfz/nrIk8AAAAAAAAAAC/9n8/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD9z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPXZo1j1z+wM9E6mlPR2RmT1z+wM9E6mlPfEAWj1z+wM9E6mlPcvueT1z+wM9E6mlPe07vT1z+wM9E6mlPXgf8T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T1z+wM9E6mlPbUF9T0AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/";
      try {
        akLoader.parse(b64ToArrayBuffer(b64_101), '', gltf => {
          const m = gltf.scene;
          m.rotation.y = Math.PI;
          m.scale.set(1.92, 1.52, 1.38);
          m.position.set(0, -0.01, -0.02);
          ak47IdleGroup.add(m);
          ak47IdleReady = true;
          syncPrimaryModelState();
        }, err => console.warn('AK-47 101 load err:', err));
      } catch (e) { console.warn('AK-47 101 parse err:', e); }
      try {
        akLoader.parse(b64ToArrayBuffer(b64_102), '', gltf => {
          const m = gltf.scene;
          m.rotation.y = Math.PI;
          m.scale.set(1.92, 1.52, 1.38);
          m.position.set(0, -0.01, -0.02);
          ak47ReloadGroup.add(m);
          if (gltf.animations && gltf.animations.length > 0 && typeof THREE.AnimationMixer === 'function') {
            ak47ReloadMixer = new THREE.AnimationMixer(m);
            const clip = gltf.animations.find(a => /reload/i.test(a.name)) || gltf.animations[0];
            ak47ReloadAction = ak47ReloadMixer.clipAction(clip);
            ak47ReloadAction.setLoop(THREE.LoopOnce, 1);
            ak47ReloadAction.clampWhenFinished = true;
          }
          ak47ReloadReady = true;
          syncPrimaryModelState();
        }, err => console.warn('AK-47 102 load err:', err));
      } catch (e) { console.warn('AK-47 102 parse err:', e); }
    })();
    (function preloadDriveWeaponModels() {
      try {
        if (!SFX._isHttp() || typeof THREE.GLTFLoader === 'undefined' || !window.VORTEX_ASSETS || !window.VORTEX_ASSETS.weapons) return;
        const gl = new THREE.GLTFLoader();
        Object.entries(window.VORTEX_ASSETS.weapons).forEach(([id, meta]) => {
          if (id === 'ak47' || !meta.model) return;
          try {
            gl.load('./assets/models/' + meta.model, gltf => {
              const norm = normalizeLoadedWeapon(gltf.scene, id === 'punos' ? 0.45 : 0.68);
              window.VORTEX_WEAPON_MODELS[id] = norm;
              if (id === 'punos' && typeof fistsGroup !== 'undefined') {
                const fWrap = new THREE.Group(); fWrap.add(norm); fWrap.position.set(0, -0.22, -0.45);
                fistsGroup.add(fWrap);
                if (typeof fistL !== 'undefined') fistL.visible = false;
                if (typeof fistR !== 'undefined') fistR.visible = false;
              }
              syncPrimaryModelState(); syncSecondaryModelState();
            }, undefined, () => {});
          } catch (_) {}
          if (meta.reload) {
            try {
              gl.load('./assets/models/' + meta.reload, gltf => {
                const norm = normalizeLoadedWeapon(gltf.scene, 0.68);
                window.VORTEX_WEAPON_RELOADS[id] = norm;
                if (gltf.animations && gltf.animations.length) {
                  const mx = new THREE.AnimationMixer(norm);
                  const act = mx.clipAction(gltf.animations[0]);
                  act.setLoop(THREE.LoopOnce, 1);
                  act.clampWhenFinished = true;
                  window.VORTEX_WEAPON_MIXERS[id] = { mixer: mx, action: act };
                }
                syncPrimaryModelState(); syncSecondaryModelState();
              }, undefined, () => {});
            } catch (_) {}
          }
        });
        // Load muzzle flash (126), editable wall (417), stair (418), and damage overlay (513)
        if (typeof VORTEX_TEX_LOADER !== 'undefined') {
          try {
            VORTEX_TEX_LOADER.load('./assets/textures/126_fogonazo.png', tex => {
              window.VORTEX_TEXTURES.fogonazo = tex;
              try { if (typeof priFlash !== 'undefined') { priFlash.material.map = tex; priFlash.material.needsUpdate = true; } } catch (_) {}
              try { if (typeof secFlash !== 'undefined') { secFlash.material.map = tex; secFlash.material.needsUpdate = true; } } catch (_) {}
            }, undefined, () => {});
            ['417_muro_editable.png', '418_escalera_jugador.png', '513_textura_dano.png'].forEach(fn => {
              VORTEX_TEX_LOADER.load('./assets/textures/' + fn, tex => { window.VORTEX_TEXTURES[fn] = tex; }, undefined, () => {});
            });
          } catch (_) {}
        }
        // Expose optional async loader for map 3D props (410-412, 414-416, 419) & lobby hangar (306)
        window.VORTEX_PROPS_CACHE = {};
        window.VORTEX_LOAD_MAP_PROPS = function() {
          if (!SFX._isHttp()) return;
          const props = (window.VORTEX_ASSETS.maps && window.VORTEX_ASSETS.maps.props) || {};
          Object.entries(props).forEach(([k, fn]) => {
            if (window.VORTEX_PROPS_CACHE[k]) return;
            try { gl.load('./assets/models/' + fn, g => { window.VORTEX_PROPS_CACHE[k] = g.scene; }, undefined, () => {}); } catch (_) {}
          });
          if (window.VORTEX_ASSETS.characters && window.VORTEX_ASSETS.characters.hangarLobby && !window.VORTEX_PROPS_CACHE.hangarLobby) {
            try { gl.load('./assets/models/' + window.VORTEX_ASSETS.characters.hangarLobby, g => { window.VORTEX_PROPS_CACHE.hangarLobby = g.scene; }, undefined, () => {}); } catch (_) {}
          }
        };
      } catch (_) {}
    })();
    const priMuzzleTip = new THREE.Object3D(); priMuzzleTip.position.set(0, 0.024, -0.82); priGroup.add(priMuzzleTip);
    const priFlash = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeMuzzleTex('#fef08a', 'rgba(249,115,22,0.7)'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    priFlash.position.set(0, 0.032, -0.82); priFlash.scale.set(0.30, 0.30, 1); priGroup.add(priFlash);
    const priRightArm = makeArm(false); priRightArm.position.set(0.14, -0.17, 0.3); priRightArm.rotation.set(0.12, 0.18, -0.06);
    const priLeftArm = makeArm(true); priLeftArm.position.set(-0.19, -0.14, -0.1); priLeftArm.rotation.set(0.1, -0.5, 0.22);
    priGroup.add(priRightArm, priLeftArm); vmRoot.add(priGroup);

    const secBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.76, roughness: 0.3 });
    const secTrimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 });
    const secAccMat  = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.65 });
    const secGroup = new THREE.Group();
    secGroup.scale.setScalar(1.26);
    const secProceduralGroup = new THREE.Group();
    const secCustomGroup = new THREE.Group(); secCustomGroup.visible = false;
    secGroup.add(secProceduralGroup, secCustomGroup);
    secProceduralGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.112, 0.4), secBodyMat));
    const sStrip = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.02, 0.28), secAccMat); sStrip.position.set(0, 0.024, -0.02); secProceduralGroup.add(sStrip);
    const sShroud = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.074, 0.18), secTrimMat); sShroud.position.set(0, 0.01, -0.25); secProceduralGroup.add(sShroud);
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.24, 12), secBodyMat); sBarrel.rotation.x = Math.PI / 2; sBarrel.position.set(0, 0.02, -0.34); secProceduralGroup.add(sBarrel);
    const sSight = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.0055, 8, 18), secBodyMat); sSight.position.set(0, 0.078, -0.14); secProceduralGroup.add(sSight);
    const sDot = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 8), secAccMat); sDot.position.set(0, 0.078, -0.14); secProceduralGroup.add(sDot);
    const sMag = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.18, 0.068), secTrimMat); sMag.position.set(0, -0.125, -0.08); sMag.rotation.x = 0.18; secProceduralGroup.add(sMag);
    const secMuzzleTip = new THREE.Object3D(); secMuzzleTip.position.set(0, 0.02, -0.47); secGroup.add(secMuzzleTip);
    const secFlash = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeMuzzleTex('#7dd3fc', 'rgba(14,165,233,0.75)'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    secFlash.position.set(0, 0.024, -0.49); secFlash.scale.set(0.24, 0.24, 1); secGroup.add(secFlash);
    const secRightArm = makeArm(false); secRightArm.position.set(0.13, -0.16, 0.25); secRightArm.rotation.set(0.12, 0.16, -0.06);
    const secLeftArm = makeArm(true); secLeftArm.position.set(-0.18, -0.14, -0.03); secLeftArm.rotation.set(0.12, -0.54, 0.2);
    secGroup.add(secRightArm, secLeftArm); vmRoot.add(secGroup);

    const fistsGroup = new THREE.Group();
    const fistL = makeArm(true); fistL.position.set(-0.31, -0.25, -0.48); fistL.rotation.set(0.14, -0.16, 0.22);
    const fistR = makeArm(false); fistR.position.set(0.31, -0.25, -0.48); fistR.rotation.set(0.14, 0.16, -0.22);
    fistsGroup.add(fistL, fistR); vmRoot.add(fistsGroup);

    const healGroup = new THREE.Group();
    const medArm = makeArm(true); medArm.position.set(-0.1, -0.24, -0.5); medArm.rotation.set(0.2, -0.22, 0.18);
    const medBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.1), new THREE.MeshStandardMaterial({ color: 0xf8fafc })); medBox.position.set(-0.04, -0.14, -0.54);
    const mH = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.03, 0.11), new THREE.MeshBasicMaterial({ color: 0x10b981 })); mH.position.copy(medBox.position);
    const mV = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.11), new THREE.MeshBasicMaterial({ color: 0x10b981 })); mV.position.copy(medBox.position);
    healGroup.add(medArm, medBox, mH, mV); healGroup.visible = false; camera.add(healGroup);

    // 3D Shield Potion Drinking Group (3s animation!)
    const shieldDrinkGroup = new THREE.Group();
    const shArm = makeArm(false); shArm.position.set(0.16, -0.26, -0.42); shArm.rotation.set(0.45, 0.2, -0.22);
    const shBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.075, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, transparent: true, opacity: 0.88 }));
    shBottle.position.set(0.08, -0.08, -0.46); shBottle.rotation.z = 0.55;
    const shCap = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.055, 10), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
    shCap.position.set(0.02, 0.015, -0.46); shCap.rotation.z = 0.55;
    shieldDrinkGroup.add(shArm, shBottle, shCap); shieldDrinkGroup.visible = false; camera.add(shieldDrinkGroup);

    const weaponModels = [priGroup, secGroup, fistsGroup];
    const muzzleFlashes = [priFlash, secFlash, null];
    const muzzleTips = [priMuzzleTip, secMuzzleTip, null];
    vmRoot.visible = false; weaponModels.forEach(m => m.visible = false);

    function applyWeaponColors() {
      priBodyMat.color.set(cfg.priColors.body); priTrimMat.color.set(cfg.priColors.trim);
      priAccMat.color.set(cfg.priColors.accent); priAccMat.emissive.set(cfg.priColors.accent);
      secBodyMat.color.set(cfg.secColors.body); secTrimMat.color.set(cfg.secColors.trim);
      secAccMat.color.set(cfg.secColors.accent); secAccMat.emissive.set(cfg.secColors.accent);
      const slots = getActiveSlots();
      document.getElementById('lbl-pri-name').textContent = slots[0].name;
      document.getElementById('lbl-sec-name').textContent = slots[1].name;
      document.getElementById('slot-0-name').textContent = slots[0].name;
      document.getElementById('slot-1-name').textContent = slots[1].name;
      const getWeaponIconUrl = (wid) => {
        if (CUSTOM_WEAPON_ICONS && CUSTOM_WEAPON_ICONS[wid]) return CUSTOM_WEAPON_ICONS[wid];
        if (SFX._isHttp && SFX._isHttp() && window.VORTEX_ASSETS && window.VORTEX_ASSETS.weapons && window.VORTEX_ASSETS.weapons[wid] && window.VORTEX_ASSETS.weapons[wid].icon) {
          return './assets/ui/' + window.VORTEX_ASSETS.weapons[wid].icon;
        }
        return '';
      };
      const s0Img = document.getElementById('slot-0-img'), s0Svg = document.getElementById('slot-0-svg');
      if (s0Img && s0Svg) {
        const ic = getWeaponIconUrl(cfg.primaryId);
        if (ic) { s0Img.src = ic; s0Img.classList.remove('hidden'); s0Svg.classList.add('hidden'); }
        else { s0Img.classList.add('hidden'); s0Svg.classList.remove('hidden'); }
      }
      const s1Img = document.getElementById('slot-1-img'), s1Svg = document.getElementById('slot-1-svg');
      if (s1Img && s1Svg) {
        const ic2 = getWeaponIconUrl(cfg.secondaryId);
        if (ic2) { s1Img.src = ic2; s1Img.classList.remove('hidden'); s1Svg.classList.add('hidden'); }
        else { s1Img.classList.add('hidden'); s1Svg.classList.remove('hidden'); }
      }
      if (typeof syncPrimaryModelState === 'function') syncPrimaryModelState();
      if (typeof syncSecondaryModelState === 'function') syncSecondaryModelState();
    }

    function updateWeaponVisibility() {
      const show = (appState === 'playing' || appState === 'round_end') && player.alive;
      const busyItem = player.healing || player.shieldDrinking;
      vmRoot.visible = show && !busyItem && !player.buildMode && !player.editingWall;
      healGroup.visible = show && player.healing;
      shieldDrinkGroup.visible = show && player.shieldDrinking;
      weaponModels.forEach((m, i) => m.visible = show && !busyItem && !player.buildMode && !player.editingWall && i === player.slot);
      if (typeof syncPrimaryModelState === 'function') syncPrimaryModelState();
      if (typeof syncSecondaryModelState === 'function') syncSecondaryModelState();
      ghostWall.visible = show && player.buildMode && !player.stairMode;
      ghostStair.visible = show && player.buildMode && player.stairMode;
      updateHUD();
    }

    // =========================================================================
    //  BUILD PREVIEW + IN-WORLD DIRECT WALL EDITING [G] + DESTRUCTIBLE (30b HP)
    // =========================================================================
    const WALL_GRID = 4.8;
    function getWallPlacementTransform(forStair = false) {
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)).normalize();
      // Place cleanly in front at NORMAL eye level (no need to look down!)
      const dist = forStair ? WALL_GRID * 0.68 : WALL_GRID * 0.42;
      const rawX = player.pos.x + fwd.x * dist;
      const rawZ = player.pos.z + fwd.z * dist;
      const cellX = Math.round(rawX / WALL_GRID) * WALL_GRID;
      const cellZ = Math.round(rawZ / WALL_GRID) * WALL_GRID;
      const baseY = 0; // Ground-only placement (no floating walls or buggy 2nd floor stacks!)
      const isNS = Math.abs(fwd.z) >= Math.abs(fwd.x);
      if (forStair) {
        let yaw = 0;
        if (isNS) yaw = fwd.z < 0 ? 0 : Math.PI;
        else yaw = fwd.x < 0 ? Math.PI / 2 : -Math.PI / 2;
        const gridKey = `ST_${Math.round(cellX*10)}_${Math.round(cellZ*10)}_${Math.round(baseY*10)}`;
        const occupied = editableStairs.some(s => s.key === gridKey);
        return { x: cellX, y: baseY, z: cellZ, yaw, gridKey, occupied };
      }
      // Snap strictly to the forward edge of the exact cell in front of you!
      let snapX = cellX, snapZ = cellZ, snapYaw = 0, rotKey = 'NS';
      if (isNS) {
        snapZ = cellZ + (fwd.z < 0 ? -WALL_GRID / 2 : WALL_GRID / 2);
        snapYaw = 0; rotKey = 'NS';
      } else {
        snapX = cellX + (fwd.x < 0 ? -WALL_GRID / 2 : WALL_GRID / 2);
        snapYaw = Math.PI / 2; rotKey = 'EW';
      }
      const gridKey = `W_${Math.round(snapX * 10)}_${Math.round(snapZ * 10)}_${Math.round(baseY*10)}_${rotKey}`;
      const occupied = editableWalls.some(w => w.gridKey === gridKey && w.hp > 0);
      return { x: snapX, y: baseY, z: snapZ, yaw: snapYaw, gridKey, occupied };
    }

    function placeEditableWall() {
      if (player.walls <= 0) return;
      const tf = getWallPlacementTransform();
      if (tf.occupied) { SFX.click(); return; } // Block stacking/clipping!
      SFX.init(); SFX.barrier(); player.walls--;
      const wallGroup = new THREE.Group();
      wallGroup.position.set(tf.x, tf.y, tf.z); wallGroup.rotation.y = tf.yaw;

      const tileW = 1.6, tileH = 1.0, tileD = 0.28, tiles = [];
      const mat = new THREE.MeshStandardMaterial({ map: playerWallTex, roughness: 0.45, metalness: 0.35, transparent: true, opacity: 1 });
      const wallObj = { group:wallGroup, tiles, mat, mask:[1,1,1,1,1,1,1,1,1], hp:540, maxHp:540, obs:null, pos:new THREE.Vector3(tf.x, tf.y + 1.5, tf.z), gridKey: tf.gridKey };
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          const m = new THREE.Mesh(new THREE.BoxGeometry(tileW - 0.04, tileH - 0.04, tileD), mat.clone());
          m.position.set((c - 1) * tileW, (2 - r) * tileH + tileH / 2, 0);
          m.castShadow = true; m.receiveShadow = true;
          m.userData = { wall: wallObj, tileIdx: idx };
          wallGroup.add(m); tiles.push(m);
        }
      }
      scene.add(wallGroup);
      const isX = Math.abs(Math.cos(tf.yaw)) > Math.abs(Math.sin(tf.yaw));
      const bw = isX ? tileW * 3 : 0.7, bd = isX ? 0.7 : tileW * 3;
      wallObj.obs = { minX:tf.x-bw/2, maxX:tf.x+bw/2, minZ:tf.z-bd/2, maxZ:tf.z+bd/2, height:3.0, mesh:wallGroup, isWall:true, active:true, wallRef:wallObj };
      obstacles.push(wallObj.obs);
      editableWalls.push(wallObj);
      player.buildMode = false;
      updateWeaponVisibility();
    }

    // Fortnite-style 3x3 wall edit validator:
    // - Always keep at least 3 solid tiles (wall can never disappear)
    // - Bottom row (indices 6,7,8) must keep at least 1 solid support tile
    // - Every remaining solid tile must connect orthogonally to the ground row
    function isValidWallMask(mask) {
      let solid = 0;
      for (let i = 0; i < 9; i++) if (mask[i]) solid++;
      if (solid < 3) return false;
      const queue = [];
      const visited = new Array(9).fill(false);
      for (const b of [6, 7, 8]) {
        if (mask[b]) { visited[b] = true; queue.push(b); }
      }
      if (queue.length === 0) return false;
      while (queue.length > 0) {
        const idx = queue.shift();
        const r = Math.floor(idx / 3), c = idx % 3;
        const nbrs = [];
        if (r > 0) nbrs.push(idx - 3);
        if (r < 2) nbrs.push(idx + 3);
        if (c > 0) nbrs.push(idx - 1);
        if (c < 2) nbrs.push(idx + 1);
        for (const n of nbrs) {
          if (mask[n] && !visited[n]) { visited[n] = true; queue.push(n); }
        }
      }
      let reached = 0;
      for (let i = 0; i < 9; i++) if (visited[i]) reached++;
      return reached === solid;
    }

    function applyWallVisuals(wall) {
      const editing = (player.editingWall === wall);
      const valid = isValidWallMask(wall.mask);
      let solid = 0;
      wall.tiles.forEach((m, i) => {
        const isOn = !!wall.mask[i];
        m.visible = isOn || editing;
        if (isOn) solid++;
        if (editing) {
          m.material.color.setHex(isOn ? (valid ? 0x38bdf8 : 0xef4444) : 0x0f172a);
          m.material.opacity = isOn ? 0.62 : 0.16;
        } else {
          const dmgTint = wall.hp / wall.maxHp;
          m.material.color.setRGB(0.5 + 0.5 * dmgTint, 0.5 + 0.5 * dmgTint, 0.55 + 0.45 * dmgTint);
          m.material.opacity = 1.0;
        }
      });
      const leftDoor   = wall.mask[3] === 0 && wall.mask[6] === 0;
      const centerDoor = wall.mask[4] === 0 && wall.mask[7] === 0;
      const rightDoor  = wall.mask[5] === 0 && wall.mask[8] === 0;
      const doorOpen = leftDoor || centerDoor || rightDoor;
      wall.obs.active = !doorOpen && solid > 0;
    }

    function damageWall(wall, dmg, hitPt) {
      wall.hp -= dmg;
      spawnParticles(hitPt, 0x94a3b8, 4);
      applyWallVisuals(wall);
      if (wall.hp <= 0) {
        SFX.wallBreak();
        spawnParticles(wall.pos, 0x475569, 18);
        if (player.editingWall === wall) player.editingWall = null;
        scene.remove(wall.group);
        const oi = obstacles.indexOf(wall.obs); if (oi !== -1) obstacles.splice(oi, 1);
        const wi = editableWalls.indexOf(wall); if (wi !== -1) editableWalls.splice(wi, 1);
        updateWeaponVisibility();
      }
    }

    function placeEditableStair() {
      if (player.stairs <= 0) return;
      const tf = getWallPlacementTransform(true);
      if (tf.occupied) { SFX.click(); return; }
      SFX.init(); SFX.barrier(); player.stairs--;
      const STAIR_H = 3.2;
      const rampGeo = new THREE.BoxGeometry(WALL_GRID, 0.28, Math.hypot(WALL_GRID, STAIR_H));
      const rampMesh = new THREE.Mesh(rampGeo, new THREE.MeshStandardMaterial({ map: playerWallTex, color: 0xa78bfa, roughness: 0.5, metalness: 0.3 }));
      const ang = Math.atan2(STAIR_H, WALL_GRID);
      const grp = new THREE.Group();
      grp.position.set(tf.x, tf.y + STAIR_H * 0.5, tf.z); grp.rotation.y = tf.yaw;
      rampMesh.rotation.x = ang; rampMesh.castShadow = true; rampMesh.receiveShadow = true;
      grp.add(rampMesh); scene.add(grp);
      editableStairs.push({ group: grp, x: tf.x, z: tf.z, yaw: tf.yaw, key: tf.gridKey });
      player.buildMode = false; player.stairMode = false; updateWeaponVisibility();
    }

    function findLookedWall() {
      if (editableWalls.length === 0) return null;
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      raycaster.far = WALL_GRID * 2.25; // ~10.8m / 3 grid tiles max reach!
      const allTiles = [];
      for (const w of editableWalls) {
        if (w.hp <= 0) continue;
        for (const t of w.tiles) allTiles.push(t); // Include cut tiles so you can re-edit/restore empty openings!
      }
      const hits = raycaster.intersectObjects(allTiles, false);
      if (hits.length > 0 && hits[0].object.userData.wall) return hits[0].object.userData.wall;
      return null;
    }

    function toggleDirectEdit() {
      if (player.editingWall) {
        const w = player.editingWall;
        if (!isValidWallMask(w.mask) && player.editBackupMask) w.mask = player.editBackupMask.slice();
        player.editBackupMask = null;
        player.editingWall = null; applyWallVisuals(w); updateWeaponVisibility();
        return;
      }
      const w = findLookedWall(); if (!w) return;
      player.buildMode = false; player.stairMode = false;
      player.editBackupMask = w.mask.slice();
      player.editingWall = w; applyWallVisuals(w); updateWeaponVisibility();
    }

    function applyDragEditTile(forceMode = false) {
      if (!player.editingWall) return;
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera); raycaster.far = 10;
      const hits = raycaster.intersectObjects(player.editingWall.tiles, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.tileIdx;
        if (forceMode) {
          editDragMode = player.editingWall.mask[idx] ? 0 : 1;
          lastEditTileIdx = -1;
        }
        if (idx !== lastEditTileIdx && player.editingWall.mask[idx] !== editDragMode) {
          player.editingWall.mask[idx] = editDragMode;
          lastEditTileIdx = idx;
          applyWallVisuals(player.editingWall); SFX.click();
        }
      }
    }

    // =========================================================================
    //  ACTORS (SMALLER HEADS, NAMES, DOWNED + 10s REVIVE SYSTEM)
    // =========================================================================
    const actors = [], tracers = [], particles = [];
    function createOperator(team) {
      const rig = buildBlockyRig('base', { teamPalette: team });
      const group = rig.group;
      const body = rig.body;
      const head = rig.head;
      const legL = rig.legL;
      const legR = rig.legR;

      // Postura de combate con brazos levantados sujetando el arma
      rig.armR.rotation.set(-Math.PI / 2 + 0.1, -0.08, 0);
      rig.armL.rotation.set(-Math.PI / 2 + 0.2, 0.0, -0.34);
      const gun = new THREE.Mesh(makeRoundedBox(0.075, 0.11, 0.70, 0.012, 2), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7 }));
      gun.position.set(0.28, 1.38, 0.66);
      group.add(gun);

      const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.1), new THREE.MeshBasicMaterial({ color: 0x111827, side: THREE.DoubleSide })); hpBg.position.y = 2.3; hpBg.visible = false;
      const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.068), new THREE.MeshBasicMaterial({ color: team === 'A' ? 0x38bdf8 : 0xf43f5e, side: THREE.DoubleSide })); hpFill.position.set(0, 2.3, 0.008); hpFill.visible = false;
      const reviveRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 24), new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide }));
      reviveRing.rotation.x = -Math.PI / 2; reviveRing.position.y = 0.08; reviveRing.visible = false;
      group.add(hpBg, hpFill, reviveRing);
      return { group, body, head, legL, legR, hpBg, hpFill, reviveRing, skinId: rig.skinId };
    }

    function spawnActors() {
      while (actors.length) scene.remove(actors.pop().group);
      if (gameMode === 'practice') {
        [[-14,-18],[0,-24],[14,-18],[-22,-6],[22,-6]].forEach((s, i) => {
          const m = createOperator('B'); m.group.position.set(s[0], 0, s[1]); scene.add(m.group);
          const b = Object.assign(m, { id:'P'+i, name:ENEMY_NAMES[i % ENEMY_NAMES.length], team:'B', hp:250, maxHp:250, alive:true, downed:false, speed:3.2, wpTimer:1.4, targetPos:new THREE.Vector3(s[0],0,s[1]), shootCd:999, walkPhase:Math.random()*6, hitFlash:0, isPractice:true, reviveProg:0, kills:0, deaths:0, damage:0 });
          b.body.userData.actor = b; b.head.userData.actor = b; actors.push(b);
        });
        return;
      }
      const is1v1 = gameMode === '1v1' || gameMode === '1v1_ranked';
      const is5v5 = gameMode === 'ranked' || gameMode === '5v5';
      const aSpots = is1v1 ? [] : (is5v5 ? [[-18,58],[-9,58],[9,58],[18,58]] : [[-12,58],[10,58],[20,56]]);
      const bSpots = is1v1 ? [[0,-58]] : (is5v5 ? [[-22,-58],[-11,-58],[0,-58],[11,-58],[22,-58]] : [[-18,-58],[-6,-58],[6,-58],[18,-58]]);
      aSpots.forEach((s, i) => {
        const m = createOperator('A'); m.group.position.set(s[0], 0, s[1]); scene.add(m.group);
        const b = Object.assign(m, { id:'A'+i, name:ALLY_NAMES[i % ALLY_NAMES.length], team:'A', hp:250, maxHp:250, alive:true, downed:false, speed:4.8, wpTimer:0.4+Math.random(), targetPos:new THREE.Vector3(s[0],0,12), shootCd:0.7+Math.random()*0.6, walkPhase:Math.random()*6, hitFlash:0, isPractice:false, reviveProg:0, kills:0, deaths:0, damage:0 });
        b.body.userData.actor = b; b.head.userData.actor = b; actors.push(b);
      });
      bSpots.forEach((s, i) => {
        const m = createOperator('B'); m.group.position.set(s[0], 0, s[1]); scene.add(m.group);
        const b = Object.assign(m, { id:'B'+i, name:ENEMY_NAMES[i % ENEMY_NAMES.length], team:'B', hp:250, maxHp:250, alive:true, downed:false, speed:is5v5?4.9:4.6, wpTimer:0.4+Math.random(), targetPos:new THREE.Vector3(s[0],0,-12), shootCd:0.9+Math.random()*0.6, walkPhase:Math.random()*6, hitFlash:0, isPractice:false, reviveProg:0, kills:0, deaths:0, damage:0 });
        b.body.userData.actor = b; b.head.userData.actor = b; actors.push(b);
      });
    }

    function clearEditableWalls() {
      while (editableWalls.length) {
        const w = editableWalls.pop(); scene.remove(w.group);
        const i = obstacles.indexOf(w.obs); if (i !== -1) obstacles.splice(i, 1);
      }
      while (editableStairs.length) { const s = editableStairs.pop(); scene.remove(s.group); }
      player.editingWall = null;
    }

    // Floating Damage Numbers + Kill Feed + Skull
    function spawnDmgNumber(worldPos, dmg, isHead) {
      const el = document.createElement('div');
      el.className = 'dmg-num';
      el.textContent = isHead ? `-${dmg}` : `${dmg}`;
      el.style.color = isHead ? '#ef4444' : '#fef08a';
      el.style.fontSize = isHead ? '24px' : '17px';
      document.getElementById('dmg-layer').appendChild(el);
      floatingDmg.push({ el, pos: worldPos.clone().add(new THREE.Vector3((Math.random()-0.5)*0.35, 0.2, 0)), life: 0.72, maxLife: 0.72 });
    }

    function pushKillFeed(killer, victim, downed = false) {
      const feed = document.getElementById('kill-feed');
      const row = document.createElement('div');
      row.className = 'panel-tactical px-2.5 py-1 rounded-sm text-[11px] font-display font-bold flex items-center gap-1.5';
      row.innerHTML = `<span class="text-sky-400">${killer}</span><span>${downed ? '⬇' : '💀'}</span><span class="text-rose-400">${victim}</span>`;
      feed.prepend(row);
      while (feed.children.length > 4) feed.removeChild(feed.lastChild);
      setTimeout(() => row.remove(), 4500);
    }

    function flashSkull(label) {
      const el = document.getElementById('skull-pop');
      document.getElementById('skull-label').textContent = label;
      el.classList.remove('hidden', 'skull-anim'); void el.offsetWidth; el.classList.add('skull-anim');
      setTimeout(() => el.classList.add('hidden'), 980);
    }

    function addTracer(s, e, color = 0xfef08a) {
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([s, e]), new THREE.LineBasicMaterial({ color, transparent:true, opacity:0.92 }));
      scene.add(line); tracers.push({ line, life:0.085 });
    }
    function spawnParticles(pos, color, count = 6) {
      const geo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color })); m.position.copy(pos); scene.add(m);
        particles.push({ mesh:m, vel:new THREE.Vector3((Math.random()-0.5)*8, 2+Math.random()*5, (Math.random()-0.5)*8), life:0.32+Math.random()*0.2 });
      }
    }
    function collidesXZ(x, z, r = 0.55, feetY = null, headClear = 2.08) {
      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i]; if (!o.active) continue;
        if (x + r > o.minX && x - r < o.maxX && z + r > o.minZ && z - r < o.maxZ) {
          // Smart tile-level collision for edited Fortnite walls!
          if (o.isWall && o.wallRef) {
            const m = o.wallRef.mask;
            // Allow walking through if bottom & mid rows in ANY column are open (doorway!)
            const hasDoor = (!m[6] && !m[3]) || (!m[7] && !m[4]) || (!m[8] && !m[5]);
            if (hasDoor) continue;
            // Allow jumping/vaulting over when top/mid row is open and player jumps high enough
            if (player.pos.y > 2.25 && (!m[0] || !m[1] || !m[2] || !m[4])) continue;
          }
          return true;
        }
      }
      // Solid underside clearance check for built stairs (no head clipping!)
      if (typeof editableStairs !== 'undefined' && editableStairs.length > 0) {
        const refFeetY = (feetY !== null) ? feetY : 0;
        const needH = (headClear !== null) ? headClear : 2.08;
        for (let i = 0; i < editableStairs.length; i++) {
          const es = editableStairs[i];
          const dx = x - es.x, dz = z - es.z;
          const c = Math.cos(es.yaw), s = Math.sin(es.yaw);
          const lx = c * dx - s * dz;
          const lz = s * dx + c * dz;
          if (Math.abs(lx) <= WALL_GRID * 0.50 + r * 0.4 && Math.abs(lz) <= WALL_GRID * 0.50) {
            const t = Math.max(0, Math.min(1, (WALL_GRID / 2 - lz) / WALL_GRID));
            const rampY = t * 3.2;
            const undersideY = rampY - 0.16;
            // Only block when character is actually underneath the ramp with insufficient headroom
            if (refFeetY < rampY - 0.85 && (refFeetY + needH) > undersideY) {
              return true;
            }
          }
        }
      }
      return false;
    }

    // =========================================================================
    //  ROUND FLOW & BUY SHOP
    // =========================================================================
    function showRoundBanner(title, sub) {
      const el = document.getElementById('round-banner');
      document.getElementById('round-banner-title').textContent = title;
      document.getElementById('round-banner-sub').textContent = sub;
      el.classList.remove('hidden', 'banner-in'); void el.offsetWidth; el.classList.add('banner-in');
    }
    function hideRoundBanner() { document.getElementById('round-banner').classList.add('hidden'); }
    function setShopOpen(open) {
      shopOpen = open;
      document.getElementById('shop-modal').classList.toggle('hidden', !open);
      if (open) { mouseDown = false; if (document.pointerLockElement) document.exitPointerLock(); updateShopUI(); }
      else if (appState === 'playing') requestLock();
    }
    function updateShopUI() {
      document.getElementById('shop-credits').textContent = '$' + match.credits;
      document.getElementById('shop-shields-cnt').textContent = player.shieldsStock;
      document.getElementById('shop-heals-cnt').textContent = player.heals;
      document.getElementById('shop-walls-cnt').textContent = player.walls;
      const ssc = document.getElementById('shop-stairs-cnt'); if (ssc) ssc.textContent = player.stairs;
      const rem = match.buyTimer > 0 ? match.buyTimer : (match.shopGraceTimer || 0); document.getElementById('shop-timer').textContent = Math.max(0, Math.ceil(rem)) + 's';
    }

    let fullMapOpen = false;
    function renderFullMap() {
      const c = document.getElementById('full-map-canvas');
      if (!c || !c.getContext) return;
      const ctx = c.getContext('2d');
      const W = c.width, H = c.height, half = ARENA_HALF;
      const toX = x => ((x + half) / (half * 2)) * W;
      const toY = z => ((z + half) / (half * 2)) * H;
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(148,163,184,0.16)'; ctx.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        ctx.beginPath(); ctx.moveTo((W/8)*i, 0); ctx.lineTo((W/8)*i, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, (H/8)*i); ctx.lineTo(W, (H/8)*i); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(249,115,22,0.28)';
      ctx.fillRect(toX(-10), toY(51), toX(10)-toX(-10), toY(65)-toY(51));
      ctx.fillRect(toX(-10), toY(-65), toX(10)-toX(-10), toY(-51)-toY(-65));
      ctx.fillStyle = 'rgba(148,163,184,0.35)';
      obstacles.forEach(o => {
        if (!o.active || o.isWall) return;
        const x0 = toX(o.minX), y0 = toY(o.minZ);
        ctx.fillRect(x0, y0, Math.max(2, toX(o.maxX)-x0), Math.max(2, toY(o.maxZ)-y0));
      });
      actors.forEach(a => {
        if (!a.alive || a.team !== 'A') return;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(toX(a.group.position.x), toY(a.group.position.z), 5, 0, Math.PI*2); ctx.fill();
      });
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(toX(player.pos.x), toY(player.pos.z), 6, 0, Math.PI*2); ctx.fill();
    }
    function toggleFullMap() {
      fullMapOpen = !fullMapOpen;
      const ov = document.getElementById('map-overlay');
      if (ov) ov.classList.toggle('hidden', !fullMapOpen);
      if (fullMapOpen) { mouseDown = false; if (document.pointerLockElement) document.exitPointerLock(); renderFullMap(); }
      else if (appState === 'playing' && !shopOpen) requestLock();
    }
    document.getElementById('gadget-shop')?.addEventListener('click', () => {
      const canShop = (match.buyTimer > 0 || match.shopGraceTimer > 0 || gameMode === 'practice');
      if (shopOpen) setShopOpen(false);
      else if (canShop) setShopOpen(true);
    });
    document.getElementById('gadget-map')?.addEventListener('click', toggleFullMap);
    document.getElementById('btn-close-map')?.addEventListener('click', () => { if (fullMapOpen) toggleFullMap(); });

    function startRound() {
      const slots = getActiveSlots(); appState = 'playing';
      const wKeys = Object.keys(WORLDS);
      selectedWorld = wKeys[Math.floor(Math.random() * wKeys.length)];
      const worldObj = WORLDS.vortex;
      const mapDef = roundMapOrder[(match.round - 1) % roundMapOrder.length] || worldObj.maps[0];
      buildWorldMap(selectedWorld, mapDef);
      scene.background = new THREE.Color(mapDef.sky);
      scene.fog = new THREE.FogExp2(mapDef.fog, 0.0052);
      player.alive = true; player.hp = player.maxHp; player.shield = player.maxShield;
      player.pos.set(0, 1.75, 58); player.vel.set(0, 0, 0); player.yaw = 0; player.pitch = 0; player.roll = 0;
      player.ammo = [slots[0].mag, slots[1].mag, Infinity]; player.reserve = [slots[0].res, slots[1].res, Infinity];
      player.reloading = false; player.healing = false; player.shieldDrinking = false; player.shieldDrinkTimer = 0;
      player.dmgFlash = 0; player.bloodFlash = 0; player.stunTimer = 0; player.bleedTimer = 0; player.bleedTick = 0; player.hitShake = 0; player.flinchPitch = 0; player.flinchRoll = 0;
      player.revivingTarget = null; player.buildMode = false;
      player.crouching = false; player.sliding = false;
      match.roundTimer = STORM_DURATION; match.stormRadius = ARENA_HALF * 1.32;
      match.stormTargetX = (Math.random() - 0.5) * 28; match.stormTargetZ = (Math.random() - 0.5) * 28;
      stormMesh.visible = gameMode !== 'practice';
      const buySecs = match.round === 1 ? 10.0 : 7.0; match.buyTimer = gameMode === 'practice' ? 0 : buySecs; match.shopGraceTimer = 0;
      spawnGates.forEach(g => { g.active = match.buyTimer > 0; g.mesh.visible = match.buyTimer > 0; });
      clearEditableWalls(); spawnActors(); applyWeaponColors(); updateWeaponVisibility(); updateHUD();
      if (match.buyTimer > 0) { setShopOpen(false); showRoundBanner(`R${match.round} • ${mapDef.name.toUpperCase()}`, `${buySecs}s para comprar • [T] Tienda • [M] Mapa`); }
      else { setShopOpen(false); showRoundBanner(`${mapDef.name.toUpperCase()}`, 'Entrenamiento libre • Q, G (arrastra) y Parkour Slide'); setTimeout(hideRoundBanner, 2200); }
    }

    function endRound(winner) {
      if (appState !== 'playing' || gameMode === 'practice') return;
      appState = 'round_end'; match.roundEndDelay = 2.6; setShopOpen(false);
      if (winner === 'A') { match.teamAScore++; match.credits += 950; SFX.roundWin(); showRoundBanner('¡VICTORIA DE RONDA!', 'Siguiente mapa en 2.5s • Sigue moviéndote'); }
      else { match.teamBScore++; match.credits += 650; SFX.roundLose(); showRoundBanner('RONDA PERDIDA', 'Siguiente mapa en 2.5s • Sigue moviéndote'); }
      updateHUD();
    }

    function checkRoundWinner() {
      if (appState !== 'playing' || gameMode === 'practice') return;
      const standA = (player.alive ? 1 : 0) + actors.filter(a => a.team === 'A' && a.alive && !a.downed).length;
      const standB = actors.filter(a => a.team === 'B' && a.alive && !a.downed).length;
      if (standB === 0) {
        // Auto-eliminate any downed enemies when nobody can revive them
        actors.forEach(a => { if (a.team === 'B' && a.alive && a.downed) { a.alive = false; a.group.visible = false; a.deaths = (a.deaths||0)+1; } });
        endRound('A');
      } else if (standA === 0) {
        actors.forEach(a => { if (a.team === 'A' && a.alive && a.downed) { a.alive = false; a.group.visible = false; a.deaths = (a.deaths||0)+1; } });
        endRound('B');
      }
    }

    // =========================================================================
    //  ACTIONS: SHIELD, HEAL, REVIVE (10s), SLIDE + JUMP CANCEL, SHOOT
    // =========================================================================
    function useSpareShield() {
      if ((appState !== 'playing' && appState !== 'round_end') || !player.alive || player.shieldDrinking || player.healing || player.shieldsStock <= 0 || player.shield >= player.maxShield) return;
      player.reloading = false; player.sliding = false; player.sprinting = false; player.ads = false; player.revivingTarget = null;
      player.shieldDrinking = true; player.shieldDrinkTimer = 3.0;
      SFX.init(); SFX.shield(); updateWeaponVisibility();
    }
    function startHeal() {
      if ((appState !== 'playing' && appState !== 'round_end') || !player.alive || player.healing || player.heals <= 0 || player.hp >= player.maxHp) return;
      player.reloading = false; player.sliding = false; player.sprinting = false; player.ads = false; player.revivingTarget = null;
      player.healing = true; player.healTimer = 1.9; SFX.init(); SFX.heal(); updateWeaponVisibility();
    }
    function startReload() {
      const w = getActiveSlots()[player.slot];
      if ((appState !== 'playing' && appState !== 'round_end') || !player.alive || player.reloading || player.healing || w.mag === Infinity) return;
      if (player.ammo[player.slot] >= w.mag || player.reserve[player.slot] <= 0) return;
      player.reloading = true; player.reloadTimer = w.reload; SFX.init(); SFX.reload();
      const activeWid = (player.slot === 0) ? cfg.primaryId : cfg.secondaryId;
      if (activeWid === 'ak47' && ak47ReloadAction && ak47ReloadMixer) {
        ak47ReloadAction.reset();
        ak47ReloadAction.setEffectiveTimeScale(1.4 / Math.max(0.1, w.reload));
        ak47ReloadAction.play();
      } else if (window.VORTEX_WEAPON_MIXERS && window.VORTEX_WEAPON_MIXERS[activeWid]) {
        const mObj = window.VORTEX_WEAPON_MIXERS[activeWid];
        mObj.action.reset();
        mObj.action.setEffectiveTimeScale(1.2 / Math.max(0.1, w.reload));
        mObj.action.play();
      }
      if (typeof syncPrimaryModelState === 'function') syncPrimaryModelState();
      if (typeof syncSecondaryModelState === 'function') syncSecondaryModelState();
    }
    function handleCrouchOrSlide() {
      if ((appState !== 'playing' && appState !== 'round_end') || !player.alive) return;
      if (player.healing || player.shieldDrinking || player.revivingTarget) { player.crouching = !player.crouching; SFX.crouch(); updateHUD(); return; }
      if (player.sprinting && !player.sliding && player.slideCd <= 0 && player.grounded) {
        // Parkour slide locks movement vector — camera can freely turn backward!
        const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)).normalize();
        player.slideDir.copy(fwd); player.sliding = true; player.crouching = false;
        player.slideTimer = 0.78; player.slideCd = 0.95; SFX.init(); SFX.slide();
      } else { player.crouching = !player.crouching; SFX.init(); SFX.crouch(); }
      updateHUD();
    }

    function findDownedAlly() {
      for (const a of actors) {
        if (a.team === 'A' && a.alive && a.downed && player.pos.distanceTo(a.group.position) < 3.6) return a;
      }
      return null;
    }

    function toggleNearestDoorOrRevive() {
      const ally = findDownedAlly();
      if (ally) {
        player.revivingTarget = ally; player.reviveTimer = 0; player.healing = false; player.reloading = false;
        SFX.init(); SFX.heal(); return true;
      }
      for (const d of doors) {
        if (player.pos.distanceTo(d.pos) < 4.5) { d.open = !d.open; d.obs.active = !d.open; SFX.init(); SFX.door(); return true; }
      }
      return false;
    }

    function switchWeapon(idx) {
      if (idx < 0 || idx > 2 || player.healing || player.revivingTarget) return;
      const changed = player.slot !== idx || player.buildMode;
      player.buildMode = false; if (player.editingWall) { const w = player.editingWall; player.editingWall = null; applyWallVisuals(w); }
      player.slot = idx; player.reloading = false; player.inspectTimer = 0; player.ads = false;
      if (changed) { player.switchTimer = 0.28; if (typeof SFX !== 'undefined' && SFX.click) SFX.click(); }
      updateWeaponVisibility();
    }

    const raycaster = new THREE.Raycaster();
    function fireWeapon() {
      if (!player.alive || player.healing || player.shieldDrinking || player.revivingTarget || shopOpen) return;
      if (player.buildMode) { if (player.stairMode) placeEditableStair(); else placeEditableWall(); mouseDown = false; return; }
      if (player.editingWall) { applyDragEditTile(false); return; }

      const w = getActiveSlots()[player.slot];
      if (player.fireCd > 0 || player.reloading || (player.sprinting && player.slot !== 2)) return;
      if (w.mag !== Infinity) { if (player.ammo[player.slot] <= 0) { startReload(); return; } player.ammo[player.slot]--; }
      player.fireCd = w.rate;
      player.recoilOffset = Math.min(0.065, player.recoilOffset + w.recoil * 1.2);
      player.pitch = Math.min(1.22, player.pitch + w.recoil * (player.ads ? 0.38 : 0.72));

      if (player.slot === 2) { SFX.punch(); player.punchSide *= -1; player.punchTimer = 0.22; }
      else if (player.slot === 0) { SFX.shootPri(); priFlash.material.opacity = 0.95; priFlash.scale.setScalar(0.28 + Math.random()*0.09); }
      else { SFX.shootSec(); secFlash.material.opacity = 0.92; secFlash.scale.setScalar(0.22 + Math.random()*0.07); }

      const spreadScale = player.ads ? 0.16 : (player.crouching ? 0.62 : (player.sprinting ? 1.4 : 1.0));
      raycaster.setFromCamera(new THREE.Vector2((Math.random()-0.5)*w.spread*spreadScale, (Math.random()-0.5)*w.spread*spreadScale), camera);
      raycaster.far = w.range;

      const targets = [];
      actors.forEach(a => { if (a.alive && a.team === 'B') targets.push(a.head, a.body); });
      obstacles.forEach(o => {
        if (!o.active) return;
        if (o.isWall && o.wallRef) {
          o.wallRef.tiles.forEach((t, ti) => { if (o.wallRef.mask[ti] && t.visible) targets.push(t); });
        } else {
          targets.push(o.mesh);
        }
      });

      const hits = raycaster.intersectObjects(targets, true);
      const startPt = new THREE.Vector3();
      if (muzzleTips[player.slot]) { vmRoot.updateMatrixWorld(true); muzzleTips[player.slot].getWorldPosition(startPt); }
      else { camera.position.clone().add(new THREE.Vector3(0.2, -0.15, -0.6).applyQuaternion(camera.quaternion)); }
      let endPt = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(Math.min(w.range, 70)));

      if (hits.length > 0) {
        const h = hits[0]; endPt = h.point.clone();
        const actor = h.object.userData.actor;
        const wallObj = h.object.userData.wall;
        if (actor && actor.alive && actor.team === 'B') {
          const isHead = h.object.userData.part === 'head';
          const hitH = h.point.y - actor.group.position.y;
          let dmg;
          if (player.slot === 2) { dmg = w.dmg; }
          else if (isHead) { dmg = 20; }
          else if (hitH < 0.65) { dmg = 8; }      // Patas / Pies
          else if (hitH < 1.12) { dmg = 11; }     // Cadera
          else { dmg = 14; }                      // Pecho (13-15)
          actor.hp -= dmg; actor.hitFlash = 0.16; match.damage = (match.damage || 0) + dmg;
          player.hitmarkerTimer = 0.14;
          document.getElementById('hitmarker').classList.toggle('headshot', isHead && player.slot !== 2);
          SFX.hit(isHead && player.slot !== 2);
          spawnDmgNumber(h.point, dmg, isHead && player.slot !== 2);
          spawnParticles(h.point, isHead ? 0xef4444 : 0xfacc15, isHead ? 9 : 4);

          if (actor.hp <= 0) {
            if (!actor.downed && gameMode !== 'practice') {
              // Knock / Down enemy (can be revived by their team!)
              actor.downed = true; actor.hp = 100; actor.reviveRing.visible = true;
              actor.group.rotation.x = 0.85; actor.group.position.y = -0.35;
              pushKillFeed(cfg.name, actor.name, true);
              flashSkull('DERRIBADO');
              checkRoundWinner();
            } else {
              // Full Elimination
              actor.alive = false; actor.group.visible = false;
              match.kills++; match.credits += 250; if (isHead && player.slot !== 2) match.headshots++;
              cfg.totalKills++; saveCfg(); SFX.kill();
              pushKillFeed(cfg.name, actor.name, false);
              flashSkull(isHead && player.slot !== 2 ? 'HEADSHOT' : 'ELIMINADO');
              spawnParticles(actor.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xe11d48, 14);
              if (gameMode === 'practice') {
                setTimeout(() => {
                  if (appState === 'playing' && gameMode === 'practice') {
                    actor.alive = true; actor.downed = false; actor.hp = actor.maxHp; actor.group.visible = true;
                    actor.group.rotation.x = 0; actor.group.position.set((Math.random()-0.5)*46, 0, -10 - Math.random()*24);
                  }
                }, 1100);
              } else checkRoundWinner();
            }
          }
        } else if (wallObj) {
          damageWall(wallObj, w.dmg, h.point);
        } else spawnParticles(h.point, 0xd1d5db, 4);
      }
      if (player.slot !== 2) addTracer(startPt, endPt, player.slot === 0 ? 0xfde047 : 0x38bdf8);
      updateHUD();
    }

    function applyAimAssist(dt) {
      const ch = document.getElementById('crosshair');
      const activeInput = mouseDown || mouseMovePulse > 0;
      if (!cfg.aimAssist || cfg.aimAssistStrength <= 0 || !player.alive || player.healing || player.buildMode || player.editingWall || !activeInput || shopOpen) {
        ch.classList.remove('assist-lock'); return;
      }
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      let bestA = 0.11, bestPos = null;
      const wallMeshes = obstacles.filter(o => o.active).map(o => o.mesh);
      for (const a of actors) {
        if (!a.alive || a.team !== 'B' || a.downed) continue;
        const tgt = a.group.position.clone().add(new THREE.Vector3(0, 1.35, 0));
        const toE = tgt.clone().sub(camera.position), dist = toE.length();
        if (dist > 48) continue;
        const dir = toE.clone().normalize(), ang = Math.acos(Math.max(-1, Math.min(1, fwd.dot(dir))));
        if (ang >= bestA) continue;
        raycaster.set(camera.position, dir); raycaster.far = dist - 0.6;
        if (raycaster.intersectObjects(wallMeshes, true).length === 0) { bestA = ang; bestPos = tgt; }
      }
      if (bestPos) {
        ch.classList.add('assist-lock');
        const dir = bestPos.sub(camera.position).normalize();
        const ty = Math.atan2(-dir.x, -dir.z), tp = Math.asin(Math.max(-1, Math.min(1, dir.y)));
        let dy = ty - player.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
        const pull = (cfg.aimAssistStrength / 100) * dt * (mouseDown ? 3.0 : 1.4);
        player.yaw += dy * Math.min(0.15, pull);
        if (Math.abs(tp - player.pitch) < 0.06) player.pitch += (tp - player.pitch) * Math.min(0.09, pull * 0.45);
      } else ch.classList.remove('assist-lock');
    }

    // =========================================================================
    //  MINIMAP, HUD, ARMORY & SETTINGS
    // =========================================================================
    const mmCanvas = document.getElementById('minimap-canvas'), mmCtx = mmCanvas.getContext('2d');
    function drawMinimap() {
      if (!cfg.showMinimap) return;
      const w = mmCanvas.width, h = mmCanvas.height;
      mmCtx.clearRect(0, 0, w, h); mmCtx.fillStyle = 'rgba(24,28,33,0.86)'; mmCtx.fillRect(0, 0, w, h);
      const scale = w / (ARENA_HALF * 2), toMM = (x, z) => [(x + ARENA_HALF) * scale, (z + ARENA_HALF) * scale];
      obstacles.forEach(o => {
        if (!o.active || (o.minX < -ARENA_HALF + 1 && o.maxX > ARENA_HALF - 1)) return;
        const [x1, z1] = toMM(o.minX, o.minZ);
        mmCtx.fillStyle = o.isWall ? '#38bdf8' : 'rgba(226,232,240,0.42)';
        mmCtx.fillRect(x1, z1, Math.max(2, (o.maxX - o.minX) * scale), Math.max(2, (o.maxZ - o.minZ) * scale));
      });
      actors.forEach(a => {
        if (!a.alive) return;
        const [ax, az] = toMM(a.group.position.x, a.group.position.z);
        mmCtx.fillStyle = a.downed ? '#f59e0b' : (a.team === 'A' ? '#38bdf8' : '#f43f5e');
        mmCtx.beginPath(); mmCtx.arc(ax, az, 2.8, 0, Math.PI * 2); mmCtx.fill();
      });
      if (gameMode !== 'practice' && match.stormRadius > 0) {
        const [sx, sz] = toMM(stormMesh.position.x, stormMesh.position.z);
        mmCtx.strokeStyle = 'rgba(192,132,252,0.9)'; mmCtx.lineWidth = 1.6;
        mmCtx.beginPath(); mmCtx.arc(sx, sz, Math.max(2, match.stormRadius * scale), 0, Math.PI * 2); mmCtx.stroke();
      }
      if (player.alive) {
        const [px, pz] = toMM(player.pos.x, player.pos.z);
        mmCtx.save(); mmCtx.translate(px, pz); mmCtx.rotate(-player.yaw);
        mmCtx.fillStyle = '#f97316'; mmCtx.beginPath(); mmCtx.moveTo(0, -5); mmCtx.lineTo(3.8, 3.8); mmCtx.lineTo(-3.8, 3.8); mmCtx.closePath(); mmCtx.fill(); mmCtx.restore();
      }
    }

    function renderScoreboard() {
      const mNames = { '1v1':'1v1 Clásico', '1v1_ranked':'1v1 Ranked', '4v4':'4v4 Clásico', 'ranked':'5v5 Ranked', 'practice':'Entrenamiento' };
      document.getElementById('sb-mode-lbl').textContent = mNames[gameMode] || gameMode;
      const rowHTML = (p, isMe) => `<div class="grid grid-cols-12 items-center px-2 py-1.5 rounded-sm text-xs ${isMe ? 'bg-amber-500/20 border border-amber-400/50 text-amber-200 font-bold' : 'bg-slate-900/60 text-slate-200'}"><span class="col-span-6 truncate">${p.name}${isMe ? ' (TÚ)' : ''}</span><span class="col-span-2 text-center font-display font-bold">${p.kills||0}</span><span class="col-span-2 text-center text-slate-400">${p.deaths||0}</span><span class="col-span-2 text-right font-display text-emerald-300">${Math.round(p.damage||0)}</span></div>`;
      const teamA = [{ name: cfg.name, kills: match.kills, deaths: match.deaths || 0, damage: match.damage || 0, me: true }]
        .concat(actors.filter(a => a.team === 'A').map(a => ({ name: a.name, kills: a.kills||0, deaths: a.deaths||0, damage: a.damage||0, me: false })))
        .sort((x, y) => y.kills - x.kills || y.damage - x.damage);
      const teamB = actors.filter(a => a.team === 'B').map(a => ({ name: a.name, kills: a.kills||0, deaths: a.deaths||0, damage: a.damage||0, me: false }))
        .sort((x, y) => y.kills - x.kills || y.damage - x.damage);
      document.getElementById('sb-team-a').innerHTML = teamA.map(p => rowHTML(p, p.me)).join('');
      document.getElementById('sb-team-b').innerHTML = teamB.map(p => rowHTML(p, false)).join('');
    }

    function updateHUD() {
      const slots = getActiveSlots(), w = slots[player.slot];
      document.getElementById('hud-hp-val').textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;
      document.getElementById('hud-hp-bar').style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
      document.getElementById('hud-shield-val').textContent = `${Math.ceil(player.shield)} / ${player.maxShield}`;
      document.getElementById('hud-shield-bar').style.width = `${Math.max(0, (player.shield / player.maxShield) * 100)}%`;
      document.getElementById('hud-weapon-name').textContent = player.buildMode ? 'MURO [Q]' : (player.editingWall ? 'EDITANDO' : w.name);
      document.getElementById('hud-ammo').textContent = w.mag === Infinity ? '∞' : player.ammo[player.slot];
      document.getElementById('hud-ammo-max').textContent = w.mag === Infinity ? '' : `/ ${player.reserve[player.slot]}`;
      document.getElementById('hud-walls').textContent = player.walls;
      const stEl = document.getElementById('hud-stairs'); if (stEl) stEl.textContent = player.stairs;
      document.getElementById('hud-heals').textContent = player.heals;
      document.getElementById('hud-shields-stock').textContent = player.shieldsStock;
      document.getElementById('hud-credits').textContent = '$' + match.credits;
      document.getElementById('hud-kills').textContent = match.kills;
      document.getElementById('hud-stance').textContent = player.revivingTarget ? 'REVIVE' : (player.editingWall ? 'EDIT [G]' : (player.buildMode ? 'BUILD' : (player.healing ? 'CURA' : (player.sliding ? 'SLIDE' : (player.crouching ? 'AGACH.' : (player.sprinting ? 'CORRE' : 'DE PIE'))))));
      document.getElementById('score-team-a').textContent = match.teamAScore;
      document.getElementById('score-team-b').textContent = match.teamBScore;
      document.getElementById('hud-round-label').textContent = gameMode === 'practice' ? 'PRÁCTICA' : (match.buyTimer > 0 ? 'COMPRA' : `R${match.round} / FT${WIN_ROUNDS}`);
      if (gameMode === 'practice') document.getElementById('hud-timer').textContent = 'LIBRE';
      else if (match.buyTimer > 0) document.getElementById('hud-timer').textContent = `${Math.ceil(match.buyTimer)}s`;
      else document.getElementById('hud-timer').textContent = `ZONA ${Math.ceil(match.stormRadius)}m`;
      const totalDots = (gameMode === '1v1' || gameMode === '1v1_ranked') ? 1 : 5;
      const aliveA = (player.alive ? 1 : 0) + actors.filter(a => a.team === 'A' && a.alive && !a.downed).length;
      const aliveB = actors.filter(a => a.team === 'B' && a.alive && !a.downed).length;
      const mkDots = (n, col) => Array.from({ length: totalDots }, (_, i) => `<span class="w-2.5 h-2.5 rounded-full ${i < n ? col : 'bg-slate-600'}"></span>`).join('');
      document.getElementById('team-a-dots').innerHTML = mkDots(aliveA, 'bg-sky-400');
      document.getElementById('team-b-dots').innerHTML = mkDots(aliveB, 'bg-rose-400');
      [0,1,2].forEach(i => document.getElementById(`slot-${i}`)?.classList.toggle('active', i === player.slot && !player.buildMode));
      const rk = getRank(cfg.rp);
      setRankBadgeVisual(document.getElementById('rank-badge-top'), rk, 'w-full h-full object-contain');
      document.getElementById('lobby-rank-name').textContent = rk.name;
      const rIdx = RANKS.indexOf(rk), nextR = RANKS[Math.min(RANKS.length - 1, rIdx + 1)];
      const curSpan = Math.max(1, nextR.min - rk.min);
      const pctR = nextR === rk ? 100 : Math.min(100, Math.round(((cfg.rp - rk.min) / curSpan) * 100));
      const rIco = document.getElementById('lobby-rank-icon'); if (rIco) setRankBadgeVisual(rIco, rk, 'w-full h-full object-contain');
      const rTit = document.getElementById('lobby-rank-title'); if (rTit) rTit.textContent = rk.name;
      const rCur = document.getElementById('lobby-rp-card'); if (rCur) rCur.textContent = cfg.rp;
      const rNxt = document.getElementById('lobby-rp-next'); if (rNxt) rNxt.textContent = nextR.min;
      const rBar = document.getElementById('lobby-rp-bar'); if (rBar) rBar.style.width = pctR + '%';
      const st = cfg.winStreak || 0;
      const stBadge = document.getElementById('lobby-streak-badge');
      if (stBadge) { stBadge.classList.toggle('hidden', st < 2); stBadge.textContent = `🔥 RACHA x${st}`; }
      const stNum = document.getElementById('lobby-streak-num'); if (stNum) stNum.textContent = st;
      const sln = document.getElementById('squad-leader-name'); if (sln) sln.textContent = cfg.name;
      document.getElementById('lobby-rp').textContent = cfg.rp;
      document.getElementById('lobby-wins').textContent = cfg.wins;
      document.getElementById('lobby-kills').textContent = cfg.totalKills;
    }

    function weaponSvg(id, accent) {
      const a = accent || '#f59e0b';
      if (typeof CUSTOM_WEAPON_ICONS !== 'undefined' && CUSTOM_WEAPON_ICONS[id]) {
        return `<img src="${CUSTOM_WEAPON_ICONS[id]}" alt="${id}" class="w-full h-11 object-contain mb-1.5 drop-shadow"/>`;
      }
      if (id === 'ak47' || id === 'scarh') {
        return `<svg viewBox="0 0 110 34" class="w-full h-9 mb-1.5"><path d="M8 21 L22 14 L76 14 L82 11 L104 11 L104 15 L84 15 L82 19 L58 19 L54 30 L47 29 L50 19 L34 19 L28 28 L22 27 L25 19 L8 25 Z" fill="#cbd5e1"/><rect x="40" y="13" width="18" height="4" fill="${a}"/><rect x="8" y="21" width="14" height="5" fill="#92400e"/></svg>`;
      }
      if (id === 'm4a1' || id === 'auga3') {
        return `<svg viewBox="0 0 110 34" class="w-full h-9 mb-1.5"><path d="M10 17 L28 13 L74 13 L78 10 L103 10 L103 14 L80 14 L76 18 L56 18 L54 29 L48 29 L49 18 L34 18 L29 27 L24 27 L26 18 L10 21 Z" fill="#e2e8f0"/><rect x="38" y="11" width="22" height="3" fill="${a}"/><rect x="74" y="13" width="14" height="5" fill="#475569"/></svg>`;
      }
      return `<svg viewBox="0 0 110 34" class="w-full h-9 mb-1.5"><path d="M18 16 L32 12 L74 12 L92 14 L92 18 L74 19 L56 19 L54 30 L48 30 L49 19 L36 19 L31 28 L25 27 L27 19 L18 20 Z" fill="#bae6fd"/><rect x="36" y="12" width="18" height="3" fill="${a}"/></svg>`;
    }
    function weaponIconHtml(id, accent) {
      const meta = window.VORTEX_ASSETS && window.VORTEX_ASSETS.weapons && window.VORTEX_ASSETS.weapons[id];
      if (meta && meta.icon) {
        return `<div class="w-full h-14 rounded bg-slate-950/75 border border-slate-700/60 flex items-center justify-center mb-2 overflow-hidden p-1"><img src="./assets/ui/${meta.icon}" alt="${id}" class="max-h-full max-w-full object-contain" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" /><div style="display:none;width:100%">${weaponSvg(id, accent)}</div></div>`;
      }
      return weaponSvg(id, accent);
    }
    function renderArmoryGrids() {
      const pGrid = document.getElementById('primary-grid');
      pGrid.innerHTML = Object.values(PRIMARIES).map(w => `<div class="p-3 rounded-md border-2 transition ${cfg.primaryId === w.id ? 'border-orange-500 bg-orange-500/15 shadow-lg shadow-orange-500/10' : 'border-slate-700 bg-slate-900/65 hover:border-slate-500'} flex flex-col"><button data-pid="${w.id}" class="pri-btn text-left cursor-pointer">${weaponIconHtml(w.id, '#f59e0b')}<div class="flex items-center justify-between gap-1"><div class="font-display font-bold text-sm text-white">${w.name}</div><span class="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[8px] font-bold uppercase">Desbloqueada</span></div><div class="text-[10px] text-slate-300 mt-0.5">${w.desc}</div><div class="flex gap-1.5 mt-1.5 text-[9px] text-slate-200"><span class="px-1.5 py-0.5 rounded bg-slate-800/90">DMG ${w.dmg}</span><span class="px-1.5 py-0.5 rounded bg-slate-800/90">HS ${w.hsDmg}</span><span class="px-1.5 py-0.5 rounded bg-slate-800/90">${w.mag}b</span></div></button><button data-editwpn="${w.id}" data-wcat="primary" class="edit-wpn-btn mt-2 py-1 rounded bg-slate-800 hover:bg-sky-700 text-[9px] font-bold text-sky-200 cursor-pointer">Editar arma</button></div>`).join('');
      pGrid.querySelectorAll('.pri-btn').forEach(b => b.addEventListener('click', () => { cfg.primaryId = b.dataset.pid; saveCfg(); applyWeaponColors(); renderArmoryGrids(); SFX.init(); SFX.click(); }));
      const sGrid = document.getElementById('secondary-grid');
      sGrid.innerHTML = Object.values(SECONDARIES).map(w => `<div class="p-3 rounded-md border-2 transition ${cfg.secondaryId === w.id ? 'border-sky-400 bg-sky-500/15 shadow-lg shadow-sky-500/10' : 'border-slate-700 bg-slate-900/65 hover:border-slate-500'} flex flex-col"><button data-sid="${w.id}" class="sec-btn text-left cursor-pointer">${weaponIconHtml(w.id, '#38bdf8')}<div class="flex items-center justify-between gap-1"><div class="font-display font-bold text-sm text-white">${w.name}</div><span class="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[8px] font-bold uppercase">Desbloqueada</span></div><div class="text-[10px] text-slate-300 mt-0.5">${w.desc}</div><div class="flex gap-1.5 mt-1.5 text-[9px] text-slate-200"><span class="px-1.5 py-0.5 rounded bg-slate-800/90">DMG ${w.dmg}</span><span class="px-1.5 py-0.5 rounded bg-slate-800/90">HS ${w.hsDmg}</span><span class="px-1.5 py-0.5 rounded bg-slate-800/90">${w.mag}b</span></div></button><button data-editwpn="${w.id}" data-wcat="secondary" class="edit-wpn-btn mt-2 py-1 rounded bg-slate-800 hover:bg-sky-700 text-[9px] font-bold text-sky-200 cursor-pointer">Editar arma</button></div>`).join('');
      sGrid.querySelectorAll('.sec-btn').forEach(b => b.addEventListener('click', () => { cfg.secondaryId = b.dataset.sid; saveCfg(); applyWeaponColors(); renderArmoryGrids(); SFX.init(); SFX.click(); }));
      document.querySelectorAll('.edit-wpn-btn').forEach(b => b.addEventListener('click', () => {
        const w = (b.dataset.wcat === 'primary' ? PRIMARIES : SECONDARIES)[b.dataset.editwpn];
        if (!w) return;
        if (!window._editorMode) toggleEditorMode();
        setEditorScreen('map');
        switchStudioTab('models');
        document.getElementById('ed-wpn-name').value = w.name;
        document.getElementById('ed-wpn-dmg').value = w.dmg;
        document.getElementById('ed-wpn-hs').value = w.hsDmg;
        document.getElementById('ed-wpn-mag').value = w.mag;
        document.getElementById('ed-wpn-cat').value = b.dataset.wcat;
        setEditorStatus(`Editando arma: ${w.name}`);
      }));
      syncColorPickers();
    }
    function syncColorPickers() {
      const col = custTarget === 'pri' ? cfg.priColors : cfg.secColors;
      document.getElementById('pick-body').value = col.body; document.getElementById('pick-trim').value = col.trim; document.getElementById('pick-accent').value = col.accent;
      document.getElementById('cust-target-pri').className = custTarget === 'pri' ? 'px-2.5 py-1 text-[11px] font-bold rounded-sm bg-orange-500 text-white cursor-pointer' : 'px-2.5 py-1 text-[11px] font-bold rounded-sm bg-slate-700 text-slate-200 cursor-pointer';
      document.getElementById('cust-target-sec').className = custTarget === 'sec' ? 'px-2.5 py-1 text-[11px] font-bold rounded-sm bg-sky-500 text-white cursor-pointer' : 'px-2.5 py-1 text-[11px] font-bold rounded-sm bg-slate-700 text-slate-200 cursor-pointer';
    }
    ['body','trim','accent'].forEach(k => document.getElementById('pick-' + k).addEventListener('input', e => { (custTarget === 'pri' ? cfg.priColors : cfg.secColors)[k] = e.target.value; applyWeaponColors(); saveCfg(); }));
    document.getElementById('cust-target-pri').addEventListener('click', () => { custTarget = 'pri'; syncColorPickers(); });
    document.getElementById('cust-target-sec').addEventListener('click', () => { custTarget = 'sec'; syncColorPickers(); });
    document.querySelectorAll('.preset-btn').forEach(btn => btn.addEventListener('click', () => { const p = SKIN_PRESETS[btn.dataset.preset]; if (!p) return; Object.assign(custTarget === 'pri' ? cfg.priColors : cfg.secColors, p); syncColorPickers(); applyWeaponColors(); saveCfg(); SFX.init(); SFX.click(); }));
    function applyHudPreferences() {
      document.getElementById('hud-scaler').style.transform = `scale(${cfg.hudScale})`;
      document.documentElement.style.setProperty('--hud-opacity', String(cfg.hudOpacity));
      document.getElementById('minimap-wrap').style.display = cfg.showMinimap ? '' : 'none';
    }
    function renderKeybinds() {
      const labels = { slide:'Slide / Agach.', wall:'Muro [Q]', stair:'Escalera [X]', heal:'Curación [E]', reload:'Recargar [R]', edit:'Editar Muro [F]', door:'Abrir Puerta [G]', revive:'Revivir [H]', inspect:'Inspeccionar [Z]' };
      const grid = document.getElementById('keybind-grid');
      grid.innerHTML = Object.keys(labels).map(a => `<button data-action="${a}" class="rebind-btn bg-slate-900/75 border border-slate-600 hover:border-orange-500 rounded-sm p-2 text-left cursor-pointer"><div class="text-[10px] text-slate-400 font-semibold">${labels[a]}</div><div class="font-display font-bold text-sm text-white mt-0.5">${rebindingKey === a ? 'PRESIONA...' : fmtKey(cfg.keys[a])}</div></button>`).join('');
      grid.querySelectorAll('.rebind-btn').forEach(b => b.addEventListener('click', () => { rebindingKey = b.dataset.action; renderKeybinds(); }));
    }
    function openSettings() {
      SFX.init(); SFX.click();
      document.getElementById('set-sens').value = cfg.sens; document.getElementById('set-sens-val').textContent = cfg.sens.toFixed(1);
      document.getElementById('set-vol').value = cfg.volume; document.getElementById('set-vol-val').textContent = Math.round(cfg.volume * 100) + '%';
      document.getElementById('set-aim-assist').checked = cfg.aimAssist;
      document.getElementById('set-aa-strength').value = cfg.aimAssistStrength; document.getElementById('set-aa-val').textContent = cfg.aimAssistStrength + '%';
      document.getElementById('set-hud-scale').value = cfg.hudScale; document.getElementById('set-hud-scale-val').textContent = Math.round(cfg.hudScale * 100) + '%';
      document.getElementById('set-hud-op').value = cfg.hudOpacity; document.getElementById('set-hud-op-val').textContent = Math.round(cfg.hudOpacity * 100) + '%';
      document.getElementById('set-minimap').checked = cfg.showMinimap;
      renderKeybinds(); document.getElementById('settings-modal').classList.remove('hidden');
    }
    function closeSettings() { rebindingKey = null; saveCfg(); applyHudPreferences(); document.getElementById('settings-modal').classList.add('hidden'); }
    function showMatchModal(title, sub, showResume, isEnd = false, won = false, rpDelta = 0, goldDelta = 0) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-title').className = 'font-display font-bold italic text-4xl uppercase tracking-wide ' + (isEnd ? (won ? 'text-amber-300' : 'text-rose-400') : 'text-white');
      document.getElementById('modal-sub').textContent = sub;
      document.getElementById('modal-badge').classList.toggle('hidden', !isEnd);
      const rpBox = document.getElementById('rp-delta-box');
      if (isEnd && (gameMode === 'ranked' || gameMode === '1v1_ranked')) { const rk = getRank(cfg.rp); const goldTxt = goldDelta > 0 ? ` • +${goldDelta} Oro` : ''; rpBox.textContent = `${rpDelta>=0?'+':''}${rpDelta} RP${goldTxt} • ${rk.name} (${cfg.rp} RP)`; rpBox.classList.remove('hidden'); } else rpBox.classList.add('hidden');
      document.getElementById('mod-score-a').textContent = match.teamAScore; document.getElementById('mod-score-b').textContent = match.teamBScore;
      document.getElementById('mod-kills').textContent = match.kills; document.getElementById('mod-hs').textContent = match.headshots;
      document.getElementById('resume-btn').style.display = showResume ? 'block' : 'none';
      document.getElementById('pause-modal').classList.remove('hidden');
    }
    function requestLock() { try { if (canvas.requestPointerLock && !shopOpen) canvas.requestPointerLock(); } catch (_) {} }
    function cancelMatchmaking() {
      if (mmInterval) { clearInterval(mmInterval); mmInterval = null; }
      if (loadInterval) { clearInterval(loadInterval); loadInterval = null; }
      document.getElementById('matchmaking-overlay').classList.add('hidden');
      document.getElementById('loading-overlay').classList.add('hidden');
      document.getElementById('lobby-overlay').classList.remove('hidden');
      appState = 'lobby';
    }

    function launchLoadingScreen() {
      const worldObj = WORLDS.vortex;
      const firstMap = roundMapOrder[0] || worldObj.maps[0];
      document.getElementById('matchmaking-overlay').classList.add('hidden');
      document.getElementById('loading-overlay').classList.remove('hidden');
      document.getElementById('load-world-pill').textContent = `MUNDO: ${worldObj.name}`;
      document.getElementById('load-map-name').textContent = firstMap.name;
      document.getElementById('load-map-desc').textContent = firstMap.desc;
      WORLDS.vortex.maps.forEach((m, idx) => {
        const el = document.getElementById('load-card-' + idx);
        if (!el) return;
        const act = m.id === firstMap.id;
        el.classList.toggle('border-sky-400', act);
        el.classList.toggle('bg-sky-500/20', act);
      });
      const tips = [
        'Tip: Mantén Click Izq. en modo [G] y arrastra para cortar muros al instante.',
        'Tip: El escudo [4] tarda 3s en beberse. ¡Cúbrete detrás de un muro [Q]!',
        'Tip: Cada ronda carga un mapa diferente del mundo elegido.',
        'Tip: Al deslizar [C] puedes girar la cámara atrás y cancelar con Espacio.'
      ];
      document.getElementById('load-tip').textContent = tips[Math.floor(Math.random() * tips.length)];
      let pct = 0;
      document.getElementById('load-bar-fill').style.width = '0%';
      document.getElementById('load-pct').textContent = '0%';
      if (loadInterval) clearInterval(loadInterval);
      loadInterval = setInterval(() => {
        pct = Math.min(100, pct + 8 + Math.random() * 11);
        document.getElementById('load-bar-fill').style.width = Math.round(pct) + '%';
        document.getElementById('load-pct').textContent = Math.round(pct) + '%';
        if (pct >= 100) {
          clearInterval(loadInterval); loadInterval = null;
          setTimeout(() => {
            document.getElementById('loading-overlay').classList.add('hidden');
            document.getElementById('hud').classList.remove('hidden');
            document.getElementById('crosshair').classList.remove('hidden');
            document.getElementById('kill-feed').innerHTML = '';
            applyHudPreferences(); startRound();
          }, 260);
        }
      }, 110);
    }

    function startMatch() {
      SFX.init(); SFX.click(); cfg.name = document.getElementById('player-name').value.trim() || 'XESS20'; saveCfg();
      const worldObj = WORLDS.vortex;
      roundMapOrder = shuffleArr(worldObj.maps);
      match = { teamAScore:0, teamBScore:0, round:1, roundTimer:STORM_DURATION, stormRadius:ARENA_HALF*1.32, stormTargetX:0, stormTargetZ:0, buyTimer:0, shopGraceTimer:0, roundEndDelay:0, kills:0, deaths:0, damage:0, headshots:0, credits:600 };
      player.shieldsStock = 1; player.heals = 1; player.walls = 4; player.stairs = 4;
      document.getElementById('lobby-overlay').classList.add('hidden');
      document.getElementById('pause-modal').classList.add('hidden');

      if (gameMode === 'practice') { launchLoadingScreen(); return; }

      // Matchmaking overlay: Buscando jugadores
      const totalPlayers = (gameMode === '1v1' || gameMode === '1v1_ranked') ? 2 : 10;
      let found = 1;
      document.getElementById('matchmaking-overlay').classList.remove('hidden');
      document.getElementById('mm-title').textContent = 'Buscando partida...';
      document.getElementById('mm-sub').textContent = 'Buscando jugadores disponibles';
      document.getElementById('mm-world-tag').textContent = `MUNDO: ${worldObj.name}`;
      document.getElementById('mm-players-count').textContent = `${found} / ${totalPlayers}`;
      const slotsEl = document.getElementById('mm-slots');
      const renderSlots = () => {
        let out = '';
        for (let i = 0; i < totalPlayers; i++) {
          const filled = i < found;
          const isMe = i === 0;
          out += `<div class="h-9 rounded-sm flex items-center justify-center font-display font-bold text-[10px] border ${filled ? (isMe ? 'border-amber-400 bg-amber-500/25 text-amber-200' : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200') : 'border-slate-600/50 bg-slate-900/50 text-slate-500'}">${filled ? (isMe ? 'TÚ' : 'OK') : '...'}</div>`;
        }
        slotsEl.innerHTML = out;
      };
      renderSlots();
      if (mmInterval) clearInterval(mmInterval);
      mmInterval = setInterval(() => {
        found = Math.min(totalPlayers, found + (Math.random() > 0.45 ? 2 : 1));
        document.getElementById('mm-players-count').textContent = `${found} / ${totalPlayers}`;
        renderSlots();
        SFX.click();
        if (found >= totalPlayers) {
          clearInterval(mmInterval); mmInterval = null;
          document.getElementById('mm-title').textContent = '¡Partida encontrada!';
          document.getElementById('mm-sub').textContent = 'Entrando al mapa...';
          setTimeout(launchLoadingScreen, 550);
        }
      }, 360);
    }
    function backToLobby() {
      appState = 'lobby'; mouseDown = false; setShopOpen(false); hideRoundBanner();
      if (document.pointerLockElement) document.exitPointerLock();
      document.getElementById('pause-modal').classList.add('hidden');
      document.getElementById('hud').classList.add('hidden');
      document.getElementById('crosshair').classList.add('hidden');
      document.getElementById('lobby-overlay').classList.remove('hidden');
      cancelMatchmaking();
      stormMesh.visible = false; document.getElementById('storm-vignette').style.opacity = '0';
      vmRoot.visible = false; healGroup.visible = false; shieldDrinkGroup.visible = false; ghostWall.visible = false; ghostStair.visible = false;
      weaponModels.forEach(m => m.visible = false);
      while (actors.length) scene.remove(actors.pop().group);
      clearEditableWalls(); spawnGates.forEach(g => { g.active = false; g.mesh.visible = false; });
      updateHUD();
    }

    // Shop buttons
    document.getElementById('close-shop').addEventListener('click', () => setShopOpen(false));
    document.getElementById('open-shop-hud').addEventListener('click', () => setShopOpen(!shopOpen));
    function flashShopBuy(btnId, msg) {
      const btn = document.getElementById(btnId);
      if (btn) { btn.classList.remove('buy-pop'); void btn.offsetWidth; btn.classList.add('buy-pop'); }
      const t = document.getElementById('shop-toast');
      if (t) { t.textContent = '✓ ' + msg; t.classList.remove('hidden'); setTimeout(() => t.classList.add('hidden'), 1400); }
    }
    document.getElementById('buy-shield').addEventListener('click', () => { if (match.credits>=300 && player.shieldsStock<player.maxShieldsStock) { match.credits-=300; player.shieldsStock++; SFX.shield(); updateShopUI(); updateHUD(); flashShopBuy('buy-shield', '+1 ESCUDO COMPRADO'); } });
    document.getElementById('buy-heal').addEventListener('click', () => { if (match.credits>=350 && player.heals<player.maxHeals) { match.credits-=350; player.heals++; SFX.heal(); updateShopUI(); updateHUD(); flashShopBuy('buy-heal', '+1 BOTIQUÍN COMPRADO'); } });
    document.getElementById('buy-wall').addEventListener('click', () => { if (match.credits>=200 && player.walls<player.maxWalls) { match.credits-=200; player.walls++; SFX.barrier(); updateShopUI(); updateHUD(); flashShopBuy('buy-wall', '+1 MURO COMPRADO'); } });
    document.getElementById('buy-stair').addEventListener('click', () => { if (match.credits>=150 && player.stairs<player.maxStairs) { match.credits-=150; player.stairs++; SFX.barrier(); updateShopUI(); updateHUD(); flashShopBuy('buy-stair', '+1 ESCALERA COMPRADA'); } });

    // UI tabs & settings
    function applySkinVisuals() {
      const skin = cfg.skinId || 'baki';
      const palettes = {
        baki:     { skin: 0xdba886, sleeve: 0x213a63, glove: 0x2d3748, cuff: 0xf97316 },
        misa:     { skin: 0xfbe3d0, sleeve: 0x18181b, glove: 0x9f1239, cuff: 0xf43f5e },
        tactical: { skin: 0xd69b75, sleeve: 0x1f3557, glove: 0x232934, cuff: 0xf97316 }
      };
      const pal = palettes[skin] || palettes.baki;
      if (typeof buildHero3D === 'function') buildHero3D(skin);
      skinMat.color.setHex(pal.skin);
      sleeveMat.color.setHex(pal.sleeve);
      gloveMat.color.setHex(pal.glove);
      cuffMat.color.setHex(pal.cuff);
      if (sleeveMat.map) { sleeveMat.map = null; sleeveMat.needsUpdate = true; }
      ['baki','misa','tactical'].forEach(k => {
        const el = document.getElementById('skin-' + k);
        const lbl = document.getElementById('skin-lbl-' + k);
        if (el) el.classList.toggle('border-amber-400', k === skin);
        if (el) el.classList.toggle('border-2', k === skin);
        if (lbl) lbl.textContent = k === skin ? 'EQUIPADA' : 'EQUIPAR';
      });
    }
    window.setSkinArmColors = function(sleeveCol, cuffCol, gloveCol, skinCol, sleeveTexUrl) {
      if (sleeveCol != null) sleeveMat.color.set(sleeveCol);
      if (cuffCol != null) cuffMat.color.set(cuffCol);
      if (gloveCol != null) gloveMat.color.set(gloveCol);
      if (skinCol != null) skinMat.color.set(skinCol);
      if (sleeveTexUrl && typeof THREE.TextureLoader === 'function') {
        new THREE.TextureLoader().load(sleeveTexUrl, tex => {
          tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
          sleeveMat.map = tex; sleeveMat.needsUpdate = true;
        });
      }
    };
    function selectSkin(sk) { cfg.skinId = sk; saveCfg(); applySkinVisuals(); SFX.init(); SFX.click(); }
    function updateGoldUI() {
      const g = Math.max(0, Math.floor(cfg.gold || 0));
      const lv = document.getElementById('lobby-gold-val'); if (lv) lv.textContent = g;
      const sv = document.getElementById('shop-gold-val'); if (sv) sv.textContent = g;
    }
    function setTab(t) {
      SFX.init(); SFX.click();
      document.getElementById('tab-play').classList.toggle('active', t === 'play');
      document.getElementById('tab-armory').classList.toggle('active', t === 'armory');
      document.getElementById('tab-inventory').classList.toggle('active', t === 'inventory');
      const ts = document.getElementById('tab-shop'); if (ts) ts.classList.toggle('active', t === 'shop');
      document.getElementById('view-play').classList.toggle('hidden', t !== 'play');
      document.getElementById('view-armory').classList.toggle('hidden', t !== 'armory');
      document.getElementById('view-inventory').classList.toggle('hidden', t !== 'inventory');
      const vs = document.getElementById('view-gold-shop'); if (vs) vs.classList.toggle('hidden', t !== 'shop');
      const vm = document.getElementById('view-missions'); if (vm) vm.classList.toggle('hidden', t !== 'missions');
      const vp = document.getElementById('view-pass'); if (vp) vp.classList.toggle('hidden', t !== 'pass');
      if (t === 'armory') renderArmoryGrids();
      if (t === 'inventory') applySkinVisuals();
      if (t === 'shop') updateGoldUI();
      if (t === 'missions' && typeof renderMissions === 'function') renderMissions();
      if (t === 'pass' && typeof renderBattlePass === 'function') renderBattlePass();
    }
    document.getElementById('tab-play').addEventListener('click', () => setTab('play'));
    // Wire left lobby sidebar buttons (Principal / Tienda / Misiones / Pase de Batalla)
    const _sh = document.getElementById('side-home');
    const _ss = document.getElementById('side-shop');
    const _sm = document.getElementById('side-missions');
    const _sp = document.getElementById('side-pass');
    const _pm = document.getElementById('pass-more-btn');
    if (_sh) _sh.addEventListener('click', () => setTab('play'));
    if (_ss) _ss.addEventListener('click', () => setTab('shop'));
    const _tsBtn = document.getElementById('tab-shop'); if (_tsBtn) _tsBtn.addEventListener('click', () => setTab('shop'));
    const _gsDone = document.getElementById('gold-shop-done'); if (_gsDone) _gsDone.addEventListener('click', () => setTab('play'));
    const _sgArm = document.getElementById('shop-go-armory'); if (_sgArm) _sgArm.addEventListener('click', () => setTab('armory'));
    if (_sm) _sm.addEventListener('click', () => setTab('missions'));
    if (_sp) _sp.addEventListener('click', () => setTab('pass'));
    if (_pm) _pm.addEventListener('click', () => setTab('pass'));

    document.getElementById('tab-armory').addEventListener('click', () => setTab('armory'));
    document.getElementById('tab-inventory').addEventListener('click', () => setTab('inventory'));
    document.getElementById('tab-settings').addEventListener('click', openSettings);
    document.getElementById('armory-done').addEventListener('click', () => setTab('play'));
    document.getElementById('inventory-done').addEventListener('click', () => setTab('play'));
    document.getElementById('skin-baki').addEventListener('click', () => selectSkin('baki'));
    document.getElementById('skin-misa').addEventListener('click', () => selectSkin('misa'));
    document.getElementById('skin-tactical').addEventListener('click', () => selectSkin('tactical'));
    function renderFriendsList() {
      const list = document.getElementById('friends-list');
      const arr = cfg.friends || [];
      if (arr.length === 0) { list.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">Aún no tienes amigos agregados.</div>'; return; }
      list.innerHTML = arr.map((f, i) => `<div class="flex items-center justify-between px-3 py-2 rounded bg-slate-900/75 border border-slate-700"><div class="text-xs font-bold text-white flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-emerald-400"></span>${f}</div><div class="flex gap-1.5"><button data-inv="${i}" class="inv-fr px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-[10px] font-bold text-white cursor-pointer">Invitar</button><button data-del="${i}" class="del-fr px-2 py-0.5 rounded bg-slate-700 hover:bg-rose-600 text-[10px] font-bold text-white cursor-pointer">✕</button></div></div>`).join('');
      list.querySelectorAll('.del-fr').forEach(b => b.addEventListener('click', () => { cfg.friends.splice(Number(b.dataset.del), 1); saveCfg(); renderFriendsList(); syncSquad3D(); }));
      list.querySelectorAll('.inv-fr').forEach(b => b.addEventListener('click', () => { b.textContent = '✓ Enviado'; b.classList.add('bg-amber-600'); SFX.click(); }));
    }
    function openFriendsModal() { SFX.init(); SFX.click(); renderFriendsList(); document.getElementById('friends-modal').classList.remove('hidden'); }
    document.getElementById('invite-slot-left').addEventListener('click', openFriendsModal);
    document.getElementById('invite-slot-right').addEventListener('click', openFriendsModal);
    document.getElementById('squad-open-btn').addEventListener('click', openFriendsModal);
    document.getElementById('close-friends').addEventListener('click', () => document.getElementById('friends-modal').classList.add('hidden'));
    document.getElementById('add-friend-btn').addEventListener('click', () => {
      const inp = document.getElementById('friend-name-input');
      const name = inp.value.trim();
      if (!name) return;
      if (!cfg.friends) cfg.friends = [];
      if (!cfg.friends.includes(name)) { cfg.friends.push(name); saveCfg(); }
      inp.value = ''; renderFriendsList(); syncSquad3D(); SFX.click();
    });
    document.getElementById('open-settings-hud').addEventListener('click', openSettings);
    document.getElementById('close-settings').addEventListener('click', closeSettings);
    document.getElementById('save-settings').addEventListener('click', closeSettings);
    document.getElementById('reset-settings').addEventListener('click', () => { cfg = Object.assign(JSON.parse(JSON.stringify(DEFAULT_CFG)), { wins:cfg.wins, totalKills:cfg.totalKills, rp:cfg.rp, name:cfg.name }); saveCfg(); openSettings(); applyWeaponColors(); applyHudPreferences(); });
    document.getElementById('set-sens').addEventListener('input', e => { cfg.sens = parseFloat(e.target.value); document.getElementById('set-sens-val').textContent = cfg.sens.toFixed(1); });
    document.getElementById('set-vol').addEventListener('input', e => { cfg.volume = parseFloat(e.target.value); document.getElementById('set-vol-val').textContent = Math.round(cfg.volume * 100) + '%'; });
    document.getElementById('set-aim-assist').addEventListener('change', e => { cfg.aimAssist = e.target.checked; });
    document.getElementById('set-aa-strength').addEventListener('input', e => { cfg.aimAssistStrength = parseInt(e.target.value,10); document.getElementById('set-aa-val').textContent = cfg.aimAssistStrength + '%'; });
    document.getElementById('set-hud-scale').addEventListener('input', e => { cfg.hudScale = parseFloat(e.target.value); document.getElementById('set-hud-scale-val').textContent = Math.round(cfg.hudScale * 100) + '%'; applyHudPreferences(); });
    document.getElementById('set-hud-op').addEventListener('input', e => { cfg.hudOpacity = parseFloat(e.target.value); document.getElementById('set-hud-op-val').textContent = Math.round(cfg.hudOpacity * 100) + '%'; applyHudPreferences(); });
    document.getElementById('set-minimap').addEventListener('change', e => { cfg.showMinimap = e.target.checked; applyHudPreferences(); });
    function selectMode(m) {
      gameMode = m; SFX.init(); SFX.click();
      const base = 'rounded-sm p-1.5 text-center border border-slate-500/40 bg-slate-900/55 cursor-pointer transition';
      document.getElementById('mode-1v1').className = m==='1v1' ? 'rounded-sm p-1.5 text-center border-2 border-emerald-400 bg-emerald-500/25 cursor-pointer transition' : base + ' hover:border-emerald-400';
      document.getElementById('mode-1v1-ranked').className = m==='1v1_ranked' ? 'rounded-sm p-1.5 text-center border-2 border-rose-400 bg-rose-500/25 cursor-pointer transition' : base + ' hover:border-rose-400';
      document.getElementById('mode-5v5').className = m==='5v5' ? 'rounded-sm p-1.5 text-center border-2 border-orange-500 bg-orange-500/25 cursor-pointer transition' : base + ' hover:border-orange-400';
      document.getElementById('mode-ranked').className = m==='ranked' ? 'rounded-sm p-1.5 text-center border-2 border-amber-400 bg-amber-500/25 cursor-pointer transition' : base + ' hover:border-amber-400';
      document.getElementById('mode-practice').className = m==='practice' ? 'panel-tactical rounded-md px-4 py-3 border-2 border-sky-300 bg-sky-500/25 cursor-pointer flex items-center gap-3 transition self-end' : 'panel-tactical rounded-md px-4 py-3 border border-sky-400/50 hover:border-sky-300 hover:bg-sky-900/35 cursor-pointer flex items-center gap-3 transition self-end';
      const inv = document.getElementById('invite-1v1-box');
      if (inv) inv.classList.toggle('hidden', m !== '1v1');
    }
    document.getElementById('mode-1v1').addEventListener('click', () => selectMode('1v1'));
    document.getElementById('mode-1v1-ranked').addEventListener('click', () => selectMode('1v1_ranked'));
    document.getElementById('mode-5v5').addEventListener('click', () => selectMode('5v5'));
    document.getElementById('mode-ranked').addEventListener('click', () => selectMode('ranked'));
    document.getElementById('mode-practice').addEventListener('click', () => selectMode('practice'));
    document.getElementById('copy-room-btn').addEventListener('click', () => {
      const code = 'VX-' + (1000 + Math.floor(Math.random() * 9000));
      document.getElementById('room-code-txt').textContent = code;
      try { navigator.clipboard.writeText(code); } catch (_) {}
      document.getElementById('invite-status').textContent = '✓ Código copiado. ¡Pásalo a tu amigo o pulsa JUGAR!';
      SFX.click();
    });
    document.getElementById('audio-toggle-lobby').addEventListener('click', () => { SFX.init(); cfg.muted = !cfg.muted; saveCfg(); document.getElementById('audio-toggle-lobby').textContent = cfg.muted ? '🔇 OFF' : '🔊 ON'; SFX.syncLobbyMusic(appState === 'lobby'); });
    if (typeof updateGoldUI === 'function') updateGoldUI();
    // World picker removed — worlds rotate automatically per match!
    document.getElementById('mm-cancel-btn').addEventListener('click', cancelMatchmaking);
    document.getElementById('play-btn').addEventListener('click', startMatch);
    document.getElementById('pause-btn').addEventListener('click', () => { if (appState !== 'playing') return; mouseDown = false; if (document.pointerLockElement) document.exitPointerLock(); showMatchModal('MENÚ EN VIVO', 'La partida continúa activa (modo online).', true, false); });
    document.getElementById('resume-btn').addEventListener('click', () => { appState = 'playing'; document.getElementById('pause-modal').classList.add('hidden'); requestLock(); });
    document.getElementById('restart-btn').addEventListener('click', startMatch);
    document.getElementById('back-lobby-btn').addEventListener('click', backToLobby);
    [0,1,2].forEach(i => document.getElementById(`slot-${i}`).addEventListener('click', () => switchWeapon(i)));
    document.getElementById('gadget-wall').addEventListener('click', () => { if (player.walls > 0) { player.stairMode = false; player.buildMode = !player.buildMode; updateWeaponVisibility(); } });
    document.getElementById('gadget-stair').addEventListener('click', () => { if (player.stairs > 0) { player.stairMode = true; player.buildMode = !player.buildMode; updateWeaponVisibility(); } });
    document.getElementById('gadget-heal').addEventListener('click', startHeal);
    document.getElementById('gadget-shield').addEventListener('click', useSpareShield);

    window.addEventListener('resize', () => { renderer.setSize(window.innerWidth, window.innerHeight); camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); });
    renderer.setSize(window.innerWidth, window.innerHeight);

    document.addEventListener('keydown', e => {
      if (rebindingKey) { e.preventDefault(); cfg.keys[rebindingKey] = e.code; rebindingKey = null; saveCfg(); renderKeybinds(); applyHudPreferences(); return; }
      if (e.target.tagName === 'INPUT') return;
      if (e.repeat && (e.code === cfg.keys.slide || e.code === 'ControlLeft' || e.code === cfg.keys.edit || e.code === cfg.keys.wall)) return;
      keys[e.code] = true;
      if (appState !== 'playing' && appState !== 'round_end') return;
      if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && player.crouching && !player.healing) player.crouching = false;
      if (e.code === 'Tab') { e.preventDefault(); renderScoreboard(); document.getElementById('scoreboard-overlay').classList.remove('hidden'); return; }
      if (e.code === 'KeyT' || e.code === 'KeyB') {
        const canShop = (match.buyTimer > 0 || match.shopGraceTimer > 0 || gameMode === 'practice');
        if (shopOpen) setShopOpen(false);
        else if (canShop) setShopOpen(true);
        else { SFX.click(); }
        return;
      }
      if (e.code === 'KeyM') { toggleFullMap(); return; }
      if (shopOpen) return;
      if (e.code === cfg.keys.edit) { toggleDirectEdit(); return; }
      if (player.editingWall && e.code === 'KeyR') { player.editingWall.mask = [1,1,1,1,1,1,1,1,1]; applyWallVisuals(player.editingWall); return; }
      if (e.code === cfg.keys.wall) {
        if (player.walls > 0 || player.buildMode) { if (player.buildMode && player.stairMode) { player.stairMode = false; } else { player.stairMode = false; player.buildMode = !player.buildMode; } if (player.editingWall) { const w = player.editingWall; player.editingWall = null; applyWallVisuals(w); } updateWeaponVisibility(); }
        return;
      }
      if (e.code === cfg.keys.stair) {
        if (player.stairs > 0 || player.buildMode) { if (player.buildMode && !player.stairMode) { player.stairMode = true; } else { player.stairMode = true; player.buildMode = !player.buildMode; } if (player.editingWall) { const w = player.editingWall; player.editingWall = null; applyWallVisuals(w); } updateWeaponVisibility(); }
        return;
      }
      if (e.code === 'Digit1') switchWeapon(0);
      if (e.code === 'Digit2') switchWeapon(1);
      if (e.code === 'Digit3') switchWeapon(2);
      if (e.code === 'Digit4') useSpareShield();
      if (e.code === cfg.keys.reload) startReload();
      if (e.code === cfg.keys.heal) startHeal();
      if (e.code === cfg.keys.slide || e.code === 'ControlLeft') handleCrouchOrSlide();
      if (e.code === cfg.keys.door) { for (const d of doors) { if (player.pos.distanceTo(d.pos) < 5.0) { d.open = !d.open; d.obs.active = !d.open; SFX.init(); SFX.door(); break; } } return; }
      if (e.code === cfg.keys.revive) { const ally = findDownedAlly(); if (ally) { player.revivingTarget = ally; player.reviveTimer = 0; player.healing = false; player.reloading = false; SFX.init(); SFX.heal(); } return; }
      if (e.code === cfg.keys.inspect) { player.inspectTimer = 1.6; return; }
    });
    document.addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'Tab') document.getElementById('scoreboard-overlay').classList.add('hidden'); });
    document.addEventListener('wheel', e => { if ((appState==='playing'||appState==='round_end') && !shopOpen) switchWeapon((player.slot + (e.deltaY>0?1:-1) + 3) % 3); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { document.getElementById('lock-hint').classList.toggle('hidden', document.pointerLockElement === canvas || appState !== 'playing' || shopOpen); });

    canvas.addEventListener('mousedown', e => {
      if ((appState !== 'playing' && appState !== 'round_end') || shopOpen) return;
      SFX.init();
      if (e.button === 0) {
        if (document.pointerLockElement !== canvas) { requestLock(); dragLooking = true; lastDragX = e.clientX; lastDragY = e.clientY; }
        mouseDown = true;
        if (player.editingWall) { editDragActive = true; applyDragEditTile(true); }
      } else if (e.button === 2 && !player.healing && !player.buildMode && !player.editingWall) player.ads = true;
    });
    window.addEventListener('mouseup', e => { if (e.button === 0) { mouseDown = false; dragLooking = false; if (editDragActive && player.editingWall) { const w = player.editingWall; if (!isValidWallMask(w.mask) && player.editBackupMask) w.mask = player.editBackupMask.slice(); player.editBackupMask = null; player.editingWall = null; applyWallVisuals(w); updateWeaponVisibility(); SFX.click(); } editDragActive = false; lastEditTileIdx = -1; } if (e.button === 2) player.ads = false; });
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('mousemove', e => {
      if ((appState !== 'playing' && appState !== 'round_end') || shopOpen) return;
      const mult = 0.0022 * cfg.sens * (player.ads ? 0.62 : 1.0);
      if (document.pointerLockElement === canvas) {
        if (Math.abs(e.movementX) > 0 || Math.abs(e.movementY) > 0) mouseMovePulse = 0.14;
        player.yaw -= e.movementX * mult;
        player.pitch = Math.max(-1.2, Math.min(1.25, player.pitch - e.movementY * mult));
      } else if (dragLooking) {
        mouseMovePulse = 0.14;
        player.yaw -= (e.clientX - lastDragX) * mult * 1.3;
        player.pitch = Math.max(-1.2, Math.min(1.25, player.pitch - (e.clientY - lastDragY) * mult * 1.3));
        lastDragX = e.clientX; lastDragY = e.clientY;
      }
    });

    // =========================================================================
    //  AI (INCLUDING BOT REVIVE) & MAIN LOOP
    // =========================================================================
    function updateBotAI(dt) {
      if (match.buyTimer > 0) return;
      for (const a of actors) {
        if (!a.alive) continue;
        if (a.downed) {
          // Bleed out at 5 HP/sec!
          a.hp -= 5 * dt;
          // Slow crawl toward nearest standing teammate (or player)
          let rescuer = null, bestR = 999;
          if (a.team === 'A' && player.alive) { rescuer = player.pos; bestR = a.group.position.distanceTo(player.pos); }
          for (const m of actors) {
            if (m !== a && m.team === a.team && m.alive && !m.downed) {
              const d = a.group.position.distanceTo(m.group.position);
              if (d < bestR) { bestR = d; rescuer = m.group.position; }
            }
          }
          if (rescuer && bestR > 1.8) {
            const cDir = rescuer.clone().sub(a.group.position); cDir.y = 0; cDir.normalize();
            const nx = a.group.position.x + cDir.x * 1.15 * dt, nz = a.group.position.z + cDir.z * 1.15 * dt;
            if (!collidesXZ(nx, a.group.position.z, 0.5)) a.group.position.x = nx;
            if (!collidesXZ(a.group.position.x, nz, 0.5)) a.group.position.z = nz;
          }
          if (a.hp <= 0) {
            a.alive = false; a.group.visible = false; a.deaths = (a.deaths || 0) + 1;
            pushKillFeed('DESANGRADO', a.name, false); checkRoundWinner();
          }
          continue;
        }
        // Check if a downed teammate is close to revive
        const downedMate = actors.find(m => m !== a && m.team === a.team && m.alive && m.downed);
        if (downedMate && a.group.position.distanceTo(downedMate.group.position) < 3.0) {
          a.reviveProg += dt;
          if (a.reviveProg >= 10) {
            downedMate.downed = false; downedMate.hp = 100; downedMate.reviveRing.visible = false;
            downedMate.group.rotation.x = 0; downedMate.group.position.y = 0; a.reviveProg = 0;
          }
          continue;
        } else a.reviveProg = 0;

        let targetObj = null, targetPos = null, bestDist = 999;
        if (a.team === 'A') {
          for (const b of actors) { if (!b.alive || b.team !== 'B' || b.downed) continue; const d = a.group.position.distanceTo(b.group.position); if (d < bestDist) { bestDist = d; targetObj = b; targetPos = b.group.position.clone().add(new THREE.Vector3(0, 1.3, 0)); } }
        } else {
          if (player.alive) { const dp = a.group.position.distanceTo(player.pos); if (dp < bestDist) { bestDist = dp; targetObj = 'player'; targetPos = player.pos.clone(); } }
          for (const al of actors) { if (!al.alive || al.team !== 'A' || al.downed) continue; const d = a.group.position.distanceTo(al.group.position); if (d < bestDist) { bestDist = d; targetObj = al; targetPos = al.group.position.clone().add(new THREE.Vector3(0, 1.3, 0)); } }
        }

        a.wpTimer -= dt;
        if (a.wpTimer <= 0 || a.group.position.distanceTo(a.targetPos) < 2.6) {
          a.wpTimer = 1.6 + Math.random() * 1.8;
          if (downedMate) a.targetPos.copy(downedMate.group.position);
          else if (a.isPractice) a.targetPos.set((Math.random()-0.5)*46, 0, -8 - Math.random()*24);
          else a.targetPos.set(Math.max(-68, Math.min(68, (Math.random()-0.5)*96)), 0, Math.max(-68, Math.min(68, (targetPos ? targetPos.z : 0) + (Math.random()-0.5)*24)));
        }
        const toWp = a.targetPos.clone().sub(a.group.position); toWp.y = 0;
        if (toWp.lengthSq() > 0.25) {
          toWp.normalize();
          const nx = a.group.position.x + toWp.x * a.speed * dt, nz = a.group.position.z + toWp.z * a.speed * dt;
          if (!collidesXZ(nx, a.group.position.z, 0.55)) a.group.position.x = nx;
          if (!collidesXZ(a.group.position.x, nz, 0.55)) a.group.position.z = nz;
        }
        a.group.lookAt(targetPos && bestDist < 42 ? targetPos.x : a.targetPos.x, 0, targetPos && bestDist < 42 ? targetPos.z : a.targetPos.z);
        a.walkPhase += dt * 8.5;
        if (Math.random() < 0.006 && !a.slideT) a.slideT = 0.55;
        if (a.slideT && a.slideT > 0) {
          a.slideT -= dt;
          a.group.scale.y = 0.7; a.group.position.y = 0;
          a.speed = 8.6;
        } else {
          a.group.scale.y = 1.0; a.group.position.y = 0;
          a.speed = 5.2;
        }
        a.legL.rotation.x = Math.sin(a.walkPhase) * 0.48; a.legR.rotation.x = -Math.sin(a.walkPhase) * 0.48;
        const pct = Math.max(0.01, a.hp / a.maxHp); a.hpFill.scale.x = pct; a.hpFill.position.x = -0.42 * (1 - pct);
        if (a.hitFlash > 0) { a.hitFlash -= dt; a.body.material.emissive.setHex(0xffffff); a.body.material.emissiveIntensity = 0.6; } else a.body.material.emissiveIntensity = 0;

        if (!a.isPractice && targetObj && bestDist < 40) {
          a.shootCd -= dt;
          if (a.shootCd <= 0) {
            a.shootCd = 0.4 + Math.random() * 0.35;
            const muzzle = a.group.position.clone().add(new THREE.Vector3(0, 1.32, 0));
            const dir = targetPos.clone().sub(muzzle).normalize();
            raycaster.set(muzzle, dir); raycaster.far = bestDist;
            const blocked = raycaster.intersectObjects(obstacles.filter(o => o.active).map(o => o.mesh), true);
            if (blocked.length > 0) {
              addTracer(muzzle, blocked[0].point, a.team === 'A' ? 0x38bdf8 : 0xf43f5e);
              if (blocked[0].object.userData.wall) damageWall(blocked[0].object.userData.wall, 12, blocked[0].point);
            } else {
              addTracer(muzzle, targetPos, a.team === 'A' ? 0x38bdf8 : 0xf43f5e);
              SFX.botShot();
              if (Math.random() < 0.64) {
                if (targetObj === 'player') {
                  let dmg = 9;
                  if (player.shield > 0) { const ab = Math.min(player.shield, dmg); player.shield -= ab; dmg -= ab; }
                  player.hp = Math.max(0, player.hp - dmg);
                  player.dmgFlash = Math.min(1, Math.max(player.dmgFlash, dmg > 0 ? 0.85 : 0.55));
                  player.stunTimer = Math.max(player.stunTimer, 0.24);
                  player.hitShake = Math.min(0.45, player.hitShake + 0.26);
                  player.flinchPitch = Math.min(0.085, player.flinchPitch + 0.03 + Math.random() * 0.025);
                  player.flinchRoll = (Math.random() < 0.5 ? -1 : 1) * (0.045 + Math.random() * 0.03);
                  if (dmg > 0) {
                    player.bloodFlash = Math.min(1, Math.max(player.bloodFlash, 0.78));
                    player.bleedTimer = 2.0;
                    if (player.bleedTick <= 0) player.bleedTick = 0.5;
                  }
                  SFX.damage(); updateHUD();
                  if (player.hp <= 0 && player.alive) {
                    player.alive = false; match.deaths = (match.deaths||0)+1; a.kills = (a.kills||0)+1; player.healing = false; player.revivingTarget = null; player.bleedTimer = 0; updateWeaponVisibility();
                    pushKillFeed(a.name, cfg.name, false); checkRoundWinner();
                  }
                } else {
                  targetObj.hp -= 15; targetObj.hitFlash = 0.14; a.damage = (a.damage||0)+15;
                  if (targetObj.hp <= 0) {
                    targetObj.downed = true; targetObj.hp = 100; targetObj.reviveRing.visible = true;
                    targetObj.group.rotation.x = 0.85; targetObj.group.position.y = -0.35;
                    pushKillFeed(a.name, targetObj.name, true); checkRoundWinner();
                  }
                }
              }
            }
          }
        }
      }
    }

    let lastTime = performance.now(), lobbyAngle = 0;
    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      mouseMovePulse = Math.max(0, mouseMovePulse - dt);

      for (const d of doors) { const tA = d.open ? Math.PI * 0.52 : 0; d.angle += (tA - d.angle) * Math.min(1, dt * 10); d.pivot.rotation.y = d.angle; }

      if (window._edMixers && window._edMixers.length) { window._edMixers.forEach(m => m.update(dt)); }
      if (window._editorMode) {
        updateEditorCamera(dt);
        if (window._edHelper && window._edSelected) window._edHelper.update();
        renderer.render(scene, camera);
        return;
      }
      if (appState === 'lobby') {
        vmRoot.visible = false; healGroup.visible = false; ghostWall.visible = false; ghostStair.visible = false;
        lobbyStage.visible = true;
        lobbyAngle += dt;
        // Pies 100% firmes sobre el pedestal (y = 0.10, sin flotar ni dar vueltas)
        lobbyHeroPivot.position.y = 0.10;
        lobbyHeroPivot.rotation.y = 0.0;
        if (lobbyHeroRig) {
          const br = Math.sin(lobbyAngle * 1.9);
          const sway = Math.sin(lobbyAngle * 0.95);
          lobbyHeroRig.upper.position.y = 0.94 + br * 0.014;
          lobbyHeroRig.upper.rotation.z = sway * 0.018;
          lobbyHeroRig.upper.rotation.y = -0.06 + Math.sin(lobbyAngle * 0.55) * 0.04;
          lobbyHeroRig.headPivot.rotation.y = 0.08 + Math.sin(lobbyAngle * 0.65) * 0.09;
          lobbyHeroRig.headPivot.rotation.x = Math.sin(lobbyAngle * 1.2) * 0.025;
          lobbyHeroRig.headPivot.rotation.z = 0.025 + sway * 0.015;
          lobbyHeroRig.armL.rotation.x = -0.08 + br * 0.028;
          lobbyHeroRig.armL.rotation.z = -0.11 - br * 0.015;
          lobbyHeroRig.armR.rotation.x = -0.14 - br * 0.022;
          lobbyHeroRig.armR.rotation.z = 0.13 + br * 0.012;
        }
        if (lobbyHoloRing) lobbyHoloRing.rotation.z += dt * 0.8;
        camera.fov = 44; camera.updateProjectionMatrix();
        scene.background = new THREE.Color(0x0d1117);
        scene.fog = new THREE.FogExp2(0x0d1117, 0.04);
        camera.position.set(0, 141.6, 5.2);
        camera.lookAt(0, 141.32, 0);
        renderer.render(scene, camera); return;
      } else {
        lobbyStage.visible = false;
      }

      if (appState === 'round_end') {
        match.roundEndDelay -= dt;
        if (match.roundEndDelay <= 0) {
          if (match.teamAScore >= WIN_ROUNDS || match.teamBScore >= WIN_ROUNDS) {
            appState = 'match_end'; const won = match.teamAScore >= WIN_ROUNDS;
            let rpDelta = 0, goldDelta = 0;
            if (gameMode === 'ranked' || gameMode === '1v1_ranked') {
              rpDelta = won ? (25 + Math.min(15, match.kills)) : -14;
              cfg.rp = Math.max(0, cfg.rp + rpDelta);
              goldDelta = (gameMode === '1v1_ranked') ? 50 : 200;
              cfg.gold = (cfg.gold || 0) + goldDelta;
            }
            if (won) { cfg.wins++; cfg.winStreak = (cfg.winStreak || 0) + 1; } else { cfg.winStreak = 0; }
            saveCfg(); if (typeof updateGoldUI === 'function') updateGoldUI(); hideRoundBanner();
            if (document.pointerLockElement) document.exitPointerLock();
            showMatchModal(won ? '¡VICTORIA!' : 'DERROTA', `${match.teamAScore} — ${match.teamBScore} • Primero a ${WIN_ROUNDS}`, false, true, won, rpDelta, goldDelta);
            return;
          } else { match.round++; startRound(); }
        }
      }

      if (appState === 'playing' || appState === 'round_end') {
        if (appState === 'playing' && match.buyTimer > 0) {
          const prevSec = Math.ceil(match.buyTimer);
          match.buyTimer -= dt; if (shopOpen) updateShopUI();
          const curSec = Math.ceil(match.buyTimer);
          if (curSec !== prevSec && curSec <= 3 && curSec >= 1) {
            showRoundBanner(`COMPRA: ${curSec}`, 'Prepárate para el combate'); SFX.click();
          }
          if (match.buyTimer <= 0) {
            match.buyTimer = 0; match.shopGraceTimer = 3.0;
            spawnGates.forEach(g => { g.active = false; g.mesh.visible = false; });
            showRoundBanner('¡A COMBATIR!', `Ronda ${match.round} • Tienda [T] 3s extra`); setTimeout(hideRoundBanner, 1400);
          }
        } else if (appState === 'playing' && gameMode !== 'practice') {
          if (match.shopGraceTimer > 0) {
            match.shopGraceTimer = Math.max(0, match.shopGraceTimer - dt);
            if (match.shopGraceTimer <= 0 && shopOpen) setShopOpen(false);
          }
          match.roundTimer = Math.max(0, match.roundTimer - dt);
          const progress = 1 - (match.roundTimer / STORM_DURATION);
          match.stormRadius = Math.max(1.5, ARENA_HALF * 1.32 * (1 - progress));
          stormMesh.visible = true;
          stormMesh.scale.set(match.stormRadius, 1, match.stormRadius);
          stormMesh.position.set(match.stormTargetX * progress, 40, match.stormTargetZ * progress);
          // Storm damage if outside safe zone
          const sx = stormMesh.position.x, sz = stormMesh.position.z;
          const pDist = Math.hypot(player.pos.x - sx, player.pos.z - sz);
          if (player.alive && pDist > match.stormRadius) {
            player.stormFlash = Math.min(0.85, player.stormFlash + dt * 2.5);
            player.hp = Math.max(0, player.hp - (5 + progress * 8) * dt);
            if (player.hp <= 0) { player.alive = false; updateWeaponVisibility(); pushKillFeed('TORMENTA', cfg.name, false); checkRoundWinner(); }
          } else player.stormFlash = Math.max(0, player.stormFlash - dt * 2.0);
          document.getElementById('storm-vignette').style.opacity = String(player.stormFlash);
          for (const a of actors) {
            if (!a.alive) continue;
            const dA = Math.hypot(a.group.position.x - sx, a.group.position.z - sz);
            if (dA > match.stormRadius) {
              a.hp -= (6 + progress * 8) * dt;
              if (a.hp <= 0 && !a.downed) { a.downed = true; a.hp = 100; a.reviveRing.visible = true; a.group.rotation.x = 0.85; a.group.position.y = -0.35; pushKillFeed('TORMENTA', a.name, true); checkRoundWinner(); }
              else if (a.hp <= 0) { a.alive = false; a.group.visible = false; pushKillFeed('TORMENTA', a.name, false); checkRoundWinner(); }
            }
          }
        }

        // Update translucent Build Ghost Wall
        if (player.buildMode) {
          const tf = getWallPlacementTransform(player.stairMode);
          if (player.stairMode) {
            ghostWall.visible = false;
            ghostStair.position.set(tf.x, tf.y + 1.5, tf.z); ghostStair.rotation.y = tf.yaw; ghostStair.visible = true;
            gsMesh.material.color.setHex(tf.occupied ? 0xef4444 : 0xa78bfa);
            gsEdges.material.color.setHex(tf.occupied ? 0xfca5a5 : 0xddd6fe);
          } else {
            ghostStair.visible = false;
            ghostWall.position.set(tf.x, tf.y + 1.5, tf.z); ghostWall.rotation.y = tf.yaw; ghostWall.visible = true;
            ghostWall.material.color.setHex(tf.occupied ? 0xef4444 : 0x38bdf8);
            ghostEdges.material.color.setHex(tf.occupied ? 0xfca5a5 : 0x7dd3fc);
          }
        } else { ghostWall.visible = false; ghostStair.visible = false; }

        // Context prompt
        const pEl = document.getElementById('context-prompt');
        let pTxt = '';
        if (!shopOpen && player.alive) {
          if (player.buildMode) pTxt = player.stairMode ? 'Click Izq: Colocar escalera • [X] Cancelar' : 'Click Izq: Colocar muro • [Q] Cancelar';
          else if (player.editingWall) pTxt = 'Arrastra y suelta Click Izq (auto-confirma) • [R] Reset';
          else if (findDownedAlly()) pTxt = `[${fmtKey(cfg.keys.revive)}] Revivir compañero (10s)`;
          else if (doors.some(d => player.pos.distanceTo(d.pos) < 4.8)) pTxt = `[${fmtKey(cfg.keys.door)}] Abrir / Cerrar puerta`;
          else if (findLookedWall()) pTxt = `[${fmtKey(cfg.keys.edit)}] Editar este muro`;
        }
        pEl.textContent = pTxt; pEl.classList.toggle('hidden', !pTxt);

        // Player Movement, Slide + JUMP CANCEL + Parkour Backwards Slide!
        player.slideCd = Math.max(0, player.slideCd - dt);
        let moving = false;
        if (player.alive && !shopOpen) {
          const wDef = getActiveSlots()[player.slot];
          if (player.healing || player.revivingTarget) {
            player.sprinting = false; player.sliding = false; moving = false;
          } else if (player.sliding) {
            player.slideTimer -= dt;
            const spd = 15.6 * Math.max(0.45, player.slideTimer / 0.78);
            const nx = player.pos.x + player.slideDir.x * spd * dt, nz = player.pos.z + player.slideDir.z * spd * dt;
            if (!collidesXZ(nx, player.pos.z, 0.55)) player.pos.x = nx;
            if (!collidesXZ(player.pos.x, nz, 0.55)) player.pos.z = nz;
            moving = true;
            if (player.slideTimer <= 0) player.sliding = false;
          } else {
            const moveF = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0);
            const moveR = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
            const shiftHeld = !!(keys['ShiftLeft'] || keys['ShiftRight']);
            if (shiftHeld && moveF > 0 && (player.healing || player.shieldDrinking)) {
              player.healing = false; player.shieldDrinking = false;
              player.healTimer = 0; player.shieldDrinkTimer = 0;
              updateWeaponVisibility();
            }
            if (shiftHeld && moveF > 0 && player.crouching) player.crouching = false;
            const usingItem = player.healing || player.shieldDrinking;
            player.sprinting = shiftHeld && moveF > 0 && !player.ads && !usingItem;
            const stunMult = player.stunTimer > 0 ? 0.68 : 1.0;
            const spd = (usingItem ? 4.2 : (player.crouching ? 4.4 : (player.sprinting ? 11.8 : (player.ads ? 5.2 : 7.8)))) * wDef.speed * stunMult;
            const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
            const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
            const dir = new THREE.Vector3().addScaledVector(fwd, moveF).addScaledVector(right, moveR);
            moving = dir.lengthSq() > 0.01;
            if (moving) {
              dir.normalize();
              const nx = player.pos.x + dir.x * spd * dt, nz = player.pos.z + dir.z * spd * dt;
              const pEyeH = player.sliding ? 0.85 : (player.crouching ? 1.15 : 1.75);
              const pFeet = player.pos.y - pEyeH;
              const pNeedH = player.sliding ? 1.05 : (player.crouching ? 1.38 : 2.02);
              if (!collidesXZ(nx, player.pos.z, 0.55, pFeet, pNeedH)) player.pos.x = nx;
              if (!collidesXZ(player.pos.x, nz, 0.55, pFeet, pNeedH)) player.pos.z = nz;
            }
          }

          // Space ALWAYS cancels slide into momentum jump!
          if (keys['Space'] && player.grounded && !player.healing && !player.revivingTarget) {
            if (player.sliding) { player.sliding = false; player.slideTimer = 0; }
            player.crouching = false; player.vel.y = 7.9; player.grounded = false; SFX.jump();
          }
          player.prevGrounded = player.grounded; player.vel.y -= 19.5 * dt; player.pos.y += player.vel.y * dt;
          let groundBase = 0;
          for (const st of houseStairs) {
            if (player.pos.x >= st.minX && player.pos.x <= st.maxX && player.pos.z >= st.minZ && player.pos.z <= st.maxZ) {
              const t = Math.max(0, Math.min(1, (st.zStart - player.pos.z) / (st.zStart - st.zEnd)));
              groundBase = Math.max(groundBase, st.yStart + t * (st.yEnd - st.yStart));
            }
          }
          const pFeetY = player.pos.y - (player.sliding ? 0.85 : (player.crouching ? 1.15 : 1.75));
          for (const es of editableStairs) {
            const dx = player.pos.x - es.x, dz = player.pos.z - es.z;
            const c = Math.cos(es.yaw), s = Math.sin(es.yaw);
            const lx = c * dx - s * dz;
            const lz = s * dx + c * dz;
            if (Math.abs(lx) <= WALL_GRID * 0.54 && Math.abs(lz) <= WALL_GRID * 0.58) {
              // lz = +2.4 is bottom (y=0), lz = -2.4 is top (y=3.2)
              const t = Math.max(0, Math.min(1, (WALL_GRID / 2 - lz) / WALL_GRID));
              const rampY = t * 3.2;
              if (pFeetY >= rampY - 0.85 || t <= 0.25) {
                groundBase = Math.max(groundBase, rampY);
              }
            }
          }
          const eyeY = groundBase + (player.sliding ? 0.85 : (player.crouching ? 1.15 : 1.75));
          if (player.pos.y <= eyeY + 0.08 && player.vel.y <= 0) {
            if (!player.prevGrounded && player.vel.y < -3.5) { player.landDip = 0.1; SFX.land(); }
            player.pos.y += (eyeY - player.pos.y) * Math.min(1, dt * 18);
            player.vel.y = 0; player.grounded = true;
          } else if (player.pos.y < eyeY) {
            player.pos.y = eyeY;
            if (player.vel.y < 0) player.vel.y = 0;
          }
          if (player.grounded) {
            player.pos.y += (eyeY - player.pos.y) * Math.min(1, dt * 18);
            player.vel.y = 0;
          }
        }
        player.landDip = Math.max(0, player.landDip - dt * 0.7);
        player.roll += ((player.sliding ? -0.15 : 0) - player.roll) * Math.min(1, dt * 12);
        document.getElementById('slide-lines').style.opacity = player.sliding ? '0.9' : '0';

        applyAimAssist(dt);
        const tFov = player.sliding ? 84 : (player.ads ? getActiveSlots()[player.slot].adsFov : (player.sprinting ? 78 : 72));
        camera.fov += (tFov - camera.fov) * Math.min(1, dt * 12); camera.updateProjectionMatrix();
        const shAmt = player.hitShake * 0.14;
        const shX = (Math.random() - 0.5) * shAmt;
        const shY = (Math.random() - 0.5) * shAmt;
        camera.position.set(player.pos.x + shX, player.pos.y - player.landDip + shY, player.pos.z);
        camera.quaternion.setFromEuler(new THREE.Euler(player.pitch + player.flinchPitch, player.yaw, player.roll + player.flinchRoll, 'YXZ'));

        player.fireCd = Math.max(0, player.fireCd - dt);
        player.recoilOffset = Math.max(0, player.recoilOffset - dt * 0.45);
        player.inspectTimer = Math.max(0, player.inspectTimer - dt);
        player.punchTimer = Math.max(0, player.punchTimer - dt);
        if (editDragActive && player.editingWall && !shopOpen) applyDragEditTile(false);
        else if (mouseDown && player.alive && !player.healing && !player.shieldDrinking && !player.revivingTarget && !shopOpen) fireWeapon();

        // Action Bar (Reload / Heal / Revive 10s!)
        const barWrap = document.getElementById('action-bar-wrap');
        if (player.revivingTarget) {
          const t = player.revivingTarget;
          if (!t.alive || !t.downed || player.pos.distanceTo(t.group.position) > 4.2) {
            player.revivingTarget = null; player.reviveTimer = 0; barWrap.classList.add('hidden');
          } else {
            player.reviveTimer += dt;
            const pct = Math.min(100, (player.reviveTimer / 10.0) * 100);
            barWrap.classList.remove('hidden');
            document.getElementById('action-bar-label').textContent = `REVIVIENDO ${t.name} (${(10 - player.reviveTimer).toFixed(1)}s)`;
            document.getElementById('action-bar-fill').style.background = '#f59e0b';
            document.getElementById('action-bar-fill').style.width = pct + '%';
            if (player.reviveTimer >= 10.0) {
              t.downed = false; t.hp = 120; t.reviveRing.visible = false;
              t.group.rotation.x = 0; t.group.position.y = 0;
              player.revivingTarget = null; player.reviveTimer = 0; SFX.roundWin();
            }
          }
        } else if (player.reloading) {
          player.reloadTimer -= dt;
          const pct = Math.min(100, (1 - player.reloadTimer / getActiveSlots()[player.slot].reload) * 100);
          barWrap.classList.remove('hidden'); document.getElementById('action-bar-label').textContent = 'RECARGANDO';
          document.getElementById('action-bar-fill').style.background = '#f97316'; document.getElementById('action-bar-fill').style.width = pct + '%';
          if (player.reloadTimer <= 0) {
            const w = getActiveSlots()[player.slot], take = Math.min(w.mag - player.ammo[player.slot], player.reserve[player.slot]);
            player.ammo[player.slot] += take; player.reserve[player.slot] -= take; player.reloading = false;
            if (typeof syncPrimaryModelState === 'function') syncPrimaryModelState();
            updateHUD();
          }
        } else if (player.shieldDrinking) {
          player.shieldDrinkTimer -= dt;
          const pct = Math.min(100, (1 - player.shieldDrinkTimer / 3.0) * 100);
          barWrap.classList.remove('hidden'); document.getElementById('action-bar-label').textContent = `TOMANDO ESCUDO (${Math.max(0, player.shieldDrinkTimer).toFixed(1)}s)`;
          document.getElementById('action-bar-fill').style.background = '#38bdf8'; document.getElementById('action-bar-fill').style.width = pct + '%';
          const gulp = Math.sin(now * 0.015);
          shieldDrinkGroup.position.set(-0.04, 0.1 + gulp * 0.035, 0.06);
          shieldDrinkGroup.rotation.set(0.32 + gulp * 0.12, 0.05, 0.18);
          player.shieldFlash = Math.max(player.shieldFlash, 0.25 + (pct / 100) * 0.45);
          if (player.shieldDrinkTimer <= 0) {
            player.shieldDrinking = false; player.shieldsStock--;
            player.shield = player.maxShield; player.shieldFlash = 0.9;
            SFX.roundWin(); updateWeaponVisibility();
          }
        } else if (player.healing) {
          player.healTimer -= dt;
          const pct = Math.min(100, (1 - player.healTimer / 1.9) * 100);
          barWrap.classList.remove('hidden'); document.getElementById('action-bar-label').textContent = 'CURANDO +100 HP';
          document.getElementById('action-bar-fill').style.background = '#10b981'; document.getElementById('action-bar-fill').style.width = pct + '%';
          healGroup.position.set(0, Math.sin(now * 0.012) * 0.03, 0);
          if (player.healTimer <= 0) { player.healing = false; player.heals--; player.hp = Math.min(player.maxHp, player.hp + 100); player.healFlash = 0.55; updateWeaponVisibility(); }
        } else barWrap.classList.add('hidden');

        // FIXED VIEWMODEL POSITIONING — Forward enough so gun NEVER clips into camera!
        player.bobTime += dt * (moving ? (player.sprinting ? 13 : 8.5) : 1.8);
        const bobX = moving && !player.sliding && player.grounded ? Math.cos(player.bobTime * 0.5) * 0.016 : 0;
        const bobY = moving && !player.sliding && player.grounded ? Math.abs(Math.sin(player.bobTime)) * 0.02 : 0;
        const jDip = player.grounded ? 0 : Math.max(-0.024, Math.min(0.024, -player.vel.y * 0.003));

        let tx = 0.28, ty = -0.25, tz = -0.74, rx = 0, ry = 0, rz = 0;
        let switchDip = 0, switchTilt = 0;
        if (player.switchTimer > 0) {
          player.switchTimer = Math.max(0, player.switchTimer - dt);
          const swP = Math.sin((player.switchTimer / 0.28) * Math.PI);
          switchDip = -0.34 * swP;
          switchTilt = -0.46 * swP;
        }
        if (player.slot === 2) { tx = 0; ty = -0.02; tz = 0; }
        else if (player.sliding) { tx = 0.18; ty = -0.22; tz = -0.7; rx = 0.14; rz = 0.32; }
        else if (player.ads) { tx = 0; ty = -0.255; tz = -0.84; } // Clean ADS gap below center crosshair
        else if (player.sprinting) { tx = 0.24; ty = -0.19; tz = -0.68; rx = 0.34; ry = 0.16 + Math.sin(player.bobTime * 0.5) * 0.06; rz = -0.14 + Math.cos(player.bobTime) * 0.04; }
        if (player.reloading) {
          const activeWid = (player.slot === 0) ? cfg.primaryId : cfg.secondaryId;
          if (activeWid === 'ak47' && ak47ReloadReady && ak47ReloadMixer) {
            ty -= 0.03; rx = -0.06; rz = 0.08;
            ak47ReloadMixer.update(dt);
          } else if (window.VORTEX_WEAPON_MIXERS && window.VORTEX_WEAPON_MIXERS[activeWid]) {
            ty -= 0.03; rx = -0.06; rz = 0.08;
            window.VORTEX_WEAPON_MIXERS[activeWid].mixer.update(dt);
          } else {
            ty -= 0.11; rx = -0.32; rz = 0.22;
          }
        }
        else if (player.inspectTimer > 0) {
          const p = Math.sin((1.6 - player.inspectTimer) * Math.PI / 1.6);
          tx = 0.08; ty = -0.16; tz = -0.64; rx = 0.14 * p; ry = 0.78 * p; rz = -0.24 * p;
        }
        pStock.visible = !player.ads; // Hide rear stock during ADS so it never blocks view!
        const sm = Math.min(1, dt * 14);
        vmRoot.position.lerp(new THREE.Vector3(tx + bobX, ty - bobY + jDip - player.landDip * 0.18 + switchDip, tz + player.recoilOffset), sm);
        vmRoot.rotation.x += ((rx + player.recoilOffset * 0.35 + switchTilt) - vmRoot.rotation.x) * sm;
        vmRoot.rotation.y += (ry - vmRoot.rotation.y) * sm;
        vmRoot.rotation.z += (rz - vmRoot.rotation.z) * sm;

        // Sprint Left-Hand Release
        const sw = player.sprinting ? Math.sin(player.bobTime) * 0.12 : 0;
        const armSm = Math.min(1, dt * 10);
        if (player.sprinting && !player.reloading && player.inspectTimer <= 0) {
          priLeftArm.position.lerp(new THREE.Vector3(-0.25, -0.22 + Math.abs(sw)*0.22, -0.06 + sw * 0.65), armSm);
          priLeftArm.rotation.x += ((-0.2 + sw * 1.35) - priLeftArm.rotation.x) * armSm;
          priLeftArm.rotation.y += (-0.28 - priLeftArm.rotation.y) * armSm;
          priLeftArm.rotation.z += (0.22 - priLeftArm.rotation.z) * armSm;
          secLeftArm.position.lerp(new THREE.Vector3(-0.24, -0.2 + Math.abs(sw)*0.22, -0.04 + sw * 0.65), armSm);
          secLeftArm.rotation.x += ((-0.2 + sw * 1.35) - secLeftArm.rotation.x) * armSm;
          secLeftArm.rotation.y += (-0.28 - secLeftArm.rotation.y) * armSm;
          secLeftArm.rotation.z += (0.2 - secLeftArm.rotation.z) * armSm;
        } else {
          priLeftArm.position.lerp(new THREE.Vector3(-0.19, -0.14, -0.1), armSm);
          priLeftArm.rotation.x += (0.1 - priLeftArm.rotation.x) * armSm;
          priLeftArm.rotation.y += (-0.5 - priLeftArm.rotation.y) * armSm;
          priLeftArm.rotation.z += (0.22 - priLeftArm.rotation.z) * armSm;
          secLeftArm.position.lerp(new THREE.Vector3(-0.18, -0.14, -0.03), armSm);
          secLeftArm.rotation.x += (0.12 - secLeftArm.rotation.x) * armSm;
          secLeftArm.rotation.y += (-0.54 - secLeftArm.rotation.y) * armSm;
          secLeftArm.rotation.z += (0.2 - secLeftArm.rotation.z) * armSm;
        }
        if (player.slot === 2) {
          const pAmt = player.punchTimer > 0 ? Math.sin((player.punchTimer / 0.22) * Math.PI) * 0.38 : 0;
          fistL.position.z = -0.42 - (player.punchSide < 0 ? pAmt : 0);
          fistR.position.z = -0.42 - (player.punchSide > 0 ? pAmt : 0);
        }
        muzzleFlashes.forEach(f => { if (f && f.material.opacity > 0) f.material.opacity = Math.max(0, f.material.opacity - dt * 10); });

        const sp = player.ads ? 3 : (player.crouching ? 5 : (player.sprinting ? 14 : 7)) + player.recoilOffset * 140;
        document.getElementById('ch-top').style.top = `-${7 + sp}px`; document.getElementById('ch-bot').style.top = `${sp}px`;
        document.getElementById('ch-left').style.left = `-${7 + sp}px`; document.getElementById('ch-right').style.left = `${sp}px`;
        document.getElementById('hitmarker').style.opacity = player.hitmarkerTimer > 0 ? (player.hitmarkerTimer -= dt, '1') : '0';
        if (player.stunTimer > 0) player.stunTimer = Math.max(0, player.stunTimer - dt);
        player.hitShake = Math.max(0, player.hitShake - dt * 1.8);
        player.flinchPitch += (0 - player.flinchPitch) * Math.min(1, dt * 14);
        player.flinchRoll += (0 - player.flinchRoll) * Math.min(1, dt * 14);
        if (player.alive && player.bleedTimer > 0 && appState === 'playing') {
          player.bleedTimer = Math.max(0, player.bleedTimer - dt);
          player.bleedTick -= dt;
          if (player.bleedTick <= 0) {
            player.bleedTick = 0.5;
            player.hp = Math.max(0, player.hp - 1);
            player.bloodFlash = Math.min(0.9, Math.max(player.bloodFlash, 0.55));
            player.dmgFlash = Math.min(0.9, Math.max(player.dmgFlash, 0.35));
            if (player.hp <= 0 && player.alive) {
              player.alive = false; match.deaths = (match.deaths||0)+1; player.healing = false; player.revivingTarget = null; player.bleedTimer = 0; updateWeaponVisibility();
              pushKillFeed('DESANGRADO', cfg.name, false); checkRoundWinner();
            }
          }
        }
        player.dmgFlash = Math.max(0, player.dmgFlash - dt * 1.55);
        player.bloodFlash = Math.max(0, player.bloodFlash - dt * 0.75);
        const lowHpPulse = (player.alive && player.hp < 55) ? (0.18 + Math.abs(Math.sin(performance.now() * 0.006)) * 0.22) : 0;
        document.getElementById('dmg-vignette').style.opacity = String(Math.min(1, Math.max(player.dmgFlash, lowHpPulse)));
        document.getElementById('blood-splatter').style.opacity = String(Math.min(1, Math.max(player.bloodFlash, lowHpPulse * 0.85)));
        document.getElementById('stun-overlay').style.opacity = String(Math.min(0.85, player.stunTimer * 3.0));
        player.healFlash = Math.max(0, player.healFlash - dt * 1.5); document.getElementById('heal-vignette').style.opacity = String(player.healFlash);
        player.shieldFlash = Math.max(0, player.shieldFlash - dt * 0.9); document.getElementById('shield-vignette').style.opacity = String(player.shieldFlash); document.getElementById('shield-juice').style.opacity = String(player.shieldDrinking ? Math.min(1, 0.38 + player.shieldFlash * 0.65) : Math.max(0, player.shieldFlash - 0.15));

        if (appState === 'playing') updateBotAI(dt);
        drawMinimap(); updateHUD();
      }

      // Project floating damage numbers
      for (let i = floatingDmg.length - 1; i >= 0; i--) {
        const d = floatingDmg[i]; d.life -= dt; d.pos.y += dt * 1.25;
        if (d.life <= 0) { d.el.remove(); floatingDmg.splice(i, 1); continue; }
        const p = d.pos.clone().project(camera);
        if (p.z > 1) { d.el.style.display = 'none'; }
        else {
          d.el.style.display = 'block';
          d.el.style.left = ((p.x * 0.5 + 0.5) * window.innerWidth) + 'px';
          d.el.style.top = ((-p.y * 0.5 + 0.5) * window.innerHeight) + 'px';
          d.el.style.opacity = String(Math.max(0, d.life / d.maxLife));
        }
      }

      for (let i = tracers.length - 1; i >= 0; i--) { tracers[i].life -= dt; tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.085); if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers.splice(i, 1); } }
      for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; p.life -= dt; p.vel.y -= 18 * dt; p.mesh.position.addScaledVector(p.vel, dt); p.mesh.scale.setScalar(Math.max(0.01, p.life * 2.2)); if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); } }

      renderer.render(scene, camera);
    }

    document.getElementById('player-name').value = cfg.name;
    document.getElementById('audio-toggle-lobby').textContent = cfg.muted ? '🔇 OFF' : '🔊 ON';

    // =========================================================================
    //  MODO EDITOR INTEGRADO [F9] — ESTILO ROBLOX STUDIO (Cámara Libre + Inspector)
    // =========================================================================
    window._editorMode = false;
    window._edSelected = null;
    window._edHelper = new THREE.BoxHelper(new THREE.Mesh(new THREE.BoxGeometry(1,1,1)), 0xfbbf24);
    window._edHelper.visible = false;
    scene.add(window._edHelper);

    const edCam = { pos: new THREE.Vector3(0, 14, 28), yaw: 0, pitch: -0.35, dragging: false, lastX: 0, lastY: 0 };
    const edKeys = {};
    const edRay = new THREE.Raycaster();
    let edPrevState = 'lobby';
    const edCustomItems = [];

    function setEditorStatus(msg) {
      const el = document.getElementById('ed-status');
      if (el) { el.textContent = msg; setTimeout(() => { if (el.textContent === msg) el.textContent = ''; }, 2400); }
    }

    function syncEditorInspector() {
      const sel = window._edSelected;
      const body = document.getElementById('ed-props-body');
      const nameEl = document.getElementById('ed-sel-name');
      if (!sel) {
        body.classList.add('opacity-45', 'pointer-events-none');
        nameEl.textContent = 'Sin selección';
        window._edHelper.visible = false;
        return;
      }
      body.classList.remove('opacity-45', 'pointer-events-none');
      nameEl.textContent = sel.userData.edLabel || sel.type || 'Pieza';
      document.getElementById('ed-px').value = sel.position.x.toFixed(1);
      document.getElementById('ed-py').value = sel.position.y.toFixed(1);
      document.getElementById('ed-pz').value = sel.position.z.toFixed(1);
      document.getElementById('ed-sx').value = sel.scale.x.toFixed(2);
      document.getElementById('ed-sy').value = sel.scale.y.toFixed(2);
      document.getElementById('ed-sz').value = sel.scale.z.toFixed(2);
      document.getElementById('ed-ry').value = Math.round(sel.rotation.y * 180 / Math.PI);
      const colMesh = sel.isMesh ? sel : sel.children.find(c => c.isMesh && c.material && c.material.color);
      if (colMesh && colMesh.material && colMesh.material.color) {
        document.getElementById('ed-col').value = '#' + colMesh.material.color.getHexString();
      }
      try {
        const bx = new THREE.Box3().setFromObject(sel);
        const sz = new THREE.Vector3(); bx.getSize(sz);
        const db = document.getElementById('ed-dims-box');
        if (!sel.userData.edAssetId) {
          window._edNextId = (window._edNextId || 450) + 1;
          sel.userData.edAssetId = window._edNextId;
        }
        if (db) db.textContent = `ID: ${sel.userData.edAssetId} • Tamaño: ${sz.x.toFixed(1)} × ${sz.y.toFixed(1)} × ${sz.z.toFixed(1)} m`;
      } catch (_) {}
      window._edHelper.setFromObject(sel);
      window._edHelper.visible = true;
    }

    function selectEditorObj(obj) {
      window._edSelected = obj || null;
      syncEditorInspector();
    }

    const ED_UI_KEY = 'vortex_strike_ui_edits_v2';
    try { localStorage.removeItem('vortex_strike_ui_edits_v1'); } catch (_) {}
    window._edUiEdits = {};
    try { window._edUiEdits = JSON.parse(localStorage.getItem(ED_UI_KEY) || '{}') || {}; } catch (_) { window._edUiEdits = {}; }
    window._edScreen = 'map';
    window._edUiSelEl = null;
    window._edUiSelKey = '';

    function saveUiEdits() {
      try { localStorage.setItem(ED_UI_KEY, JSON.stringify(window._edUiEdits)); } catch (_) {}
    }

    function getUiKey(el) {
      if (!el || el === document.body) return '';
      if (el.id) return '#' + el.id;
      const parts = [];
      let cur = el, depth = 0;
      while (cur && cur.tagName && cur !== document.body && depth < 5) {
        if (cur.id) { parts.unshift('#' + cur.id); break; }
        const parent = cur.parentElement;
        if (!parent) break;
        const idx = Array.prototype.indexOf.call(parent.children, cur);
        parts.unshift(cur.tagName.toLowerCase() + ':nth-child(' + (idx + 1) + ')');
        cur = parent; depth++;
      }
      return parts.join(' > ');
    }

    function applySingleUiEdit(el, ed) {
      if (!el || !ed) return;
      if (ed.text !== undefined && el.children.length === 0) el.textContent = ed.text;
      if (ed.bg && el.id !== 'lobby-overlay' && el.id !== 'hud' && el.id !== 'view-play') el.style.backgroundColor = ed.bg;
      if (ed.fg) el.style.color = ed.fg;
      if (ed.bd) { el.style.borderColor = ed.bd; if (!el.style.borderWidth) el.style.borderWidth = '2px'; }
      const ox = Number(ed.ox || 0), oy = Number(ed.oy || 0), sc = Number(ed.sc || 1);
      el.style.setProperty('--vx-x', ox + 'px');
      el.style.setProperty('--vx-y', oy + 'px');
      el.style.setProperty('--vx-s', String(sc));
      if (ox || oy || sc !== 1) el.style.transform = `translate(${ox}px, ${oy}px) scale(${sc})`;
      ['vx-anim-pulse','vx-anim-glow','vx-anim-bounce','vx-anim-float'].forEach(c => el.classList.remove(c));
      if (ed.anim && ed.anim !== 'none') el.classList.add(ed.anim);
      if (ed.imgUrl) { el.style.backgroundImage = `url(${ed.imgUrl})`; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; }
    }

    function applyAllUiEdits() {
      Object.keys(window._edUiEdits).forEach(sel => {
        try {
          const el = document.querySelector(sel);
          if (el) applySingleUiEdit(el, window._edUiEdits[sel]);
        } catch (_) {}
      });
    }

    function switchStudioTab(t) {
      document.querySelectorAll('.ed-tab-btn').forEach(b => {
        const act = b.dataset.edtab === t;
        b.classList.toggle('bg-sky-600', act);
        b.classList.toggle('text-white', act);
        b.classList.toggle('bg-slate-800', !act);
        b.classList.toggle('text-slate-300', !act);
      });
      ['map','ui','models','tex','export'].forEach(p => {
        const el = document.getElementById('ed-panel-' + p);
        if (el) { el.classList.toggle('hidden', p !== t); el.classList.toggle('flex', p === t); }
      });
    }

    function setEditorScreen(scr) {
      window._edScreen = scr;
      const picker = document.getElementById('ed-home-picker');
      const screenSel = document.getElementById('ed-screen-select');
      const hintBar = document.getElementById('ed-hint-bar');
      if (screenSel) screenSel.value = scr;

      // Clear previous selected UI outline
      if (window._edUiSelEl) window._edUiSelEl.classList.remove('vx-ui-selected');
      window._edUiSelEl = null;

      // Hide all preview overlays first
      ['lobby-overlay','hud','loading-overlay','matchmaking-overlay','shop-modal'].forEach(id => {
        const el = document.getElementById(id); if (el) el.classList.add('hidden');
      });

      if (scr === 'picker') {
        document.body.classList.remove('vx-ui-editing');
        if (picker) picker.classList.remove('hidden');
        lobbyStage.visible = true;
        return;
      }
      if (picker) picker.classList.add('hidden');

      if (scr === 'map') {
        document.body.classList.remove('vx-ui-editing');
        lobbyStage.visible = false;
        vmRoot.visible = false;
        if (typeof currentMapDef !== 'undefined' && currentMapDef) {
          scene.background = new THREE.Color(currentMapDef.sky);
          scene.fog = new THREE.FogExp2(currentMapDef.fog, 0.004);
        }
        edCam.pos.set(0, 18, 36); edCam.yaw = 0; edCam.pitch = -0.38;
        camera.fov = 68; camera.updateProjectionMatrix();
        if (hintBar) hintBar.innerHTML = 'Clic izq: seleccionar pieza · Clic der + arrastrar: girar · <strong class="text-white">WASD</strong> volar · <strong class="text-white">E/Q</strong> subir/bajar';
        switchStudioTab('map');
        setEditorStatus('Editando Mapa 3D');
        return;
      }

      // UI Edit Mode (Lobby, HUD, Loading, Matchmaking, Shop)
      document.body.classList.add('vx-ui-editing');
      lobbyStage.visible = (scr === 'lobby');
      if (scr === 'armory' || scr === 'inventory') {
        document.getElementById('lobby-overlay').classList.remove('hidden');
        setTab(scr);
        if (hintBar) hintBar.innerHTML = 'MODO UI ACTIVO: <strong class="text-amber-300">Haz clic en cualquier tarjeta, botón o arma</strong> para editarla.';
        switchStudioTab('ui');
        setEditorStatus(`Editando sección: ${scr.toUpperCase()}`);
        return;
      }
      const mapId = { lobby: 'lobby-overlay', hud: 'hud', loading: 'loading-overlay', matchmaking: 'matchmaking-overlay', shop: 'shop-modal' }[scr];
      const target = document.getElementById(mapId);
      if (target) target.classList.remove('hidden');
      if (hintBar) hintBar.innerHTML = 'MODO UI ACTIVO: <strong class="text-amber-300">Haz clic en cualquier botón, tarjeta o letra</strong> para editar color, texto, posición o animación.';
      switchStudioTab('ui');
      const uiControls = document.getElementById('ed-ui-el-controls');
      if (uiControls) uiControls.classList.add('opacity-45', 'pointer-events-none');
      document.getElementById('ed-ui-sel-label').textContent = 'Haz clic en algo';
      setEditorStatus(`Editando sección: ${scr.toUpperCase()}`);
    }

    function toggleEditorMode() {
      window._editorMode = !window._editorMode;
      const ov = document.getElementById('editor-overlay');
      const lobby = document.getElementById('lobby-overlay');
      const hud = document.getElementById('hud');
      if (window._editorMode) {
        edPrevState = appState;
        if (document.pointerLockElement) document.exitPointerLock();
        ov.classList.remove('hidden');
        selectEditorObj(null);
        setEditorScreen('picker');
      } else {
        ov.classList.add('hidden');
        document.body.classList.remove('vx-ui-editing');
        if (window._edUiSelEl) window._edUiSelEl.classList.remove('vx-ui-selected');
        window._edHelper.visible = false;
        ['loading-overlay','matchmaking-overlay','shop-modal'].forEach(id => {
          const el = document.getElementById(id); if (el) el.classList.add('hidden');
        });
        if (edPrevState === 'lobby') {
          lobby.classList.remove('hidden');
          hud.classList.add('hidden');
          lobbyStage.visible = true;
        } else {
          lobby.classList.add('hidden');
          hud.classList.remove('hidden');
          lobbyStage.visible = false;
          vmRoot.visible = true;
          requestLock();
        }
      }
    }

    function selectUiElement(el) {
      if (window._edUiSelEl) window._edUiSelEl.classList.remove('vx-ui-selected');
      window._edUiSelEl = el;
      window._edUiSelKey = getUiKey(el);
      el.classList.add('vx-ui-selected');
      const controls = document.getElementById('ed-ui-el-controls');
      if (controls) controls.classList.remove('opacity-45', 'pointer-events-none');
      document.getElementById('ed-ui-sel-label').textContent = (el.id || el.tagName.toLowerCase()).slice(0, 22);
      const ed = window._edUiEdits[window._edUiSelKey] || {};
      const txtInp = document.getElementById('ed-ui-text');
      txtInp.disabled = el.children.length > 0;
      txtInp.value = el.children.length === 0 ? el.textContent.trim() : '';
      document.getElementById('ed-ui-bg').value = ed.bg || '#0f172a';
      document.getElementById('ed-ui-fg').value = ed.fg || '#f8fafc';
      document.getElementById('ed-ui-bd').value = ed.bd || '#38bdf8';
      document.getElementById('ed-ui-ox').value = ed.ox || 0;
      document.getElementById('ed-ui-oy').value = ed.oy || 0;
      document.getElementById('ed-ui-es').value = ed.sc || 1;
      document.getElementById('ed-ui-anim').value = ed.anim || 'none';
      setEditorStatus(`Seleccionado: ${window._edUiSelKey}`);
    }

    function updateUiEditField(patch) {
      if (!window._edUiSelEl || !window._edUiSelKey) return;
      const cur = window._edUiEdits[window._edUiSelKey] || {};
      const next = Object.assign({}, cur, patch);
      window._edUiEdits[window._edUiSelKey] = next;
      applySingleUiEdit(window._edUiSelEl, next);
      saveUiEdits();
    }

    // Intercept clicks inside previewed UI screens when in UI Edit Mode
    document.addEventListener('click', e => {
      if (!window._editorMode || !document.body.classList.contains('vx-ui-editing')) return;
      if (e.target.closest('#editor-overlay')) return;
      const activeContainer = e.target.closest('#lobby-overlay, #hud, #loading-overlay, #matchmaking-overlay, #shop-modal');
      if (!activeContainer) return;
      e.preventDefault();
      e.stopPropagation();
      const svgRoot = e.target.closest ? e.target.closest('svg') : null;
      selectUiElement(svgRoot || e.target);
    }, true);

    function updateEditorCamera(dt) {
      if (window._edScreen !== 'map') return;
      const spd = edKeys['ShiftLeft'] || edKeys['ShiftRight'] ? 28 : 16;
      const fwd = new THREE.Vector3(-Math.sin(edCam.yaw) * Math.cos(edCam.pitch), Math.sin(edCam.pitch), -Math.cos(edCam.yaw) * Math.cos(edCam.pitch));
      const right = new THREE.Vector3(Math.cos(edCam.yaw), 0, -Math.sin(edCam.yaw));
      if (edKeys['KeyW']) edCam.pos.addScaledVector(fwd, spd * dt);
      if (edKeys['KeyS']) edCam.pos.addScaledVector(fwd, -spd * dt);
      if (edKeys['KeyD']) edCam.pos.addScaledVector(right, spd * dt);
      if (edKeys['KeyA']) edCam.pos.addScaledVector(right, -spd * dt);
      if (edKeys['KeyE'] || edKeys['Space']) edCam.pos.y += spd * dt * 0.75;
      if (edKeys['KeyQ']) edCam.pos.y = Math.max(1.0, edCam.pos.y - spd * dt * 0.75);
      camera.position.copy(edCam.pos);
      camera.quaternion.setFromEuler(new THREE.Euler(edCam.pitch, edCam.yaw, 0, 'YXZ'));
    }

    function edSpawnPos() {
      const fwd = new THREE.Vector3(-Math.sin(edCam.yaw), 0, -Math.cos(edCam.yaw));
      return new THREE.Vector3(edCam.pos.x + fwd.x * 12, 0, edCam.pos.z + fwd.z * 12);
    }

    document.getElementById('open-editor-hud').addEventListener('click', toggleEditorMode);
    document.getElementById('open-editor-lobby').addEventListener('click', toggleEditorMode);
    document.getElementById('ed-close').addEventListener('click', toggleEditorMode);
    document.getElementById('ed-picker-close').addEventListener('click', toggleEditorMode);
    document.getElementById('ed-screen-select').addEventListener('change', e => setEditorScreen(e.target.value));
    document.querySelectorAll('.ed-pick-btn').forEach(btn => btn.addEventListener('click', () => setEditorScreen(btn.dataset.edpick)));

    window.addEventListener('keydown', e => {
      if (e.code === 'F9') { e.preventDefault(); toggleEditorMode(); return; }
      if (window._editorMode) edKeys[e.code] = true;
    });
    window.addEventListener('keyup', e => { edKeys[e.code] = false; });

    canvas.addEventListener('contextmenu', e => { if (window._editorMode) e.preventDefault(); });
    canvas.addEventListener('mousedown', e => {
      if (!window._editorMode || window._edScreen !== 'map') return;
      if (e.button === 2) { edCam.dragging = true; edCam.lastX = e.clientX; edCam.lastY = e.clientY; }
      else if (e.button === 0) {
        const ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
        edRay.setFromCamera(ndc, camera);
        const hits = edRay.intersectObjects(mapGroup.children, true);
        if (hits.length > 0) {
          let target = hits[0].object;
          if (window._edSelMode !== 'part') {
            while (target.parent && target.parent !== mapGroup) target = target.parent;
          }
          selectEditorObj(target);
        } else {
          selectEditorObj(null);
        }
      }
    });
    window.addEventListener('mouseup', () => { edCam.dragging = false; });
    window.addEventListener('mousemove', e => {
      if (!window._editorMode || window._edScreen !== 'map' || !edCam.dragging) return;
      edCam.yaw -= (e.clientX - edCam.lastX) * 0.005;
      edCam.pitch = Math.max(-1.4, Math.min(1.4, edCam.pitch - (e.clientY - edCam.lastY) * 0.005));
      edCam.lastX = e.clientX; edCam.lastY = e.clientY;
    });

    ['ed-px','ed-py','ed-pz','ed-sx','ed-sy','ed-sz','ed-ry','ed-col'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        const s = window._edSelected; if (!s) return;
        s.position.set(parseFloat(document.getElementById('ed-px').value)||0, parseFloat(document.getElementById('ed-py').value)||0, parseFloat(document.getElementById('ed-pz').value)||0);
        s.scale.set(Math.max(0.1, parseFloat(document.getElementById('ed-sx').value)||1), Math.max(0.1, parseFloat(document.getElementById('ed-sy').value)||1), Math.max(0.1, parseFloat(document.getElementById('ed-sz').value)||1));
        s.rotation.y = (parseFloat(document.getElementById('ed-ry').value)||0) * Math.PI / 180;
        const hex = document.getElementById('ed-col').value;
        s.traverse(c => { if (c.isMesh && c.material && c.material.color) c.material.color.set(hex); });
        window._edHelper.setFromObject(s);
      });
    });

    // UI Element inspector inputs
    document.getElementById('ed-ui-text').addEventListener('input', e => updateUiEditField({ text: e.target.value }));
    document.getElementById('ed-ui-bg').addEventListener('input', e => updateUiEditField({ bg: e.target.value }));
    document.getElementById('ed-ui-fg').addEventListener('input', e => updateUiEditField({ fg: e.target.value }));
    document.getElementById('ed-ui-bd').addEventListener('input', e => updateUiEditField({ bd: e.target.value }));
    document.getElementById('ed-ui-ox').addEventListener('input', e => updateUiEditField({ ox: parseFloat(e.target.value) || 0 }));
    document.getElementById('ed-ui-oy').addEventListener('input', e => updateUiEditField({ oy: parseFloat(e.target.value) || 0 }));
    document.getElementById('ed-ui-es').addEventListener('input', e => updateUiEditField({ sc: Math.max(0.5, parseFloat(e.target.value) || 1) }));
    document.getElementById('ed-ui-anim').addEventListener('change', e => updateUiEditField({ anim: e.target.value }));
    document.getElementById('ed-ui-el-img').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f || !window._edUiSelEl) return;
      const url = URL.createObjectURL(f);
      if (window._edUiSelEl.tagName && window._edUiSelEl.tagName.toLowerCase() === 'svg') {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'w-full h-full object-contain rounded';
        img.style.width = (window._edUiSelEl.getBoundingClientRect().width || 112) + 'px';
        img.style.height = (window._edUiSelEl.getBoundingClientRect().height || 144) + 'px';
        window._edUiSelEl.replaceWith(img);
        selectUiElement(img);
      } else {
        updateUiEditField({ imgUrl: url });
      }
      setEditorStatus(`Imagen reemplazada: ${f.name} → assets/ui/`);
    });
    document.getElementById('ed-ui-reset-el').addEventListener('click', () => {
      if (!window._edUiSelKey) return;
      delete window._edUiEdits[window._edUiSelKey];
      saveUiEdits();
      setEditorStatus('Elemento restablecido (recarga para ver original)');
    });
    document.getElementById('ed-ui-clear-all').addEventListener('click', () => {
      window._edUiEdits = {};
      saveUiEdits();
      setEditorStatus('Cambios UI borrados (recarga la página)');
    });

    document.getElementById('ed-add-box').addEventListener('click', () => {
      const p = edSpawnPos();
      const m = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 3), new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.65 }));
      m.position.set(p.x, 1.1, p.z); m.castShadow = true; m.receiveShadow = true;
      m.userData.edLabel = 'Bloque'; mapGroup.add(m); edCustomItems.push(m);
      selectEditorObj(m); setEditorStatus('Bloque creado');
    });
    document.getElementById('ed-add-house').addEventListener('click', () => {
      const p = edSpawnPos();
      const g = new THREE.Group(); g.userData.edLabel = 'Casa';
      const walls = new THREE.Mesh(new THREE.BoxGeometry(9, 4.8, 9), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72 }));
      walls.position.y = 2.4; walls.castShadow = true;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.55, 9.6), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 }));
      roof.position.y = 5.05;
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.8, 0.3), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      door.position.set(0, 1.4, 4.5);
      g.add(walls, roof, door); g.position.set(p.x, 0, p.z);
      mapGroup.add(g); edCustomItems.push(g);
      selectEditorObj(g); setEditorStatus('Casa creada (9×4.8×9 m)');
    });
    document.getElementById('ed-add-tree').addEventListener('click', () => {
      const p = edSpawnPos();
      const g = new THREE.Group(); g.userData.edLabel = 'Árbol';
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 4, 7), new THREE.MeshStandardMaterial({ color: 0x6f5135 })); tr.position.y = 2;
      const cr = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 0), new THREE.MeshStandardMaterial({ color: 0x2d7a4f })); cr.position.y = 4.6;
      g.add(tr, cr); g.position.set(p.x, 0, p.z);
      mapGroup.add(g); edCustomItems.push(g);
      selectEditorObj(g); setEditorStatus('Árbol creado');
    });
    document.getElementById('ed-dup').addEventListener('click', () => {
      const s = window._edSelected; if (!s) return;
      const c = s.clone(); c.position.x += 2.5; c.userData.edLabel = (s.userData.edLabel || 'Pieza') + ' (copia)';
      mapGroup.add(c); edCustomItems.push(c); selectEditorObj(c); setEditorStatus('Pieza duplicada');
    });
    document.getElementById('ed-del').addEventListener('click', () => {
      const s = window._edSelected; if (!s) return;
      mapGroup.remove(s);
      const idx = edCustomItems.indexOf(s); if (idx !== -1) edCustomItems.splice(idx, 1);
      selectEditorObj(null); setEditorStatus('Pieza eliminada');
    });
    document.getElementById('ed-export').addEventListener('click', () => {
      const payload = {
        mapIndex: parseInt((document.getElementById('ed-map-select') || {}).value || '0', 10),
        mapItems: edCustomItems.map(o => ({
          tipo: o.userData.edLabel || 'Pieza',
          pos: [Number(o.position.x.toFixed(2)), Number(o.position.y.toFixed(2)), Number(o.position.z.toFixed(2))],
          scale: [Number(o.scale.x.toFixed(2)), Number(o.scale.y.toFixed(2)), Number(o.scale.z.toFixed(2))],
          rotY: Math.round(o.rotation.y * 180 / Math.PI)
        })),
        uiEdits: window._edUiEdits
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'vortex_studio_export.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setEditorStatus(`Exportado (${payload.mapItems.length} piezas + UI)`);
    });

    window._edMixers = [];
    document.querySelectorAll('.ed-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchStudioTab(btn.dataset.edtab));
    });

    const edMapSel = document.getElementById('ed-map-select');
    if (edMapSel) {
      edMapSel.addEventListener('change', () => {
        const idx = parseInt(edMapSel.value, 10) || 0;
        const m = WORLDS.vortex.maps[idx] || WORLDS.vortex.maps[0];
        buildWorldMap('vortex', m);
        scene.background = new THREE.Color(m.sky);
        scene.fog = new THREE.FogExp2(m.fog, 0.004);
        selectEditorObj(null);
        setEditorStatus(`Mapa cargado: ${m.name}`);
      });
    }

    function loadLocalGLB(file, asHero) {
      if (!file || typeof THREE.GLTFLoader === 'undefined') return;
      const url = URL.createObjectURL(file);
      const loader = new THREE.GLTFLoader();
      loader.load(url, gltf => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3(); box.getSize(size);
        const targetH = asHero ? 2.02 : 4.2;
        const sc = targetH / Math.max(0.01, size.y);
        model.scale.setScalar(sc);
        model.position.y = -box.min.y * sc;
        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          mixer.clipAction(gltf.animations[0]).play();
          window._edMixers.push(mixer);
          document.getElementById('ed-anim-list').textContent = `Animación activa: ${gltf.animations[0].name || 'Clip 1'} (${gltf.animations.length} clips)`;
        } else {
          document.getElementById('ed-anim-list').textContent = `Cargado sin animaciones: ${file.name}`;
        }
        if (asHero) {
          while (lobbyHeroPivot.children.length) lobbyHeroPivot.remove(lobbyHeroPivot.children[0]);
          lobbyHeroPivot.add(model);
          setEditorStatus(`Modelo en Lobby: ${file.name} → assets/models/`);
        } else {
          const p = edSpawnPos();
          model.position.x = p.x; model.position.z = p.z;
          model.userData.edLabel = file.name;
          mapGroup.add(model); edCustomItems.push(model); selectEditorObj(model);
          setEditorStatus(`GLB añadido: ${file.name} → assets/models/`);
        }
      }, undefined, () => setEditorStatus('Error al cargar el archivo .GLB/.GLTF'));
    }

    document.getElementById('ed-glb-map').addEventListener('change', e => loadLocalGLB(e.target.files[0], false));
    document.getElementById('ed-glb-hero').addEventListener('change', e => loadLocalGLB(e.target.files[0], true));

    document.getElementById('ed-tex-file').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f || !window._edSelected) { setEditorStatus('Primero selecciona una pieza del mapa'); return; }
      const tex = new THREE.TextureLoader().load(URL.createObjectURL(f));
      window._edSelected.traverse(c => { if (c.isMesh && c.material) { c.material.map = tex; c.material.needsUpdate = true; } });
      setEditorStatus(`Textura aplicada: ${f.name} → assets/textures/`);
    });

    document.getElementById('ed-gif-shop').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const url = URL.createObjectURL(f);
      const shopCard = document.querySelector('#shop-modal > div');
      if (shopCard) { shopCard.style.backgroundImage = `url(${url})`; shopCard.style.backgroundSize = 'cover'; }
      setEditorStatus(`Marco GIF en Tienda: ${f.name} → assets/gifs/`);
    });

    document.getElementById('ed-bg-load').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const url = URL.createObjectURL(f);
      const loadOv = document.getElementById('loading-overlay');
      if (loadOv) { loadOv.style.backgroundImage = `linear-gradient(rgba(10,16,30,0.65),rgba(10,16,30,0.82)), url(${url})`; loadOv.style.backgroundSize = 'cover'; }
      setEditorStatus(`Fondo de carga: ${f.name} → assets/ui/`);
    });

    document.getElementById('ed-ui-accent').addEventListener('input', e => { document.documentElement.style.setProperty('--accent', e.target.value); });
    document.getElementById('ed-ui-opacity').addEventListener('input', e => { const h = document.getElementById('hud'); if (h) h.style.opacity = e.target.value; });
    document.getElementById('ed-ui-scale').addEventListener('input', e => { const s = document.getElementById('hud-scaler'); if (s) s.style.transform = `scale(${e.target.value})`; });

    document.getElementById('ed-import-json').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(r.result);
          const items = Array.isArray(parsed) ? parsed : (parsed.mapItems || []);
          items.forEach(it => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 3), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
            m.position.set(it.pos[0], it.pos[1], it.pos[2]);
            m.scale.set(it.scale[0], it.scale[1], it.scale[2]);
            m.rotation.y = (it.rotY || 0) * Math.PI / 180;
            m.userData.edLabel = it.tipo || 'Importado';
            mapGroup.add(m); edCustomItems.push(m);
          });
          if (parsed.uiEdits && typeof parsed.uiEdits === 'object') {
            window._edUiEdits = Object.assign({}, window._edUiEdits, parsed.uiEdits);
            saveUiEdits(); applyAllUiEdits();
          }
          setEditorStatus(`Importadas ${items.length} piezas + cambios UI`);
        } catch (_) { setEditorStatus('JSON inválido'); }
      };
      r.readAsText(f);
    });


    // ---- v29: On-screen Drag/Resize Handles, Copy/Paste Props, Draggable Inspector, Squad Chat, Live Ping/FPS, Custom Weapons ----
    window._edCopiedProps = null;
    const tBox = document.getElementById('vx-transform-box');
    const tMove = document.getElementById('vx-transform-move');

    function updateTransformBox() {
      if (!tBox || !window._editorMode || !document.body.classList.contains('vx-ui-editing') || !window._edUiSelEl) {
        if (tBox) tBox.classList.add('hidden');
        return;
      }
      const r = window._edUiSelEl.getBoundingClientRect();
      tBox.classList.remove('hidden');
      tBox.style.left = r.left + 'px';
      tBox.style.top = r.top + 'px';
      tBox.style.width = Math.max(12, r.width) + 'px';
      tBox.style.height = Math.max(12, r.height) + 'px';
    }

    // Wrap selectUiElement & applySingleUiEdit to support W/H/Border/Radius/Style/Handles
    const _origApplySingle = applySingleUiEdit;
    applySingleUiEdit = function(el, ed) {
      if (!el || !ed) return;
      _origApplySingle(el, ed);
      if (ed.w) el.style.width = ed.w + 'px';
      if (ed.h) el.style.height = ed.h + 'px';
      if (ed.bw !== undefined && ed.bw !== '') { el.style.borderWidth = ed.bw + 'px'; el.style.borderStyle = ed.bs || 'solid'; }
      if (ed.br !== undefined && ed.br !== '') el.style.borderRadius = ed.br + 'px';
      if (window._edUiSelEl === el) setTimeout(updateTransformBox, 10);
    };

    const _origSelectUi = selectUiElement;
    selectUiElement = function(el) {
      _origSelectUi(el);
      const r = el.getBoundingClientRect();
      const ed = window._edUiEdits[window._edUiSelKey] || {};
      document.getElementById('ed-ui-w').value = Math.round(ed.w || r.width);
      document.getElementById('ed-ui-h').value = Math.round(ed.h || r.height);
      document.getElementById('ed-ui-bw').value = ed.bw || 0;
      document.getElementById('ed-ui-br').value = ed.br !== undefined ? ed.br : 8;
      document.getElementById('ed-ui-bs').value = ed.bs || 'solid';
      // Allow editing text even when element has small icon children if direct text node exists
      const txtInp = document.getElementById('ed-ui-text');
      const leafText = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim().length > 0);
      if (leafText) { txtInp.disabled = false; txtInp.value = leafText.textContent.trim(); }
      updateTransformBox();
    };

    // Hide transform box when closing editor or changing screen
    const _origSetScr = setEditorScreen;
    setEditorScreen = function(scr) { _origSetScr(scr); updateTransformBox(); };

    // Move handle + corner resize handles
    let _dragMode = null, _dragStartX = 0, _dragStartY = 0, _startOx = 0, _startOy = 0, _startW = 0, _startH = 0;
    if (tMove) {
      tMove.addEventListener('mousedown', e => {
        if (!window._edUiSelEl) return;
        e.preventDefault(); e.stopPropagation();
        _dragMode = 'move'; _dragStartX = e.clientX; _dragStartY = e.clientY;
        const ed = window._edUiEdits[window._edUiSelKey] || {};
        _startOx = Number(ed.ox || 0); _startOy = Number(ed.oy || 0);
      });
    }
    document.querySelectorAll('.vx-rh').forEach(rh => {
      rh.addEventListener('mousedown', e => {
        if (!window._edUiSelEl) return;
        e.preventDefault(); e.stopPropagation();
        _dragMode = 'resize-' + rh.dataset.rh;
        _dragStartX = e.clientX; _dragStartY = e.clientY;
        const r = window._edUiSelEl.getBoundingClientRect();
        _startW = r.width; _startH = r.height;
      });
    });
    window.addEventListener('mousemove', e => {
      if (!_dragMode || !window._edUiSelEl) return;
      const dx = e.clientX - _dragStartX, dy = e.clientY - _dragStartY;
      if (_dragMode === 'move') {
        const ox = Math.round(_startOx + dx), oy = Math.round(_startOy + dy);
        document.getElementById('ed-ui-ox').value = ox;
        document.getElementById('ed-ui-oy').value = oy;
        updateUiEditField({ ox, oy });
      } else if (_dragMode.startsWith('resize-')) {
        const dir = _dragMode.replace('resize-', '');
        const w = Math.max(24, Math.round(_startW + (dir.includes('w') ? -dx : dx)));
        const h = Math.max(20, Math.round(_startH + (dir.includes('n') ? -dy : dy)));
        document.getElementById('ed-ui-w').value = w;
        document.getElementById('ed-ui-h').value = h;
        updateUiEditField({ w, h });
      }
      updateTransformBox();
    });
    window.addEventListener('mouseup', () => { _dragMode = null; });

    // Draggable & collapsible inspector window
    const inspWin = document.getElementById('ed-inspector-win');
    const inspDrag = document.getElementById('ed-inspector-drag');
    const inspMin = document.getElementById('ed-inspector-min');
    const inspBody = document.getElementById('ed-inspector-body');
    let _iDrag = false, _iOffX = 0, _iOffY = 0;
    if (inspDrag && inspWin) {
      inspDrag.addEventListener('mousedown', e => {
        if (e.target === inspMin) return;
        _iDrag = true;
        const r = inspWin.getBoundingClientRect();
        _iOffX = e.clientX - r.left; _iOffY = e.clientY - r.top;
      });
      window.addEventListener('mousemove', e => {
        if (!_iDrag) return;
        inspWin.style.left = Math.max(8, Math.min(window.innerWidth - 180, e.clientX - _iOffX)) + 'px';
        inspWin.style.top = Math.max(8, Math.min(window.innerHeight - 60, e.clientY - _iOffY)) + 'px';
        inspWin.style.right = 'auto';
      });
      window.addEventListener('mouseup', () => { _iDrag = false; });
    }
    if (inspMin && inspBody) {
      inspMin.addEventListener('click', () => {
        const hidden = inspBody.classList.toggle('hidden');
        inspMin.textContent = hidden ? '+' : '−';
      });
    }

    // Extra UI property listeners
    document.getElementById('ed-ui-w').addEventListener('input', e => updateUiEditField({ w: Math.max(16, parseInt(e.target.value,10) || 16) }));
    document.getElementById('ed-ui-h').addEventListener('input', e => updateUiEditField({ h: Math.max(16, parseInt(e.target.value,10) || 16) }));
    document.getElementById('ed-ui-bw').addEventListener('input', e => updateUiEditField({ bw: Math.max(0, parseInt(e.target.value,10) || 0) }));
    document.getElementById('ed-ui-br').addEventListener('input', e => updateUiEditField({ br: Math.max(0, parseInt(e.target.value,10) || 0) }));
    document.getElementById('ed-ui-bs').addEventListener('change', e => updateUiEditField({ bs: e.target.value }));
    document.getElementById('ed-ui-parent').addEventListener('click', () => {
      if (!window._edUiSelEl || !window._edUiSelEl.parentElement) return;
      const p = window._edUiSelEl.parentElement;
      if (['lobby-overlay','hud','loading-overlay','matchmaking-overlay','shop-modal'].includes(window._edUiSelEl.id)) return;
      selectUiElement(p);
    });
    document.getElementById('ed-ui-copy-props').addEventListener('click', () => {
      if (!window._edUiSelEl) { setEditorStatus('Primero selecciona un elemento'); return; }
      const r = window._edUiSelEl.getBoundingClientRect();
      const ed = window._edUiEdits[window._edUiSelKey] || {};
      const sheet = {
        elemento: window._edUiSelKey,
        anchura_px: Math.round(ed.w || r.width),
        altura_px: Math.round(ed.h || r.height),
        mover_x_px: ed.ox || 0,
        mover_y_px: ed.oy || 0,
        escala: ed.sc || 1,
        fondo: ed.bg || 'actual',
        letra: ed.fg || 'actual',
        borde_color: ed.bd || 'actual',
        borde_grosor_px: ed.bw || 0,
        borde_radio_px: ed.br !== undefined ? ed.br : 8,
        animacion: ed.anim || 'none'
      };
      window._edCopiedProps = Object.assign({}, ed, { w: sheet.anchura_px, h: sheet.altura_px });
      delete window._edCopiedProps.text;
      const formatted = JSON.stringify(sheet, null, 2);
      const pv = document.getElementById('ed-copy-preview');
      if (pv) { pv.value = formatted; pv.classList.remove('hidden'); pv.select(); }
      try { navigator.clipboard.writeText(formatted); } catch (_) {}
      setEditorStatus('Propiedades copiadas al portapapeles (listas para pegar afuera)');
    });
    document.getElementById('ed-ui-paste-props').addEventListener('click', () => {
      if (!window._edUiSelEl || !window._edCopiedProps) { setEditorStatus('Primero copia propiedades de otro elemento'); return; }
      updateUiEditField(window._edCopiedProps);
      selectUiElement(window._edUiSelEl);
      setEditorStatus('Propiedades pegadas');
    });
    document.getElementById('ed-ui-screen-bg').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const url = URL.createObjectURL(f);
      const mapId = { lobby: 'lobby-overlay', hud: 'hud', loading: 'loading-overlay', matchmaking: 'matchmaking-overlay', shop: 'shop-modal' }[window._edScreen] || 'lobby-overlay';
      const el = document.getElementById(mapId);
      if (el) { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; }
      setEditorStatus(`Fondo completo aplicado: ${f.name}`);
    });

    // Override text input so leaf text node updates even inside buttons with icons
    const _txtEl = document.getElementById('ed-ui-text');
    _txtEl.addEventListener('input', e => {
      if (!window._edUiSelEl) return;
      const leaf = Array.from(window._edUiSelEl.childNodes).find(n => n.nodeType === 3 && n.textContent.trim().length > 0);
      if (leaf) leaf.textContent = e.target.value;
    });

    // Custom Weapon Creator
    document.getElementById('ed-wpn-add').addEventListener('click', () => {
      const name = (document.getElementById('ed-wpn-name').value || '').trim();
      if (!name) { setEditorStatus('Escribe un nombre para el arma'); return; }
      const id = 'custom_' + name.toLowerCase().replace(/[^a-z0-9]/g, '_');
      const dmg = Math.max(5, parseInt(document.getElementById('ed-wpn-dmg').value, 10) || 20);
      const hs = Math.max(dmg, parseInt(document.getElementById('ed-wpn-hs').value, 10) || 90);
      const mag = Math.max(5, parseInt(document.getElementById('ed-wpn-mag').value, 10) || 30);
      const cat = document.getElementById('ed-wpn-cat').value;
      const entry = { id, name: name.toUpperCase(), dmg, hsDmg: hs, rate: cat === 'primary' ? 0.1 : 0.068, range: cat === 'primary' ? 130 : 88, mag, res: mag * 5, reload: 1.3, recoil: 0.01, spread: 0.012, speed: cat === 'primary' ? 1.0 : 1.06, adsFov: 54, desc: `${dmg} / ${hs} HS` };
      if (cat === 'primary') { PRIMARIES[id] = entry; } else { SECONDARIES[id] = entry; }
      if (typeof renderArmoryGrids === 'function') renderArmoryGrids();
      document.getElementById('ed-wpn-name').value = '';
      setEditorStatus(`Arma agregada a Armería: ${entry.name}`);
    });

    // ---- Squad Leave / Disband / Request + Real Team Chat ----
    let _chatHistory = [];
    function renderSquadCard() {
      const list = document.getElementById('squad-members-list');
      const leaveRow = document.getElementById('squad-leave-row');
      const cntLbl = document.getElementById('squad-count-lbl');
      if (!list || !cntLbl) return;
      const friends = cfg.friends || [];
      cntLbl.textContent = `${Math.min(5, 1 + friends.length)} / 5`;
      let html = `<div class="flex items-center justify-between px-2 py-1 rounded bg-slate-900/80 border border-sky-400/35 text-[11px]"><div class="flex items-center gap-1.5 font-bold text-white truncate"><span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span><span>${cfg.name || 'XESS20'}</span><span class="text-amber-300 text-[10px]">👑</span></div><span class="px-1.5 py-0.5 rounded bg-violet-600/70 text-[8px] text-white font-display font-bold">LÍDER</span></div>`;
      friends.slice(0, 4).forEach(f => {
        html += `<div class="flex items-center justify-between px-2 py-1 rounded bg-slate-900/65 border border-slate-600/40 text-[10px]"><div class="flex items-center gap-1.5 text-slate-100 truncate"><span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span><span>${f}</span></div><span class="text-[8px] text-sky-300">MIEMBRO</span></div>`;
      });
      list.innerHTML = html;
      if (leaveRow) leaveRow.classList.toggle('hidden', friends.length === 0);
    }
    function clearSquadChat() {
      _chatHistory = [];
      const log = document.getElementById('lobby-chat-log');
      if (log) { log.innerHTML = ''; log.classList.add('hidden'); }
    }
    function pushChatMsg(sender, msg) {
      const log = document.getElementById('lobby-chat-log');
      if (!log) return;
      _chatHistory.push({ sender, msg });
      log.classList.remove('hidden');
      const d = document.createElement('div');
      d.innerHTML = `<strong class="text-sky-300">${sender}:</strong> <span class="text-slate-100">${msg}</span>`;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
    }
    const chatForm = document.getElementById('lobby-chat-form');
    const chatInp = document.getElementById('lobby-chat-input');
    if (chatForm && chatInp) {
      chatForm.addEventListener('submit', e => {
        e.preventDefault();
        const txt = chatInp.value.trim();
        if (!txt) return;
        pushChatMsg(cfg.name || 'XESS20', txt);
        chatInp.value = '';
      });
    }
    const sqLeave = document.getElementById('squad-leave-btn');
    const sqDisband = document.getElementById('squad-disband-btn');
    const sqReq = document.getElementById('squad-req-btn');
    if (sqLeave) sqLeave.addEventListener('click', () => { cfg.friends = []; saveCfg(); renderSquadCard(); syncSquad3D(); clearSquadChat(); SFX.click(); });
    if (sqDisband) sqDisband.addEventListener('click', () => { cfg.friends = []; saveCfg(); renderSquadCard(); syncSquad3D(); clearSquadChat(); SFX.click(); });
    if (sqReq) sqReq.addEventListener('click', () => {
      if (!cfg.friends) cfg.friends = [];
      const bot = 'Mate_' + (10 + Math.floor(Math.random() * 89));
      if (cfg.friends.length < 4 && !cfg.friends.includes(bot)) {
        cfg.friends.push(bot); saveCfg(); renderSquadCard(); syncSquad3D();
        pushChatMsg('Sistema', `${bot} se unió a tu escuadra.`);
      }
      SFX.click();
    });
    renderSquadCard();

    // ---- Live Dynamic Ping (ms) & Real FPS Counter ----
    let _fpsFrames = 0, _fpsLast = performance.now(), _curPing = 31;
    function tickFps() {
      _fpsFrames++;
      const now = performance.now();
      if (now - _fpsLast >= 500) {
        const fps = Math.round((_fpsFrames * 1000) / (now - _fpsLast));
        _fpsFrames = 0; _fpsLast = now;
        const fEl = document.getElementById('lobby-fps-val');
        if (fEl) fEl.textContent = fps + ' FPS';
      }
      requestAnimationFrame(tickFps);
    }
    requestAnimationFrame(tickFps);
    setInterval(() => {
      _curPing = Math.max(18, Math.min(98, _curPing + Math.round((Math.random() - 0.48) * 7)));
      const pEl = document.getElementById('lobby-ping-val');
      if (!pEl) return;
      const bars = _curPing < 45 ? '▂▄▆' : (_curPing < 75 ? '▂▄' : '▂');
      pEl.textContent = `${bars} ${_curPing} ms`;
      pEl.className = 'font-display font-bold ' + (_curPing < 45 ? 'text-emerald-400' : (_curPing < 75 ? 'text-amber-300' : 'text-rose-400'));
    }, 1200);



    // ---- v31: 3D Group/Part Selection Mode, Arrow Nudge, R Rotate, F Focus, Quick Texture ----
    window._edSelMode = 'group';
    const smG = document.getElementById('ed-selmode-group');
    const smP = document.getElementById('ed-selmode-part');
    function setSelMode(m) {
      window._edSelMode = m;
      if (smG) { smG.className = m === 'group' ? 'py-1 rounded bg-sky-600 text-white text-[9px] font-bold cursor-pointer' : 'py-1 rounded bg-slate-800 text-slate-300 text-[9px] font-bold cursor-pointer'; }
      if (smP) { smP.className = m === 'part' ? 'py-1 rounded bg-sky-600 text-white text-[9px] font-bold cursor-pointer' : 'py-1 rounded bg-slate-800 text-slate-300 text-[9px] font-bold cursor-pointer'; }
      setEditorStatus(m === 'group' ? 'Modo: Grupo completo (casa/árbol entero)' : 'Modo: Pieza suelta (pared/puerta)');
    }
    if (smG) smG.addEventListener('click', () => setSelMode('group'));
    if (smP) smP.addEventListener('click', () => setSelMode('part'));

    function focusSelected3D() {
      const s = window._edSelected; if (!s) return;
      const bx = new THREE.Box3().setFromObject(s);
      const sz = new THREE.Vector3(); bx.getSize(sz);
      const c = new THREE.Vector3(); bx.getCenter(c);
      const dist = Math.max(8, Math.max(sz.x, sz.y, sz.z) * 1.45);
      edCam.pos.set(c.x, c.y + dist * 0.45, c.z + dist);
      edCam.yaw = 0; edCam.pitch = -0.35;
      setEditorStatus('Cámara enfocada en pieza');
    }
    const focBtn = document.getElementById('ed-focus');
    if (focBtn) focBtn.addEventListener('click', focusSelected3D);

    const texQuick = document.getElementById('ed-tex-quick');
    if (texQuick) {
      texQuick.addEventListener('change', e => {
        const f = e.target.files[0]; if (!f || !window._edSelected) { setEditorStatus('Primero selecciona el piso o una pieza'); return; }
        const tex = new THREE.TextureLoader().load(URL.createObjectURL(f));
        if (window._edSelected.userData && window._edSelected.userData.isFloor) {
          tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 16);
        }
        window._edSelected.traverse(c => { if (c.isMesh && c.material) { c.material.map = tex; c.material.needsUpdate = true; } });
        setEditorStatus(`Textura aplicada: ${f.name} → assets/textures/`);
      });
    }

    window.addEventListener('keydown', e => {
      if (!window._editorMode || window._edScreen !== 'map' || !window._edSelected) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const s = window._edSelected, step = e.shiftKey ? 2.0 : 0.5;
      if (e.code === 'KeyF') { e.preventDefault(); focusSelected3D(); return; }
      if (e.code === 'KeyR') { e.preventDefault(); s.rotation.y += Math.PI / 12; syncEditorInspector(); return; }
      if (e.code === 'ArrowLeft') { e.preventDefault(); s.position.x -= step; syncEditorInspector(); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); s.position.x += step; syncEditorInspector(); }
      else if (e.code === 'ArrowUp') { e.preventDefault(); s.position.z -= step; syncEditorInspector(); }
      else if (e.code === 'ArrowDown') { e.preventDefault(); s.position.z += step; syncEditorInspector(); }
    });


    // ---- v34: Misiones (200 pts) + Pase de Batalla Gratuito (100 Niveles) ----
    const BP_KEY = 'vortex_strike_bp_v1';
    let bpState = { pts: 0, done: {}, claimed: {} };
    try { bpState = Object.assign(bpState, JSON.parse(localStorage.getItem(BP_KEY) || '{}')); } catch (_) {}
    function saveBp() { try { localStorage.setItem(BP_KEY, JSON.stringify(bpState)); } catch (_) {} }

    const MISSIONS_DAILY = [
      { id:'d1', title:'Juega 1 partida', desc:'Entra a cualquier modo y completa una ronda.', pts:20 },
      { id:'d2', title:'Elimina 3 enemigos', desc:'Consigue 3 bajas en partida.', pts:20 },
      { id:'d3', title:'Usa 1 Escudo o Botiquín', desc:'Pulsa [4] o [E] durante una ronda.', pts:20 },
      { id:'d4', title:'Construye 2 muros', desc:'Coloca muros con [Q] en combate.', pts:20 }
    ];
    const MISSIONS_WEEKLY = [
      { id:'w1', title:'Gana 3 partidas', desc:'Victoria en 1v1 o 5v5.', pts:30 },
      { id:'w2', title:'Elimina 15 enemigos', desc:'Bajas acumuladas de la semana.', pts:30 },
      { id:'w3', title:'Consigue 5 disparos a la cabeza', desc:'Disparos precisos en partida.', pts:30 },
      { id:'w4', title:'Juega en 3 mapas distintos', desc:'Distrito Cero, Puerto, Ártica, Desierto o Fortaleza.', pts:30 }
    ];

    function renderMissionCard(m) {
      const isDone = !!bpState.done[m.id];
      const isWeekly = String(m.id || '').startsWith('w');
      const mIcon = isWeekly ? './assets/ui/607_icono_mision_semanal.png' : './assets/ui/607_icono_mision_diaria.png';
      return `<div class="p-3 rounded bg-slate-900/80 border ${isDone ? 'border-emerald-400/70' : 'border-slate-600/60'} flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${mIcon}" alt="" class="w-7 h-7 object-contain shrink-0 rounded" onerror="this.style.display='none'"/>
          <div class="min-w-0">
            <div class="font-display font-bold text-xs text-white">${m.title}</div>
            <div class="text-[10px] text-slate-300">${m.desc}</div>
          </div>
        </div>
        <button data-mid="${m.id}" data-mpts="${m.pts}" class="mission-claim-btn px-2.5 py-1 rounded text-[10px] font-bold shrink-0 cursor-pointer ${isDone ? 'bg-emerald-600/40 text-emerald-200 cursor-default' : 'bg-amber-500 hover:bg-amber-400 text-slate-950'}">${isDone ? '✓ +' + m.pts : 'Reclamar +' + m.pts}</button>
      </div>`;
    }
    function renderMissions() {
      const dl = document.getElementById('missions-daily-list');
      const wl = document.getElementById('missions-weekly-list');
      const pl = document.getElementById('bp-points-lbl');
      if (pl) pl.textContent = String(bpState.pts);
      if (dl) dl.innerHTML = MISSIONS_DAILY.map(renderMissionCard).join('');
      if (wl) wl.innerHTML = MISSIONS_WEEKLY.map(renderMissionCard).join('');
      document.querySelectorAll('.mission-claim-btn').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.mid, pts = parseInt(b.dataset.mpts, 10) || 0;
        if (bpState.done[id]) return;
        bpState.done[id] = true; bpState.pts = Math.min(200, (bpState.pts || 0) + pts);
        saveBp(); SFX.init(); SFX.click(); renderMissions();
      }));
    }

    const BP_REWARD_TYPES = [
      { type:'Créditos', label:'+$200 Créditos', icon:'💵', img:'./assets/ui/602_icono_creditos.png', idBase:601 },
      { type:'Marco', label:'Marco Especial', icon:'🖼', img:'./assets/ui/603_icono_marco.png', idBase:602 },
      { type:'Color Arma', label:'Estilo Táctico', icon:'🎨', img:'./assets/ui/604_icono_estilo_arma.png', idBase:603 },
      { type:'Emblema', label:'Insignia', icon:'🏅', img:'./assets/ui/605_icono_insignia.png', idBase:604 },
      { type:'Skin Base', label:'Recompensa Épica', icon:'⭐', img:'./assets/ui/606_recompensa_epica_100.png', idBase:605 }
    ];
    function renderBattlePass() {
      const grid = document.getElementById('bp-grid');
      const tier = Math.min(100, bpState.pts || 0);
      const tLbl = document.getElementById('bp-tier-lbl');
      const fill = document.getElementById('bp-progress-fill');
      if (tLbl) tLbl.textContent = `Nivel ${tier} / 100 (${bpState.pts || 0} pts)`;
      if (fill) fill.style.width = tier + '%';
      if (!grid) return;
      let html = '';
      for (let i = 1; i <= 100; i++) {
        const rw = BP_REWARD_TYPES[(i - 1) % BP_REWARD_TYPES.length];
        const unlocked = tier >= i;
        const claimed = !!bpState.claimed[i];
        const epicImg = (i === 25) ? './assets/ui/606_recompensa_epica_25.png'
          : (i === 50) ? './assets/ui/606_recompensa_epica_50.png'
          : (i === 75) ? './assets/ui/606_recompensa_epica_75.png'
          : (i === 100) ? './assets/ui/606_recompensa_epica_100.png' : rw.img;
        const iconHtml = (typeof SFX !== 'undefined' && SFX._isHttp && SFX._isHttp() && epicImg)
          ? `<img src="${epicImg}" alt="" class="w-8 h-8 object-contain mx-auto my-0.5" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'"/><span class="text-lg leading-none my-0.5" style="display:none">${rw.icon}</span>`
          : `<div class="text-lg leading-none my-0.5">${rw.icon}</div>`;
        html += `<div class="p-2.5 rounded-md border ${unlocked ? (claimed ? 'border-emerald-400/70 bg-emerald-950/35' : 'border-amber-400 bg-amber-950/35') : 'border-slate-700 bg-slate-900/65 opacity-75'} flex flex-col justify-between text-center gap-1">
          <div class="text-[9px] font-display font-bold uppercase ${unlocked ? 'text-amber-300' : 'text-slate-400'}">Nivel ${i}</div>
          ${iconHtml}
          <div class="text-[10px] font-bold text-white leading-tight">${rw.label}</div>
          <div class="text-[8px] text-slate-400">GRATIS · ID ${600 + i}</div>
          <button data-tier="${i}" class="bp-claim-btn mt-1 py-0.5 rounded text-[9px] font-bold cursor-pointer ${claimed ? 'bg-emerald-700/50 text-emerald-200' : (unlocked ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400')}">${claimed ? '✓ Obtenido' : (unlocked ? 'Reclamar' : 'Bloqueado')}</button>
        </div>`;
      }
      grid.innerHTML = html;
      grid.querySelectorAll('.bp-claim-btn').forEach(b => b.addEventListener('click', () => {
        const i = parseInt(b.dataset.tier, 10);
        if (tier < i || bpState.claimed[i]) return;
        bpState.claimed[i] = true; saveBp(); SFX.init(); SFX.click(); renderBattlePass();
      }));
    }

    const mdBtn = document.getElementById('missions-done'); if (mdBtn) mdBtn.addEventListener('click', () => setTab('play'));
    const pdBtn = document.getElementById('pass-done'); if (pdBtn) pdBtn.addEventListener('click', () => setTab('play'));
    const pgmBtn = document.getElementById('pass-go-missions'); if (pgmBtn) pgmBtn.addEventListener('click', () => setTab('missions'));

    ['lobby-overlay','view-play','hud'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.backgroundColor = 'transparent';
    });
    const _gc = document.getElementById('game-canvas');
    if (_gc) { _gc.style.position = 'fixed'; _gc.style.inset = '0'; _gc.style.zIndex = '0'; }
    applyAllUiEdits();
    if (SFX._isHttp()) { const bg = document.querySelector('#lobby-overlay .vx-grid-bg'); if (bg) bg.style.backgroundImage += ", url('./assets/ui/502_fondo_lobby.png')"; }
    if (typeof updateGoldUI === 'function') updateGoldUI();
    applyWeaponColors(); applySkinVisuals(); syncSquad3D(); applyHudPreferences(); updateHUD();
    requestAnimationFrame(animate);
  
