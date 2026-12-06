// Skills lab v2: EVERY skill gets a real icon, in the same tile style as Front end / Databases. 6 layouts.
//   node skills-quick2.cjs            -> all     |   node skills-quick2.cjs 3 5   -> some
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'); fs.mkdirSync(OUT, { recursive: true });
const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PUB = 'file:///D:/personal/portfolio/public/skill-icons/';
const GLASS = 'file:///D:/personal/video-creation/video-editing-new/assets/icons/glass/';

// name -> icon. brand = simple-icons svg in hero-lab/icons (inlined, recoloured if needed), png = portfolio icon, glass = studio glass icon
const ICON = {
  'Claude Code': ['brand', 'claude'], 'Codex': ['glass', 'terminal'], 'Spec-driven planning': ['glass', 'document'], 'Automated testing': ['glass', 'bug'],
  'Next.js': ['png', 'nextJs.png'], 'React': ['png', 'react.png'], 'Redux': ['png', 'redux.png'], 'TypeScript': ['png', 'typescript.png'], 'Tailwind CSS': ['png', 'tailwind.png'],
  'Figma-to-code': ['brand', 'figma'], 'React Query': ['brand', 'reactquery'], 'Zod': ['brand', 'zod'],
  'Node.js': ['brand', 'nodedotjs'], 'Express.js': ['png', 'expressjsWhite.png'], 'REST APIs': ['glass', 'api'], 'JWT auth': ['brand', 'jsonwebtokens', '#D63AFF'], 'Role-based access': ['glass', 'team'],
  'Stripe Checkout': ['brand', 'stripe'], 'BullMQ / Redis queues': ['brand', 'redis'],
  'PostgreSQL': ['png', 'postgreSQL.png'], 'Prisma': ['png', 'prismaorm.png'], 'Drizzle': ['brand', 'drizzle'], 'MongoDB': ['png', 'mongodb.png'], 'Mongoose': ['png', 'mongoose.png'],
  'Git & GitHub': ['brand', 'git'], 'Docker': ['brand', 'docker'], 'Vitest': ['brand', 'vitest'],
  'C / C++': ['png', 'c-c++.png'], 'Data structures & algorithms': ['glass', 'network'],
  'LLM apps and RAG': ['glass', 'llm-chip'], 'Scalable PostgreSQL': ['png', 'postgreSQL.png'],
};
const G = ['AI-powered workflow', 'Front end', 'Back end', 'Databases', 'Tools', 'Foundations', 'Learning now'];
const GC = ['#17c9f0', '#7c9cff', '#5fd08a', '#c58bff', '#ffb35c', '#ff7e9d', '#9aa0aa'];
const S = [
  ['Claude Code', 0], ['Codex', 0], ['Spec-driven planning', 0], ['Automated testing', 0],
  ['Next.js', 1], ['React', 1], ['Redux', 1], ['TypeScript', 1], ['Tailwind CSS', 1], ['Figma-to-code', 1], ['React Query', 1], ['Zod', 1],
  ['Node.js', 2], ['Express.js', 2], ['REST APIs', 2], ['JWT auth', 2], ['Role-based access', 2], ['Stripe Checkout', 2], ['BullMQ / Redis queues', 2],
  ['PostgreSQL', 3], ['Prisma', 3], ['Drizzle', 3], ['MongoDB', 3], ['Mongoose', 3],
  ['Git & GitHub', 4], ['Docker', 4, 'Practice project'], ['Vitest', 4],
  ['C / C++', 5], ['Data structures & algorithms', 5],
  ['LLM apps and RAG', 6, 'Exploring at a basic level'], ['Scalable PostgreSQL', 6, 'In progress'],
].map(([name, g, note]) => ({ name, g, note }));
const by = g => S.filter(s => s.g === g);
const esc = s => s.replace(/&/g, '&amp;');
const ic = (name, sz) => {
  const [t, f, col] = ICON[name];
  if (t === 'png') return `<img src="${PUB}${f}" style="width:${sz}px;height:${sz}px;object-fit:contain">`;
  if (t === 'glass') return `<img src="${GLASS}${f}.svg" style="width:${sz}px;height:${sz}px;object-fit:contain">`;
  let svg = fs.readFileSync(path.join(H, 'icons', f + '.svg'), 'utf8');
  if (col) svg = svg.replace(/fill="#[0-9A-Fa-f]+"/, `fill="${col}"`);
  return svg.replace('<svg ', `<svg width="${sz}" height="${sz}" style="display:block" `);
};
// tile sizes: L (front-end style), M (a bit smaller), S (compact, icon left)
const tile = (s, z = 'M') => {
  const sz = { L: 32, M: 26, S: 20 }[z];
  if (z === 'S') return `<div class="tile s">${ic(s.name, sz)}<div class="st"><b>${esc(s.name)}</b>${s.note ? `<em>${esc(s.note)}</em>` : ''}</div></div>`;
  return `<div class="tile ${z.toLowerCase()}">${ic(s.name, sz)}<b>${esc(s.name)}</b>${s.note ? `<em>${esc(s.note)}</em>` : ''}</div>`;
};
const gt = (i, ex = '') => `<div class="gh"><span class="n">0${i + 1}</span><span class="g gl">${G[i]}</span><span class="cnt">${by(i).length}</span>${ex}</div>`;
const grid = (i, cols, z) => `<div class="tg" style="grid-template-columns:repeat(${cols},1fr)">${by(i).map(s => tile(s, z)).join('')}</div>`;
const wrapS = i => `<div class="cw">${by(i).map(s => tile(s, 'S')).join('')}</div>`;
const header = (mt = 0) => `<div class="eb"><i></i>02 — Capabilities</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:54px;margin-top:16px">Tech <span class="acc">Stack</span></div><p class="tx" style="margin-top:12px;font-size:17px">The tools I plan, build, test and ship with.</p>`;

const V = {
  // 1: board, same tile style for every group, lower-priority groups in compact tiles
  1: () => `<div class="a" style="left:669px;top:104px;width:956px">${header()}
    <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:26px">
      <div class="card" style="grid-column:span 5;padding:20px 22px;position:relative;overflow:hidden"><div class="glow"></div>${gt(0)}${grid(0, 2, 'M')}</div>
      <div class="card" style="grid-column:span 7;padding:20px 22px">${gt(1)}${grid(1, 4, 'M')}</div>
      <div class="card" style="grid-column:span 7;padding:20px 22px">${gt(2)}${grid(2, 4, 'M')}</div>
      <div class="card" style="grid-column:span 5;padding:20px 22px">${gt(3)}${grid(3, 3, 'M')}</div>
      <div class="card" style="grid-column:span 4;padding:18px 20px">${gt(4)}${wrapS(4)}</div>
      <div class="card" style="grid-column:span 4;padding:18px 20px">${gt(5)}${wrapS(5)}</div>
      <div class="card dash" style="grid-column:span 4;padding:18px 20px">${gt(6)}${wrapS(6)}</div>
    </div></div>`,

  // 2: priority tiers: four core groups as big tile columns, three small groups as a strip
  2: () => `<div class="a" style="left:669px;top:104px;width:956px">${header()}
    <div style="display:grid;grid-template-columns:1fr 1.15fr 1.15fr 1fr;gap:14px;margin-top:26px;align-items:start">
      ${[0, 1, 2, 3].map(i => `<div class="card" style="padding:18px 16px;${i === 0 ? 'position:relative;overflow:hidden' : ''}">${i === 0 ? '<div class="glow"></div>' : ''}${gt(i)}${grid(i, 2, 'L')}</div>`).join('')}
    </div>
    <div class="mono" style="margin:22px 0 10px">Supporting</div>
    <div style="display:grid;grid-template-columns:1.1fr 1fr 1.4fr;gap:14px">
      <div class="card" style="padding:16px 18px">${gt(4)}${wrapS(4)}</div>
      <div class="card" style="padding:16px 18px">${gt(5)}${wrapS(5)}</div>
      <div class="card dash" style="padding:16px 18px">${gt(6)}${wrapS(6)}</div></div></div>`,

  // 3: logo wall, one row per group; tile size shrinks with priority
  3: () => `<div class="a" style="left:669px;top:92px;width:956px">${header()}
    <div style="margin-top:20px">${G.map((_, i) => {
      const z = i <= 3 ? 'wall' : 'wall sm';
      return `<div style="display:grid;grid-template-columns:172px 1fr;gap:14px;align-items:center;padding:${i <= 3 ? 7 : 5}px 0;border-top:1px solid rgba(255,255,255,.08)">
        <div><div class="g gl" style="font-size:15px;color:${i === 6 ? 'rgba(244,244,245,.7)' : '#f4f4f5'}">${G[i]}</div><div class="mono">0${i + 1} · ${by(i).length} skills</div></div>
        <div style="display:flex;gap:8px">${by(i).map(s => `<div class="tile ${z}">${ic(s.name, i <= 3 ? 30 : 22)}<b>${esc(s.name)}</b>${s.note ? `<em>${esc(s.note)}</em>` : ''}</div>`).join('')}</div></div>`;
    }).join('')}</div></div>`,

  // 4: layered stack, icon tiles inside each layer
  4: () => `<div class="a" style="left:669px;top:104px;width:956px">${header()}
    <div style="display:grid;grid-template-columns:200px 1fr;gap:14px;margin-top:26px">
      <div class="card" style="padding:18px;position:relative;overflow:hidden"><div class="glow"></div>${gt(0)}<div style="display:flex;flex-direction:column;gap:8px">${by(0).map(s => tile(s, 'S')).join('')}</div>
        <div class="mono" style="margin-top:18px;line-height:1.8">Plan → Build<br>Test → Ship</div></div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${[1, 2, 3, 4].map((i, k) => `<div class="card" style="padding:14px 18px;margin-left:${k * 12}px;display:grid;grid-template-columns:116px 1fr;gap:12px;align-items:center">
          <div class="g gl" style="font-size:15px">${G[i]}<div class="mono" style="margin-top:4px">0${i + 1}</div></div>
          <div class="cw" style="gap:8px">${by(i).map(s => tile(s, 'S')).join('')}</div></div>`).join('')}
        <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:12px;margin-left:48px">
          <div class="card" style="padding:14px 18px">${gt(5)}${wrapS(5)}</div>
          <div class="card dash" style="padding:14px 18px">${gt(6)}${wrapS(6)}</div></div></div></div></div>`,

  // 5: four columns of icon rows + a compact footer strip
  5: () => `<div class="a" style="left:669px;top:104px;width:956px">${header()}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px;align-items:start">
      ${[0, 1, 2, 3].map(i => `<div class="card" style="padding:16px 14px">${gt(i)}<div style="display:flex;flex-direction:column;gap:6px">${by(i).map(s => `<div class="row">${ic(s.name, 24)}<span>${esc(s.name)}</span></div>`).join('')}</div></div>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:1.1fr 1fr 1.5fr;gap:14px;margin-top:14px">
      <div class="card" style="padding:14px 16px">${gt(4)}<div class="cw">${by(4).map(s => tile(s, 'S')).join('')}</div></div>
      <div class="card" style="padding:14px 16px">${gt(5)}<div class="cw">${by(5).map(s => tile(s, 'S')).join('')}</div></div>
      <div class="card dash" style="padding:14px 16px">${gt(6)}<div class="cw">${by(6).map(s => tile(s, 'S')).join('')}</div></div></div></div>`,

  // 6: one icon grid for all 31 skills, colour dot per group, legend on top
  6: () => `<div class="a" style="left:669px;top:104px;width:956px">${header()}
    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:24px">${G.map((g, i) => `<span class="lg"><i style="background:${GC[i]}"></i>${g}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:8px;margin-top:16px">${S.map(s => `<div class="tile gridt ${s.g === 6 ? 'dash' : ''}" style="border-top:2px solid ${GC[s.g]}">${ic(s.name, 30)}<b>${esc(s.name)}</b>${s.note ? `<em>${esc(s.note)}</em>` : ''}</div>`).join('')}</div></div>`,
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:1080px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}.dash{border-style:dashed}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.gh{display:flex;align-items:center;gap:8px;margin-bottom:12px}.gh .n{font:400 11px 'Space Mono';color:#17c9f0}.gl{font-weight:600;font-size:16px;letter-spacing:-.01em}.cnt{margin-left:auto;font:400 11px 'Space Mono';color:rgba(244,244,245,.4)}
.cw{display:flex;flex-wrap:wrap;gap:8px}.tg{display:grid;gap:8px}
.tile{display:flex;flex-direction:column;align-items:flex-start;gap:9px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06)}
.tile b{font-size:12.5px;font-weight:600;line-height:1.25}.tile em{font-style:normal;font-size:10.5px;color:rgba(244,244,245,.5);margin-top:-4px}
.tile.l{padding:13px}.tile.l b{font-size:13px}.tile.m{padding:11px}
.tile.s{flex-direction:row;align-items:center;gap:9px;padding:7px 12px 7px 9px;border-radius:12px}.tile.s b{font-size:12.5px;font-weight:500;white-space:nowrap}.tile.s em{margin:2px 0 0;white-space:nowrap;display:block}.tile.s .st{display:flex;flex-direction:column}
.tile.wall{flex:none;width:88px;min-height:92px;padding:10px;gap:7px;align-items:center;text-align:center}.tile.wall b{font-size:11px;font-weight:500}.tile.wall em{font-size:9.5px;margin:0}
.tile.wall.sm{min-height:74px;padding:8px}
.tile.gridt{padding:12px 10px;align-items:center;text-align:center;gap:8px;min-height:104px;justify-content:flex-start}.tile.gridt b{font-size:11.5px;font-weight:500}.tile.gridt em{font-size:9.5px;margin:0}
.row{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:10px;background:rgba(255,255,255,.04);font-size:13px;font-weight:500}.row span{line-height:1.2}
.lg{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:rgba(244,244,245,.7)}.lg i{width:8px;height:8px;border-radius:50%}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const links = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${links.map(([l, x]) => `<div class=nl style="left:${x}px;${l === 'Skills' ? 'color:#fff;font-weight:600' : ''}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;

const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `skills2-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1920,1080', '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `skills2-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
