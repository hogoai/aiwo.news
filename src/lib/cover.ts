// Original, generated cover art for articles: no third-party images, no licensing issues.
// Each cover is an SVG built from the article's category (motif), region (colour) and id (seed),
// so every article gets a distinct but on-brand picture.

const REGION_COLOR: Record<string, string> = {
  china: '#e0482f',
  europe: '#3a6ff0',
  us: '#8a52de',
  global: '#2a9d8f',
};
const BRAND = '#0b2744';
const LIME = '#b8ddff';

function seeded(seedText: string) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1200;
const H = 630;

function motif(category: string, rnd: () => number, accent: string) {
  const out: string[] = [];
  switch (category) {
    case 'models': {
      // neural network: nodes and connections
      const nodes = Array.from({ length: 22 }, () => [520 + rnd() * 640, 60 + rnd() * 510, 4 + rnd() * 9]);
      nodes.forEach(([x1, y1], i) =>
        nodes.slice(i + 1).forEach(([x2, y2]) => {
          if (Math.hypot(x1 - x2, y1 - y2) < 190)
            out.push(`<line x1="${x1.toFixed(0)}" y1="${y1.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y2.toFixed(0)}" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>`);
        }),
      );
      nodes.forEach(([x, y, r], i) =>
        out.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${i % 5 === 0 ? LIME : i % 3 === 0 ? accent : '#fff'}" fill-opacity="${i % 5 === 0 ? 1 : 0.85}"/>`),
      );
      break;
    }
    case 'policy': {
      // document with ruled lines and a seal
      const x = 640 + rnd() * 80, y = 90 + rnd() * 30;
      out.push(`<rect x="${x}" y="${y}" width="380" height="460" rx="22" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`);
      for (let i = 0; i < 9; i++) {
        const w = 220 + rnd() * 110;
        out.push(`<rect x="${x + 36}" y="${y + 50 + i * 38}" width="${w.toFixed(0)}" height="10" rx="5" fill="#fff" fill-opacity="${i === 0 ? 0.7 : 0.28}"/>`);
      }
      out.push(`<circle cx="${x + 330}" cy="${y + 400}" r="62" fill="${accent}" fill-opacity=".9"/><circle cx="${x + 330}" cy="${y + 400}" r="44" fill="none" stroke="${LIME}" stroke-width="4" stroke-dasharray="6 7"/>`);
      break;
    }
    case 'research': {
      // layered waves and an orbit
      for (let i = 0; i < 7; i++) {
        const amp = 30 + rnd() * 60, yy = 150 + i * 60, ph = rnd() * 6;
        let d = `M 420 ${yy}`;
        for (let xx = 420; xx <= W; xx += 20) d += ` L ${xx} ${(yy + Math.sin(xx / 70 + ph) * amp).toFixed(1)}`;
        out.push(`<path d="${d}" fill="none" stroke="${i === 3 ? LIME : i % 2 ? accent : '#fff'}" stroke-opacity="${i === 3 ? 1 : 0.4}" stroke-width="${i === 3 ? 4 : 2}"/>`);
      }
      out.push(`<ellipse cx="900" cy="315" rx="210" ry="90" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" transform="rotate(${(-20 + rnd() * 40).toFixed(0)} 900 315)"/>`);
      break;
    }
    case 'funding': {
      // rising bars
      const n = 8;
      for (let i = 0; i < n; i++) {
        const h = 80 + (i / (n - 1)) * 330 + rnd() * 50;
        out.push(`<rect x="${560 + i * 72}" y="${(560 - h).toFixed(0)}" width="48" height="${h.toFixed(0)}" rx="10" fill="${i === n - 1 ? LIME : i % 2 ? accent : '#fff'}" fill-opacity="${i === n - 1 ? 1 : 0.55}"/>`);
      }
      break;
    }
    default: {
      // products: stacked interface cards
      for (let i = 0; i < 4; i++) {
        const x = 600 + i * 70 + rnd() * 20, y = 110 + i * 70;
        out.push(`<rect x="${x.toFixed(0)}" y="${y}" width="360" height="230" rx="24" fill="${i === 3 ? accent : '#fff'}" fill-opacity="${i === 3 ? 0.95 : 0.12 + i * 0.05}" stroke="#fff" stroke-opacity=".3"/>`);
      }
      out.push(`<circle cx="1050" cy="470" r="22" fill="${LIME}"/>`);
      break;
    }
  }
  return out.join('');
}

export function coverSvg(id: string, category: string, region: string) {
  const rnd = seeded(id);
  const accent = REGION_COLOR[region] ?? REGION_COLOR.global;
  const gid = `g-${id.replace(/[^a-z0-9]/gi, '')}`;
  const glowX = (700 + rnd() * 400).toFixed(0);
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="${gid}-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BRAND}"/><stop offset="1" stop-color="#06162a"/></linearGradient>
<radialGradient id="${gid}-glow" cx="${glowX}" cy="260" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${accent}" stop-opacity=".75"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#${gid}-bg)"/>
<rect width="${W}" height="${H}" fill="url(#${gid}-glow)"/>
<g transform="translate(-190 0)">${motif(category, rnd, accent)}</g>
</svg>`;
}
