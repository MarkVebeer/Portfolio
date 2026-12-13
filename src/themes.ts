// Card artwork themed after each project, drawn as one SVG at the card's 3:5 proportions (300×500)
// so it scales cleanly from the carousel up to the enlarged viewer.
// Each one borrows the colours of the project's own site or interface.
// Cards are cloned for the endless carousel, so ids inside the art (gradients, filters) carry a per-theme prefix.

export type Theme = "f1" | "darts" | "noise" | "beaver" | "rates" | "vibeshare" | "shifu" | "escape";

const svg = (body: string, label: string) =>
  `<svg class="theme-art" viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;

const f2 = (n: number) => n.toFixed(1);

/** Map a series onto a box: first value at x0, last at x1, the highest at y0 and the lowest at y1. */
function plot(values: number[], x0: number, x1: number, y0: number, y1: number): [number, number][] {
  const lo = Math.min(...values), span = Math.max(...values) - lo || 1;
  return values.map((v, i) => [x0 + (i / (values.length - 1)) * (x1 - x0), y1 - ((v - lo) / span) * (y1 - y0)]);
}

/** A smooth line through the points (Catmull-Rom as cubic Béziers), like the charts on the exchange-rate site. */
function smoothPath(pts: [number, number][]): string {
  let d = `M${f2(pts[0][0])},${f2(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += ` C${f2(p1[0] + (p2[0] - p0[0]) / 6)},${f2(p1[1] + (p2[1] - p0[1]) / 6)} ${f2(p2[0] - (p3[0] - p1[0]) / 6)},${f2(p2[1] - (p3[1] - p1[1]) / 6)} ${f2(p2[0])},${f2(p2[1])}`;
  }
  return d;
}

/* ---------------- F1 Calendar: race-weekend card, red F1, green countdown, chequered flag ---------------- */
function f1(): string {
  const RED = "#e10600", GREEN = "#00d084";
  // a calendar grid of race weekends: a few days lit up red
  const lit = new Set([3, 10, 12, 19, 24, 26, 31]);
  let grid = "";
  for (let i = 0; i < 35; i++) {
    const x = 40 + (i % 7) * 32, y = 300 + Math.floor(i / 7) * 22;
    grid += `<rect x="${x}" y="${y}" width="24" height="15" rx="3" fill="${lit.has(i) ? RED : "#22222e"}"/>`;
  }
  // chequered band, skewed like a flag in motion
  let flag = "";
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 17; c++)
      if ((r + c) % 2 === 0) flag += `<rect x="${c * 20 - 10}" y="${438 + r * 20}" width="20" height="20" fill="#f4f4f6"/>`;
  return svg(`
    <rect width="300" height="500" fill="#0b0b10"/>
    <g opacity=".9"><polygon points="190,0 230,0 120,500 80,500" fill="${RED}" opacity=".16"/><polygon points="245,0 262,0 152,500 135,500" fill="${RED}" opacity=".1"/></g>
    <text x="22" y="112" font-family="Archivo, Arial, sans-serif" font-weight="900" font-style="italic" font-size="100" fill="${RED}" letter-spacing="-4">F1</text>
    <text x="26" y="146" font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="25" fill="#fff" letter-spacing="5">CALENDAR</text>
    <rect x="22" y="170" width="256" height="104" rx="12" fill="#15151e" stroke="#ffffff14"/>
    <rect x="36" y="184" width="88" height="18" rx="5" fill="#ffffff12"/>
    <text x="44" y="197" font-family="Archivo, Arial, sans-serif" font-weight="700" font-size="10" fill="#c9c9d4" letter-spacing="1">NEXT WEEKEND</text>
    <text x="36" y="226" font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="15" fill="#fff">UNITED STATES GP</text>
    <rect x="36" y="238" width="3" height="24" rx="1.5" fill="${RED}"/>
    <text x="46" y="256" font-family="Archivo, Arial, sans-serif" font-weight="600" font-size="12" fill="#a9a9b6">Practice</text>
    <text x="264" y="257" text-anchor="end" font-family="'IBM Plex Mono', monospace" font-weight="500" font-size="19" fill="${GREEN}">6d 18:56</text>
    ${grid}
    <g transform="skewY(-4) translate(0 10)">${flag}</g>`, "F1-Calendar");
}

/* ---------------- Darts Counter: neon-cyan dartboard, a dart, glowing 501 ---------------- */
function darts(): string {
  const NEON = "#00ffcc", cx = 150, cy = 198;
  const ring = (r0: number, r1: number, a0: number, a1: number) => {
    const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    return `M${p(r0, a0)} L${p(r1, a0)} A${r1},${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 0 0 ${p(r0, a0)}Z`;
  };
  let board = "";
  for (let s = 0; s < 20; s++) {
    const a0 = ((s - 0.5) / 20) * Math.PI * 2 - Math.PI / 2, a1 = ((s + 0.5) / 20) * Math.PI * 2 - Math.PI / 2;
    const even = s % 2 === 0;
    board += `<path d="${ring(14, 112, a0, a1)}" fill="${even ? "#161616" : "#222"}"/>`;
    // doubles and trebles light up alternately, like the site's neon accent
    board += `<path d="${ring(102, 112, a0, a1)}" fill="${even ? NEON : "#0b5c4d"}"/>`;
    board += `<path d="${ring(62, 71, a0, a1)}" fill="${even ? NEON : "#0b5c4d"}"/>`;
  }
  return svg(`
    <defs><filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <rect width="300" height="500" fill="#0d0d0d"/>
    <circle cx="${cx}" cy="${cy}" r="130" fill="none" stroke="${NEON}" stroke-opacity=".18" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="120" fill="#111"/>
    <g>${board}</g>
    <circle cx="${cx}" cy="${cy}" r="14" fill="#0b5c4d"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="${NEON}" filter="url(#neon-glow)"/>
    <g transform="rotate(-38 ${cx + 30} ${cy - 22})">
      <line x1="${cx + 30}" y1="${cy - 22}" x2="${cx + 30}" y2="${cy - 112}" stroke="#d9d9d9" stroke-width="5" stroke-linecap="round"/>
      <line x1="${cx + 30}" y1="${cy - 22}" x2="${cx + 30}" y2="${cy - 34}" stroke="#888" stroke-width="2"/>
      <path d="M${cx + 30},${cy - 98} l-14,-26 l14,8 l14,-8 z" fill="${NEON}"/>
    </g>
    <text x="150" y="398" text-anchor="middle" font-family="Poppins, Archivo, Arial, sans-serif" font-weight="800" font-size="78" fill="${NEON}" filter="url(#neon-glow)">501</text>
    <text x="150" y="436" text-anchor="middle" font-family="Poppins, Archivo, Arial, sans-serif" font-weight="700" font-size="15" fill="#e6e6e6" letter-spacing="4">DARTS COUNTER</text>
    <text x="150" y="460" text-anchor="middle" font-family="Poppins, Archivo, Arial, sans-serif" font-weight="500" font-size="12" fill="#8a8a8a" letter-spacing="2">301 · 501</text>`, "Darts-Counter");
}

/* ---------------- Noise Generator: stacked sine waves, a frequency readout, a tray bar ---------------- */
function noise(): string {
  const AMBER = "#ffb547";
  const wave = (y0: number, amp: number, cycles: number, phase: number) => {
    let d = "";
    for (let x = 0; x <= 300; x += 4) {
      const y = y0 + Math.sin((x / 300) * Math.PI * 2 * cycles + phase) * amp;
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    return d;
  };
  return svg(`
    <rect width="300" height="500" fill="#0f1216"/>
    <text x="24" y="70" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="44" fill="#fff" letter-spacing="-1">Noise</text>
    <text x="24" y="108" font-family="Archivo, Arial, sans-serif" font-weight="300" font-size="38" fill="${AMBER}" letter-spacing="-1">Generator</text>
    <path d="${wave(210, 46, 2.5, 0)}" fill="none" stroke="${AMBER}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="${wave(210, 30, 4, 1.2)}" fill="none" stroke="${AMBER}" stroke-opacity=".45" stroke-width="2"/>
    <path d="${wave(210, 18, 7, 2.4)}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
    <line x1="0" y1="210" x2="300" y2="210" stroke="#ffffff10"/>
    <text x="24" y="330" font-family="'IBM Plex Mono', monospace" font-weight="500" font-size="48" fill="${AMBER}">440<tspan font-size="24" fill="#c9cdd3"> Hz</tspan></text>
    <text x="24" y="368" font-family="Archivo, Arial, sans-serif" font-weight="700" font-size="11" fill="#7d858f" letter-spacing="2">VOLUME</text>
    <rect x="24" y="380" width="252" height="6" rx="3" fill="#232a33"/>
    <rect x="24" y="380" width="164" height="6" rx="3" fill="${AMBER}"/>
    <circle cx="188" cy="383" r="9" fill="#fff"/>
    <rect y="452" width="300" height="48" fill="#171c22"/>
    <rect x="16" y="466" width="20" height="20" rx="4" fill="#2a313a"/><rect x="44" y="466" width="20" height="20" rx="4" fill="#2a313a"/><rect x="72" y="466" width="20" height="20" rx="4" fill="#2a313a"/>
    <rect x="232" y="466" width="20" height="20" rx="5" fill="${AMBER}"/>
    <path d="M238,472 h4 l5,-4 v12 l-5,-4 h-4z" fill="#0f1216"/>
    <text x="284" y="481" text-anchor="end" font-family="'IBM Plex Mono', monospace" font-size="10" fill="#7d858f">21:04</text>`, "Noise-Generator");
}

/* ---------------- Beaver News: the show's navy grid, red badge and yellow headline, the host in its red-ringed cam ---------------- */
function beaver(): string {
  const NAVY = "#14284d", RED = "#d93b3b", YELLOW = "#ffd23f", FONT = "Poppins, Archivo, Arial, sans-serif";
  let grid = "";
  for (let x = 25; x < 300; x += 25) grid += `<line x1="${x}" y1="0" x2="${x}" y2="500"/>`;
  for (let y = 25; y < 500; y += 25) grid += `<line x1="0" y1="${y}" x2="300" y2="${y}"/>`;
  // the host, flat like on the show: round ears, big eyes, two front teeth, a suit and a red tie
  const host = `
    <rect x="30" y="180" width="160" height="170" fill="#2a4677"/>
    <path d="M44,350 Q50,300 110,296 Q170,300 176,350 Z" fill="#1b2b52"/>
    <path d="M98,298 L110,332 L122,298 Z" fill="#f3efe6"/>
    <path d="M106,303 L110,299 L114,303 L112,328 L110,333 L108,328 Z" fill="${RED}"/>
    <circle cx="72" cy="222" r="14" fill="#6d4425"/><circle cx="72" cy="222" r="7" fill="#b07a4c"/>
    <circle cx="148" cy="222" r="14" fill="#6d4425"/><circle cx="148" cy="222" r="7" fill="#b07a4c"/>
    <ellipse cx="110" cy="258" rx="50" ry="46" fill="#8a5a32"/>
    <ellipse cx="110" cy="281" rx="28" ry="20" fill="#c8946a"/>
    <circle cx="93" cy="249" r="10.5" fill="#fff"/><circle cx="127" cy="249" r="10.5" fill="#fff"/>
    <circle cx="95" cy="251" r="5.5" fill="#1a1412"/><circle cx="125" cy="251" r="5.5" fill="#1a1412"/>
    <circle cx="97" cy="248.5" r="1.8" fill="#fff"/><circle cx="127" cy="248.5" r="1.8" fill="#fff"/>
    <ellipse cx="110" cy="272" rx="9" ry="6" fill="#2b1a10"/>
    <path d="M110,278 v5 M101,283 q9,6 18,0" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="102" y="284" width="7.5" height="11" rx="1.5" fill="#fffaf0" stroke="#2b1a10"/>
    <rect x="110.5" y="284" width="7.5" height="11" rx="1.5" fill="#fffaf0" stroke="#2b1a10"/>
    <path d="M84,279 l-18,-3 M84,285 l-18,3 M136,279 l18,-3 M136,285 l18,3" stroke="#2b1a10" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>`;
  return svg(`
    <defs><clipPath id="bn-cam"><circle cx="110" cy="262" r="70"/></clipPath></defs>
    <rect width="300" height="500" fill="${NAVY}"/>
    <g stroke="#fff" stroke-opacity=".05">${grid}</g>
    <circle cx="258" cy="208" r="44" fill="#1f3a6b"/><circle cx="34" cy="150" r="26" fill="#1f3a6b"/><circle cx="262" cy="330" r="16" fill="#1f3a6b"/>
    <rect x="64" y="40" width="172" height="40" rx="9" fill="${RED}"/>
    <text x="150" y="67" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="20" fill="#fff" letter-spacing=".5">BEAVER NEWS</text>
    <text x="150" y="120" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="23" fill="${YELLOW}">WE CHEW THROUGH</text>
    <text x="150" y="149" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="23" fill="${YELLOW}">THE HEADLINES</text>
    <g clip-path="url(#bn-cam)">${host}</g>
    <circle cx="110" cy="262" r="70" fill="none" stroke="${RED}" stroke-width="8"/>
    <g transform="rotate(-6 223 262)">
      <rect x="164" y="244" width="118" height="36" rx="7" fill="${YELLOW}"/>
      <text x="223" y="269" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="17" fill="${NAVY}">TECH NEWS</text>
    </g>
    <rect y="352" width="300" height="46" fill="${RED}"/>
    <rect x="12" y="363" width="44" height="24" rx="5" fill="#fff"/>
    <text x="34" y="380" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="12" fill="${RED}">TECH</text>
    <text x="66" y="372" font-family="${FONT}" font-weight="700" font-size="11.5" fill="#fff">Beavers beat AI at building</text>
    <text x="66" y="388" font-family="${FONT}" font-weight="700" font-size="11.5" fill="#fff">dams, study finds</text>
    <text x="150" y="434" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="19" fill="#fff">so you <tspan fill="${YELLOW}">don't</tspan> have to.</text>
    <rect y="462" width="300" height="24" fill="#0e1d3a"/>
    <rect y="462" width="66" height="24" fill="${RED}"/>
    <text x="33" y="478" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="11" fill="#fff" letter-spacing="1">LATEST</text>
    <text x="76" y="478" font-family="${FONT}" font-weight="600" font-size="11" fill="#fff">YouTube Shorts • TikTok • Reels • YouTube</text>`, "Beaver News");
}

/* ---------------- Exchange rates: the site's light, Apple-style page, the euro's week and two currency cards ---------------- */
function rates(): string {
  const INK = "#1d1d1f", DIM = "#6e6e73", RED = "#d70015", GREEN = "#1b7f37", FONT = "Archivo, Arial, sans-serif";
  let seg = `<rect x="24" y="28" width="252" height="30" rx="9" fill="#e7e7ec"/><rect x="27" y="31" width="44.4" height="24" rx="7" fill="#fff"/>`;
  ["HUF", "EUR", "USD", "GBP", "CHF"].forEach((b, i) => {
    seg += `<text x="${f2(49.2 + i * 50.4)}" y="47" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="10.5" fill="${INK}">${b}</text>`;
  });
  // a week of EUR in forints: sliding, then turning back up
  const week = plot([369.64, 369.35, 368.8, 368.1, 367.63, 368.43], 32, 268, 256, 324);
  const line = smoothPath(week);
  const dots = week
    .map(([x, y], i) => (i < week.length - 1 ? `<circle cx="${f2(x)}" cy="${f2(y)}" r="2.4" fill="${RED}"/>` : `<circle cx="${f2(x)}" cy="${f2(y)}" r="3.8" fill="${RED}" stroke="#fff" stroke-width="2"/>`))
    .join("");
  const card = (x: number, code: string, value: string, change: string, up: boolean, series: number[]) => {
    const c = up ? GREEN : RED;
    return `<rect x="${x}" y="364" width="130" height="90" rx="16" fill="#fff"/>
      <rect x="${x + 12}" y="376" width="30" height="16" rx="4" fill="#ececf0"/>
      <text x="${x + 27}" y="388" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="9" fill="${INK}">${code}</text>
      <text x="${x + 118}" y="388" text-anchor="end" font-family="${FONT}" font-weight="700" font-size="9.5" fill="${c}">${up ? "▲ +" : "▼ −"}${change}</text>
      <text x="${x + 12}" y="413" font-family="${FONT}" font-weight="800" font-size="17" fill="${INK}" letter-spacing="-.4">${value}<tspan font-size="8.5" font-weight="700" fill="${DIM}" dx="3" letter-spacing="0">HUF</tspan></text>
      <path d="${smoothPath(plot(series, x + 12, x + 118, 422, 442))}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`;
  };
  return svg(`
    <defs><linearGradient id="fx-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${RED}" stop-opacity=".16"/><stop offset="1" stop-color="${RED}" stop-opacity="0"/></linearGradient></defs>
    <rect width="300" height="500" fill="#f5f5f7"/>
    ${seg}
    <text x="24" y="104" font-family="${FONT}" font-weight="800" font-size="38" fill="${INK}" letter-spacing="-1.2">Árfolyamok</text>
    <text x="24" y="124" font-family="${FONT}" font-size="11.5" fill="${DIM}">Az elmúlt 7 nap · EKB referencia</text>
    <rect x="16" y="145" width="268" height="206" rx="18" fill="#000" opacity=".035"/>
    <rect x="16" y="142" width="268" height="206" rx="18" fill="#fff"/>
    <rect x="32" y="158" width="34" height="18" rx="5" fill="#ececf0"/>
    <text x="49" y="171" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="9.5" fill="${INK}">EUR</text>
    <text x="74" y="171" font-family="${FONT}" font-size="11" fill="#424245">1 EUR · Euró</text>
    <text x="32" y="213" font-family="${FONT}" font-weight="800" font-size="34" fill="${INK}" letter-spacing="-1">368,43<tspan font-size="13" font-weight="700" fill="${DIM}" dx="4" letter-spacing="0">HUF</tspan></text>
    <text x="32" y="234" font-family="${FONT}" font-weight="700" font-size="11" fill="${RED}">▼ −0,33% a héten</text>
    <g stroke="#000" stroke-opacity=".06"><line x1="32" y1="256" x2="268" y2="256"/><line x1="32" y1="290" x2="268" y2="290"/><line x1="32" y1="324" x2="268" y2="324"/></g>
    <path d="${line} L268,336 L32,336 Z" fill="url(#fx-area)"/>
    <path d="${line}" fill="none" stroke="${RED}" stroke-width="2" stroke-linecap="round"/>
    ${dots}
    ${card(16, "CHF", "396,29", "1,12%", false, [400.8, 400.1, 399.2, 398.3, 397.1, 396.29])}
    ${card(154, "JPY", "2,3418", "0,41%", true, [2.332, 2.329, 2.334, 2.338, 2.336, 2.3418])}
    <rect x="16" y="468" width="130" height="60" rx="16" fill="#fff"/><rect x="154" y="468" width="130" height="60" rx="16" fill="#fff"/>`, "Exchange rates");
}

/* ---------------- VibeShare: the teacher's laptop sending one picture straight to every board and TV ---------------- */
function vibeshare(): string {
  const PANEL = "#161a20", LINE = "#262c35", TEXT = "#e8ebf0", MUTED = "#8a93a1", GREEN = "#4fd18b", WARN = "#f2b84b";
  const FONT = "Archivo, Arial, sans-serif", MONO = "'IBM Plex Mono', monospace";
  // the shared picture (a slide with a title, two lines and a chart dot), drawn into each screen at its size
  const slide = (x: number, y: number, w: number, h: number) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#20262f"/>
    <rect x="${f2(x + w * 0.1)}" y="${f2(y + h * 0.16)}" width="${f2(w * 0.5)}" height="${f2(h * 0.12)}" rx="1" fill="${TEXT}" opacity=".85"/>
    <rect x="${f2(x + w * 0.1)}" y="${f2(y + h * 0.42)}" width="${f2(w * 0.34)}" height="${f2(h * 0.08)}" rx="1" fill="${MUTED}"/>
    <rect x="${f2(x + w * 0.1)}" y="${f2(y + h * 0.6)}" width="${f2(w * 0.26)}" height="${f2(h * 0.08)}" rx="1" fill="${MUTED}"/>
    <circle cx="${f2(x + w * 0.74)}" cy="${f2(y + h * 0.6)}" r="${f2(h * 0.2)}" fill="${GREEN}"/>`;
  const screens = [56, 150, 244];
  // one direct peer-to-peer link per display (the server only introduces them), with a frame on its way
  const curve = (cx: number, t: number) => {
    const u = 1 - t, b = (a: number, c: number, d: number, e: number) => u * u * u * a + 3 * u * u * t * c + 3 * u * t * t * d + t * t * t * e;
    return [b(150, 150, cx, cx), b(208, 252, 254, 298)];
  };
  const links = screens
    .map((cx, i) => {
      const [px, py] = curve(cx, [0.62, 0.45, 0.7][i]);
      return `<path d="M150,208 C150,252 ${cx},254 ${cx},298" fill="none" stroke="${GREEN}" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>
        <circle cx="${f2(px)}" cy="${f2(py)}" r="3.4" fill="${GREEN}"/>`;
    })
    .join("");
  const tvs = screens
    .map((cx) => `<rect x="${cx - 38}" y="300" width="76" height="50" rx="5" fill="${PANEL}" stroke="${TEXT}" stroke-width="2.4"/>
      ${slide(cx - 33, 305, 66, 40)}
      <path d="M${cx},351 v8 M${cx - 13},360 h26" stroke="${TEXT}" stroke-width="2.4" stroke-linecap="round"/>`)
    .join("");
  // the share page's list of displays, with the transport each one ended up on
  const rows = [["Board 1", "WebCodecs", GREEN, "18 ms"], ["TV 2", "WebCodecs", GREEN, "21 ms"], ["Projector", "WebRTC", WARN, "34 ms"]]
    .map(([name, mode, c, ms], i) => {
      const y = 412 + i * 26;
      return `${i ? `<line x1="28" y1="${y - 16}" x2="272" y2="${y - 16}" stroke="${LINE}"/>` : ""}
        <circle cx="34" cy="${y - 4}" r="3.2" fill="${c}"/>
        <text x="46" y="${y}" font-family="${FONT}" font-weight="600" font-size="12" fill="${TEXT}">${name}</text>
        <text x="160" y="${y}" font-family="${MONO}" font-size="10.5" fill="${c}">${mode}</text>
        <text x="272" y="${y}" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${MUTED}">${ms}</text>`;
    })
    .join("");
  return svg(`
    <rect width="300" height="500" fill="#0d0f12"/>
    <circle cx="32" cy="65" r="8" fill="${GREEN}"/>
    <text x="48" y="78" font-family="${FONT}" font-weight="900" font-size="38" fill="${TEXT}" letter-spacing="-1">VibeShare</text>
    <text x="24" y="104" font-family="${MONO}" font-size="10.5" fill="${MUTED}" letter-spacing="2">ONE LINK · EVERY SCREEN</text>
    <rect x="102" y="134" width="96" height="62" rx="5" fill="${PANEL}" stroke="${TEXT}" stroke-width="2.4"/>
    ${slide(107, 139, 86, 52)}
    <rect x="88" y="198" width="124" height="6" rx="3" fill="${TEXT}"/>
    <rect x="210" y="142" width="66" height="20" rx="10" fill="${GREEN}" fill-opacity=".14" stroke="${GREEN}" stroke-opacity=".6"/>
    <text x="243" y="156" text-anchor="middle" font-family="${MONO}" font-size="9.5" fill="${GREEN}" letter-spacing="1">SHARING</text>
    ${links}
    ${tvs}
    <rect x="16" y="390" width="268" height="86" rx="10" fill="${PANEL}" stroke="${LINE}"/>
    ${rows}`, "VibeShare");
}

/* ---------------- ShifuBot: a welcome embed, the leaderboard and the captcha check, in the dashboard's cool greys ---------------- */
function shifu(): string {
  const BG = "#0c0c0e", CARD = "#111114", MUTED = "#1c1c21", BORDER = "#232329", FG = "#f4f4f5", DIM = "#9d9da8", SUBTLE = "#71717b", BRAND = "#8fa8ff";
  const FONT = "Archivo, Arial, sans-serif", MONO = "'IBM Plex Mono', monospace";
  const rows = ([["bober", 24, 0.92], ["kacsa", 19, 0.74], ["suni", 17, 0.61], ["panda", 12, 0.4]] as const)
    .map(([name, lv, xp], i) => {
      const y = 316 + i * 27;
      return `<text x="30" y="${y + 4}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="12" fill="${i ? DIM : FG}">${i + 1}</text>
        <circle cx="54" cy="${y}" r="9" fill="${MUTED}"${i ? "" : ` stroke="${BRAND}" stroke-width="1.5"`}/>
        <text x="70" y="${y - 1}" font-family="${FONT}" font-weight="700" font-size="11.5" fill="${FG}">${name}</text>
        <rect x="70" y="${y + 4}" width="150" height="4" rx="2" fill="${MUTED}"/>
        <rect x="70" y="${y + 4}" width="${f2(150 * xp)}" height="4" rx="2" fill="${BRAND}"/>
        <text x="276" y="${y + 4}" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${DIM}">LV ${lv}</text>`;
    })
    .join("");
  // the captcha: skewed letters crossed by noise strokes, like the images the bot draws itself
  const captcha = ["X", "7", "K", "Q"]
    .map((c, i) => {
      const x = 42 + i * 24;
      return `<text x="${x}" y="${459 + (i % 2 ? -4 : 3)}" transform="rotate(${[-14, 10, -6, 16][i]} ${x} 452)" font-family="${FONT}" font-weight="800" font-size="22" fill="${[BRAND, FG, DIM, BRAND][i]}">${c}</text>`;
    })
    .join("");
  return svg(`
    <rect width="300" height="500" fill="${BG}"/>
    <text x="24" y="74" font-family="${FONT}" font-weight="900" font-size="42" fill="${FG}" letter-spacing="-1">ShifuBot</text>
    <text x="24" y="100" font-family="${MONO}" font-size="10.5" fill="${DIM}" letter-spacing="2">DISCORD BOT · DASHBOARD</text>
    <circle cx="36" cy="137" r="13" fill="${BRAND}"/>
    <text x="36" y="142" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="13" fill="${BG}">S</text>
    <text x="58" y="134" font-family="${FONT}" font-weight="700" font-size="12" fill="${FG}">ShifuBot</text>
    <rect x="113" y="124" width="26" height="13" rx="3" fill="${BRAND}"/>
    <text x="126" y="134" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="8" fill="${BG}">BOT</text>
    <text x="145" y="134" font-family="${FONT}" font-size="9" fill="${SUBTLE}">Today at 21:04</text>
    <rect x="58" y="144" width="226" height="120" rx="5" fill="${CARD}" stroke="${BORDER}"/>
    <rect x="58" y="144" width="4" height="120" rx="2" fill="${BRAND}"/>
    <circle cx="258" cy="168" r="13" fill="${MUTED}" stroke="${BORDER}"/>
    <text x="72" y="166" font-family="${FONT}" font-weight="800" font-size="12.5" fill="${FG}">Welcome to the server!</text>
    <text x="72" y="183" font-family="${FONT}" font-size="10.5" fill="${DIM}">You are member #1,024.</text>
    <rect x="72" y="194" width="198" height="58" rx="4" fill="${MUTED}"/>
    <path d="M72,252 L118,215 L146,236 L180,206 L230,252 Z" fill="#2a2a31"/>
    <circle cx="244" cy="214" r="8" fill="${BRAND}" opacity=".85"/>
    <text x="24" y="296" font-family="${MONO}" font-size="10" fill="${SUBTLE}" letter-spacing="2">LEADERBOARD</text>
    ${rows}
    <rect x="24" y="428" width="122" height="46" rx="6" fill="#16161a" stroke="#2a2a31"/>
    ${captcha}
    <path d="M28,446 C60,430 90,470 142,440 M30,462 C70,452 100,474 140,458" fill="none" stroke="${DIM}" stroke-opacity=".5" stroke-width="1.2"/>
    <rect x="158" y="433" width="118" height="36" rx="8" fill="${FG}"/>
    <text x="217" y="456" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="14" fill="${BG}">Verify</text>`, "ShifuBot");
}

/* ---------------- Escape room: the projector's red countdown, 5.1 speakers around the chair, a heartbeat into the lock ---------------- */
function escape(): string {
  const RED = "#c3121b", TEXT = "#ddd6c8", DIM = "#7d756c", LINE = "#2d2724", PANEL = "#12100f";
  const FONT = "Archivo, Arial, sans-serif", MONO = "'IBM Plex Mono', monospace";
  const speakers = ([["L", 78, 224], ["C", 150, 216], ["R", 222, 224], ["LFE", 238, 276], ["SL", 62, 336], ["SR", 238, 336]] as const)
    .map(([name, x, y]) => `<rect x="${x - 10}" y="${y - 7}" width="20" height="14" rx="3" fill="${PANEL}" stroke="${TEXT}" stroke-width="1.2"/>
      <circle cx="${x}" cy="${y}" r="3.2" fill="none" stroke="${TEXT}"/>
      <text x="${x}" y="${y + 20}" text-anchor="middle" font-family="${MONO}" font-size="8.5" fill="${DIM}">${name}</text>`)
    .join("");
  // the narrator's voice comes mostly from the centre speaker: rings spreading toward the chair
  const waves = [30, 44, 58]
    .map((r, i) => {
      const a0 = (60 * Math.PI) / 180, a1 = (120 * Math.PI) / 180;
      return `<path d="M${f2(150 + r * Math.cos(a0))},${f2(216 + r * Math.sin(a0))} A${r},${r} 0 0 1 ${f2(150 + r * Math.cos(a1))},${f2(216 + r * Math.sin(a1))}" fill="none" stroke="${RED}" stroke-opacity="${[0.9, 0.6, 0.3][i]}" stroke-width="2" stroke-linecap="round"/>`;
    })
    .join("");
  const beat = "h8 l5,-5 l5,5 h6 l5,-28 l6,46 l5,-23 l4,5 h5 l6,-7 l6,7"; // one heartbeat, 61 units long
  return svg(`
    <defs><filter id="er-glow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <rect width="300" height="500" fill="#070606"/>
    <text x="150" y="62" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="14" fill="${TEXT}" letter-spacing="7">ESCAPE ROOM</text>
    <text x="150" y="140" text-anchor="middle" font-family="${MONO}" font-weight="500" font-size="74" fill="${RED}" filter="url(#er-glow)">44:59</text>
    <text x="150" y="168" text-anchor="middle" font-family="${MONO}" font-size="9.5" fill="${DIM}" letter-spacing="3">45 MINUTES TO GET OUT</text>
    <rect x="36" y="196" width="228" height="184" rx="16" fill="#0d0b0a" stroke="${LINE}" stroke-width="1.5"/>
    ${waves}
    <rect x="137" y="286" width="26" height="26" rx="4" fill="${PANEL}" stroke="${DIM}" stroke-width="1.4"/>
    <rect x="135" y="313" width="30" height="7" rx="2" fill="${DIM}"/>
    ${speakers}
    <path d="M0,444 H44 ${beat} H128 M172,444 H196 ${beat} H300" fill="none" stroke="${RED}" stroke-width="2" stroke-linejoin="round" filter="url(#er-glow)"/>
    <path d="M137,438 v-9 a13,13 0 0 1 26,0 v9" fill="none" stroke="${TEXT}" stroke-width="4"/>
    <rect x="130" y="436" width="40" height="32" rx="5" fill="${RED}"/>
    <circle cx="150" cy="449" r="4" fill="#070606"/>
    <rect x="148.5" y="450" width="3" height="9" rx="1" fill="#070606"/>`, "Escape room");
}

export const THEMES: Record<Theme, () => string> = { f1, darts, noise, beaver, rates, vibeshare, shifu, escape };
