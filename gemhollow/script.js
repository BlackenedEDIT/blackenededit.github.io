// The depth meter: reads how far down the mine you have scrolled. The depths come from data-depth on the page.
{
  const meter = document.getElementById('meter');
  if (meter) {
    const text = meter.querySelector('span'), stops = [...document.querySelectorAll('[data-depth]')], first = document.getElementById('descent'), last = document.getElementById('vaults');
    let waiting = false;
    const read = () => {
      waiting = false;
      const eye = innerHeight * 0.6, from = first.getBoundingClientRect().top, to = last.getBoundingClientRect().bottom;
      meter.classList.toggle('on', from < eye && to > eye);
      // Side by side, the three vaults share a height, so spread them over it one after another.
      const points = [[from, 0]], seen = new Map();
      for (const s of stops) {
        const r = s.getBoundingClientRect(), key = Math.round(r.top), n = seen.get(key) ?? 0;
        seen.set(key, n + 1);
        points.push([r.top + r.height * (0.35 + n * 0.25), Number(s.dataset.depth)]);
      }
      let depth = 0;
      for (let i = 0; i < points.length; i++) {
        const [y, d] = points[i], next = points[i + 1];
        if (y > eye) break;
        depth = next && next[0] > eye ? d + ((next[1] - d) * (eye - y)) / (next[0] - y) : d;
      }
      text.textContent = `${Math.round(depth)} m`;
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(read); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    read();
  }
}
