export function rng(seed: number) {
  let s = (seed * 9301 + 49297) % 233280;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

/** Torn-paper edge. Returns path filling the area BELOW a ragged line (viewBox 1440 x 120). */
export function tornPath(seed: number, lift = 0, amp = 34, w = 1440, h = 120) {
  const r = rng(seed);
  const p1 = r() * 6, p2 = r() * 6, p3 = r() * 6;
  const k1 = 1.2 + r() * 1.3, k2 = 3 + r() * 2, k3 = 8 + r() * 4;
  let d = `M0 ${h} L0 `;
  const pts: string[] = [];
  for (let x = 0; x <= w; x += 12 + r() * 14) {
    const n = 0.5 * Math.sin((x / w) * Math.PI * 2 * k1 + p1) + 0.28 * Math.sin((x / w) * Math.PI * 2 * k2 + p2) + 0.12 * Math.sin((x / w) * Math.PI * 2 * k3 + p3) + (r() - 0.5) * 0.22;
    const y = h * 0.5 + n * amp - lift;
    pts.push(`${x.toFixed(0)} ${Math.max(2, y).toFixed(1)}`);
  }
  const first = pts[0].split(" ")[1];
  d = `M0 ${h} L0 ${first} L` + pts.join(" L") + ` L${w} ${pts[pts.length - 1].split(" ")[1]} L${w} ${h} Z`;
  return d;
}

/** organic blob / jagged polygon for clip-path (percent coords) */
export function blobPolygon(seed: number, n = 56, jitter = 0.018, scale = 1, torn = true) {
  const r = rng(seed);
  const a1 = r() * 6, a2 = r() * 6, a3 = r() * 6;
  const raw: number[] = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2;
    let rad = 1 + 0.1 * Math.sin(2 * th + a1) + 0.07 * Math.sin(3 * th + a2) + 0.05 * Math.sin(5 * th + a3);
    if (torn) rad += (r() - 0.5) * jitter * 2;
    raw.push(rad);
  }
  const mx = Math.max(...raw);
  return (
    "polygon(" +
    raw
      .map((rad, i) => {
        const th = (i / n) * Math.PI * 2;
        const k = (rad / mx) * 50 * scale;
        return `${(50 + k * Math.cos(th)).toFixed(2)}% ${(50 + k * Math.sin(th)).toFixed(2)}%`;
      })
      .join(",") +
    ")"
  );
}

/** ragged rectangle for notes */
export function paperPolygon(seed: number, step = 6, j = 2.2) {
  const r = rng(seed);
  const pts: string[] = [];
  const e = () => (r() * j).toFixed(2);
  for (let x = 0; x <= 100; x += step + r() * 3) pts.push(`${x.toFixed(1)}% ${e()}%`);
  for (let y = 0; y <= 100; y += step * 2 + r() * 6) pts.push(`${(100 - Number(e())).toFixed(2)}% ${y.toFixed(1)}%`);
  for (let x = 100; x >= 0; x -= step + r() * 3) pts.push(`${x.toFixed(1)}% ${(100 - Number(e())).toFixed(2)}%`);
  for (let y = 100; y >= 0; y -= step * 2 + r() * 6) pts.push(`${e()}% ${y.toFixed(1)}%`);
  return `polygon(${pts.join(",")})`;
}
