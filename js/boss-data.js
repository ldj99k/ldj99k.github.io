(() => {
  'use strict';
  // Each boss keeps its own projectile pattern. Only selected bosses receive a matching special move.
  const styles = [
    { name: 'ENERGY WAVE', kind: 'energy', color: '#65e7ff', special: 'flame' },
    { name: 'SCATTER FAN', kind: 'fan', color: '#ff6eae', special: 'missiles' },
    { name: 'HELIX SPIRAL', kind: 'spiral', color: '#ba7cff', special: 'warp' },
    { name: 'SPLIT VOLLEY', kind: 'split', color: '#ff9b63', special: null },
    { name: 'CROSS FIRE', kind: 'cross', color: '#ffdf62', special: 'laserGrid' },
    { name: 'TWIN BEAM', kind: 'twin', color: '#5effd6', special: 'laserGrid' },
    { name: 'WAVE RIPPLE', kind: 'wave', color: '#55aaff', special: 'blackhole' },
    { name: 'METEOR RAIN', kind: 'rain', color: '#ff7658', special: null },
    { name: 'PRISM BURST', kind: 'prism', color: '#c98cff', special: 'warp' },
    { name: 'NOVA CORE', kind: 'nova', color: '#fff38a', special: 'blackhole' },
    { name: 'PLASMA LANCE', kind: 'energy', color: '#73f2ff', special: 'flame' },
    { name: 'VIPER FAN', kind: 'fan', color: '#ff7aaf', special: 'missiles' },
    { name: 'PHANTOM HELIX', kind: 'spiral', color: '#c08cff', special: 'warp' },
    { name: 'CRIMSON SPLIT', kind: 'split', color: '#ff8e67', special: null },
    { name: 'SOLAR CROSS', kind: 'cross', color: '#ffe067', special: 'laserGrid' },
    { name: 'QUANTUM TWIN', kind: 'twin', color: '#6dffe0', special: 'laserGrid' },
    { name: 'TIDAL WAVE', kind: 'wave', color: '#64b4ff', special: 'blackhole' },
    { name: 'INFERNO RAIN', kind: 'rain', color: '#ff6c52', special: 'flame' },
    { name: 'SPECTRUM PRISM', kind: 'prism', color: '#d99aff', special: 'warp' },
    { name: 'SUPERNOVA CORE', kind: 'nova', color: '#fff18d', special: 'blackhole' }
  ];
  window.SkyStrikeBoss = { styles };
})();
