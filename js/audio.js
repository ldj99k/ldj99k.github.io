(() => {
  'use strict';
  const settings = { master: 85, bgm: 55, sfx: 70 };
  let context = null, musicTimer = null, musicStep = 0, lastShot = 0, lastBoom = 0;
  let masterGain = null, bgmGain = null, sfxGain = null;

  function applyLevels() {
    if (masterGain) masterGain.gain.value = settings.master / 100;
    if (bgmGain) bgmGain.gain.value = settings.bgm / 100;
    if (sfxGain) sfxGain.gain.value = settings.sfx / 100;
  }
  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('skyStrikeSoundSettings') || '{}');
      for (const key of ['master', 'bgm', 'sfx']) if (Number.isFinite(Number(saved[key]))) settings[key] = Math.max(0, Math.min(100, Number(saved[key])));
    } catch {}
    applyLevels();
  }
  function setLevel(name, value) {
    settings[name] = Math.max(0, Math.min(100, value));
    applyLevels();
    try { localStorage.setItem('skyStrikeSoundSettings', JSON.stringify(settings)); } catch {}
  }
  function tone(freq, duration = .12, type = 'sine', volume = .035, slide = 0, bus = 'sfx') {
    if (!context) return;
    const now = context.currentTime, oscillator = context.createOscillator(), gain = context.createGain();
    oscillator.type = type; oscillator.frequency.setValueAtTime(freq, now);
    if (slide) oscillator.frequency.exponentialRampToValueAtTime(Math.max(35, freq + slide), now + duration);
    gain.gain.setValueAtTime(.0001, now); gain.gain.exponentialRampToValueAtTime(volume, now + .01); gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    oscillator.connect(gain).connect(bus === 'bgm' ? bgmGain : sfxGain); oscillator.start(now); oscillator.stop(now + duration + .02);
  }
  function init() {
    try {
      context ??= new (window.AudioContext || window.webkitAudioContext)();
      if (!masterGain) {
        masterGain = context.createGain(); bgmGain = context.createGain(); sfxGain = context.createGain();
        bgmGain.connect(masterGain); sfxGain.connect(masterGain); masterGain.connect(context.destination);
      }
      applyLevels(); context.resume();
      if (musicTimer) return;
      const melody = [440, 523, 659, 523, 440, 392, 440, 330], bass = [110, 110, 131, 98];
      const beat = () => { const note = melody[musicStep % melody.length], low = bass[Math.floor(musicStep / 2) % bass.length]; tone(note, .16, 'triangle', .018, -18, 'bgm'); if (musicStep % 2 === 0) tone(low, .28, 'sine', .025, -8, 'bgm'); musicStep++; };
      beat(); musicTimer = setInterval(beat, 280);
    } catch {}
  }
  function stop() { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } if (context?.state === 'running') context.suspend(); }
  function sfx(kind) {
    if (!context || context.state !== 'running') return;
    const now = context.currentTime;
    if (kind === 'shot') { if (now - lastShot < .11) return; lastShot = now; tone(720, .045, 'square', .012, -260); }
    else if (kind === 'hit') tone(110, .14, 'sawtooth', .05, -60);
    else if (kind === 'boom') { if (now - lastBoom < .16) return; lastBoom = now; tone(95, .3, 'sawtooth', .06, -65); }
    else if (kind === 'item') tone(680, .13, 'sine', .04, 230);
    else if (kind === 'boss') { tone(85, .55, 'sawtooth', .07, -20); setTimeout(() => tone(155, .35, 'square', .04, -45), 120); }
    else if (kind === 'laser') tone(300, .42, 'sawtooth', .045, 620);
    else if (kind === 'warp') tone(250, .26, 'sine', .045, 500);
  }
  window.SkyStrikeAudio = { init, stop, sfx, loadSettings, setLevel, getSettings: () => ({ ...settings }) };
})();
