/*
  Assemble one heading as it scrolls into view. The letters share a start time
  within each word, with a small stagger from left to right. Without motion,
  the original heading and the completed orbital rule are visible.
*/
export default function (root, opts, lib) {
  const type = root.querySelector(opts.heading || '.mo-la__type, h2, h1');
  if (!type) return {};
  root.classList.add('mo-la');
  if (lib.reduced() || typeof IntersectionObserver !== 'function') {
    root.classList.add('is-done');
    return {};
  }

  const chars = lib.split(type, 'chars');
  if (!chars.length) return {};
  const spread = lib.clamp(+opts.spread || 1, 0.4, 1.6);
  const from = opts.from ?? 1;
  const to = opts.to ?? 0.5;

  // Stable starting offsets keep the motion identical when scrolling back.
  let seed = 0x9e3779b1;
  function random() {
    seed = (seed + 0x6D2B79F5) | 0;
    let bits = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    bits = (bits + Math.imul(bits ^ (bits >>> 7), 61 | bits)) ^ bits;
    return ((bits ^ (bits >>> 14)) >>> 0) / 4294967296;
  }

  const starts = [...type.querySelectorAll('.mo-w')].flatMap((word, wordIndex) => {
    const distance = spread * (word.closest('.kinetic-star') ? 1 : 0.55);
    return [...word.querySelectorAll('.mo-i')].map((_, letterIndex) => ({
      x: (random() * 2 - 1) * 1.5 * distance,
      y: (0.5 + random() * 1.3) * (random() < 0.55 ? 1 : -1) * distance,
      rz: (random() * 2 - 1) * 46 * distance,
      rx: (random() * 2 - 1) * 72 * distance,
      ry: (random() * 2 - 1) * 46 * distance,
      z: (80 + random() * 260) * distance,
      at: wordIndex * 0.12 + letterIndex * 0.025,
    }));
  });
  root.classList.add('is-live');

  const motion = lib.scrub(type, (_, rect) => {
    const progress = lib.clamp((innerHeight * from - rect.top) / Math.max(1, innerHeight * (from - to)));
    root.style.setProperty('--la-progress', progress.toFixed(4));
    chars.forEach((letter, index) => {
      const start = starts[index];
      const eased = lib.ease.quint(lib.clamp((progress - start.at) / 0.42));
      const offset = 1 - eased;
      if (offset < 0.002) {
        letter.style.transform = '';
        letter.style.opacity = '';
        return;
      }
      const x = (start.x * offset).toFixed(3);
      const y = (start.y * offset).toFixed(3);
      const z = (-start.z * offset).toFixed(1);
      const rx = (start.rx * offset).toFixed(2);
      const ry = (start.ry * offset).toFixed(2);
      const rz = (start.rz * offset).toFixed(2);
      letter.style.transform = `translate3d(${x}em, ${y}em, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
      letter.style.opacity = (0.04 + 0.96 * eased).toFixed(3);
    });
  }, { mode: 'view', margin: '30% 0px' });

  return {
    destroy() {
      motion.destroy();
      root.classList.remove('is-live');
      root.style.removeProperty('--la-progress');
      chars.forEach(letter => {
        letter.style.transform = '';
        letter.style.opacity = '';
      });
    },
  };
}
