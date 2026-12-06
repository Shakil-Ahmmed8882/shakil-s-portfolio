// /me page lab: 6 layouts, same content, locked foam style.  node me-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PHOTO = 'file:///D:/personal/portfolio/public/me/me.jpeg';
const B = [
  ['How I work', 'I think on paper, write specs and break large features into smaller pieces. Clarity helps me decide what to build and how to check it.'],
  ['AI in my workflow', 'I use Claude Code and Codex in a spec-driven workflow. I review what they produce and run typechecks, lint, unit tests and end-to-end tests on my own backend. I keep ownership of the result.'],
  ['Learning now', 'I am exploring LLMs and RAG at a basic level, heading toward AI engineering. My AI-driven software engineering bootcamp is almost done, and I am studying scalable PostgreSQL. I also use deep-focus study sessions.'],
  ['How I got here', 'I left school early and worked physical jobs before deciding to build a skill. Programming Hero courses in 2023 and 2024 helped me learn web development. I built projects, then moved into developer roles.'],
  ['Beyond code', 'I exercise, read and practise English. I have played a lot of cricket and enjoy drawing, small circuits, space and astronomy, psychology, general knowledge and habit building.'],
  ['Communication', 'I work in English with US teammates and have spoken with 1,000+ people through Clubhouse, HelloTalk and Duolingo.'],
];
const INTRO = 'I build web applications and keep learning how to own the whole software lifecycle: planning, building, testing and shipping. Since March 2025, I have worked as a Front-End Developer at SpaceCats Tech for a US hospitality client.';
const n = i => String(i + 1).padStart(2, '0');
const head = (maxw = 760) => `<div class="eb"><i></i>Learn more about me</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1.02;font-size:54px;margin-top:16px;max-width:${maxw}px">The person behind <span class="acc">the work</span></div>`;
const intro = (w = 600, fs_ = 17) => `<p class="tx" style="margin-top:16px;font-size:${fs_}px;max-width:${w}px">${INTRO}</p>`;
const proof = (g = 12) => `<div style="display:flex;gap:${g}px"><div class="tile2"><div class="g" style="font-size:30px;font-weight:600;line-height:1">3+</div><div class="mono" style="margin-top:6px">Years hands-on</div></div><div class="tile2"><div class="g" style="font-size:30px;font-weight:600;line-height:1">188</div><div class="mono" style="margin-top:6px">Problems solved</div></div></div>`;
const cta = () => `<div class="send">Say hello ↗</div>`;
const photo = (w, h, extra = '') => `<div style="width:${w}px;height:${h}px;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.12);flex:none;${extra}"><img src="${PHOTO}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>`;
const bcard = (i, pad = 22, fs_ = 14) => `<div class="card" style="padding:${pad}px"><div class="mono" style="color:#17c9f0">${n(i)}</div><div class="g" style="font-weight:600;font-size:20px;letter-spacing:-.01em;margin-top:10px">${B[i][0]}</div><p class="tx" style="font-size:${fs_}px;margin-top:10px">${B[i][1]}</p></div>`;
const A = (top = 104) => `class="a" style="left:669px;top:${top}px;width:956px"`;
const closing = () => `<div style="margin-top:34px;padding-top:26px;border-top:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;align-items:center"><span class="mono">Let's build something useful</span>${cta()}</div>`;

const V = {
  // 1: hero-style split, then 3x2 cards
  1: () => `<div ${A()}><div style="display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:center"><div>${head()}${intro()}<div style="margin-top:26px">${proof()}</div></div>${photo(380, 470, 'justify-self:end;width:100%;max-width:380px')}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:44px">${B.map((_, i) => bcard(i, 20, 13.5)).join('')}</div>${closing()}</div>`,

  // 2: sticky portrait column left, stacked blocks right
  2: () => `<div ${A()}><div style="display:grid;grid-template-columns:330px 1fr;gap:34px;align-items:start">
    <div class="card" style="padding:16px">${photo(298, 372, 'width:100%')}<div style="padding:18px 6px 6px"><div class="g" style="font-weight:600;font-size:22px">Shakil Ahmmed</div><div style="font-size:13.5px;color:rgba(244,244,245,.65);margin-top:4px">AI-Powered Full-Stack Developer</div><div style="margin-top:16px">${proof(10)}</div><div style="margin-top:18px">${cta()}</div></div></div>
    <div>${head(600)}${intro(600, 16)}<div style="display:flex;flex-direction:column;gap:12px;margin-top:28px">${B.map((_, i) => bcard(i, 20, 13.5)).join('')}</div></div></div></div>`,

  // 3: bento with portrait tile
  3: () => `<div ${A()}>${head()}${intro(640)}
    <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:34px">
      <div style="grid-column:span 4;grid-row:span 2">${photo(300, 470, 'width:100%;height:100%;min-height:470px')}</div>
      <div style="grid-column:span 8">${bcard(0, 22, 14.5)}</div>
      <div style="grid-column:span 4">${bcard(1, 20, 13)}</div><div style="grid-column:span 4">${bcard(2, 20, 13)}</div>
      <div style="grid-column:span 6">${bcard(3, 22, 14)}</div><div style="grid-column:span 6">${bcard(4, 22, 14)}</div>
      <div style="grid-column:span 12">${bcard(5, 22, 14.5)}</div>
      <div style="grid-column:span 12;display:flex;justify-content:space-between;align-items:center">${proof()}${cta()}</div></div></div>`,

  // 4: chapter rows
  4: () => `<div ${A()}><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:30px"><div>${head(620)}${intro(600, 16)}</div>${photo(210, 262)}</div>
    <div class="card" style="margin-top:34px;padding:4px 28px">${B.map((b, i) => `<div style="display:grid;grid-template-columns:56px 220px 1fr;gap:24px;padding:24px 0;${i ? 'border-top:1px solid rgba(255,255,255,.08)' : ''}"><span class="mono" style="color:#17c9f0;padding-top:6px">${n(i)}</span><div class="g" style="font-weight:600;font-size:20px;letter-spacing:-.01em">${b[0]}</div><p class="tx" style="font-size:14.5px">${b[1]}</p></div>`).join('')}</div>
    <div style="margin-top:20px;display:flex;justify-content:space-between;align-items:center">${proof()}${cta()}</div></div>`,

  // 5: zigzag story with a spine
  5: () => `<div ${A()}><div style="text-align:center;display:flex;flex-direction:column;align-items:center"><div class="eb"><i></i>Learn more about me<i></i></div>${photo(150, 150, 'border-radius:50%;margin-top:22px')}<div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1.02;font-size:54px;margin-top:22px">The person behind <span class="acc">the work</span></div><p class="tx" style="margin-top:16px;font-size:17px;max-width:680px">${INTRO}</p><div style="margin-top:22px">${proof()}</div></div>
    <div style="position:relative;margin-top:40px"><div style="position:absolute;left:50%;top:0;bottom:0;width:1px;background:linear-gradient(rgba(23,201,240,.7),rgba(255,255,255,.1))"></div>
    ${B.map((_, i) => `<div style="display:flex;${i % 2 ? 'justify-content:flex-end' : ''};margin-bottom:14px;position:relative"><i style="position:absolute;left:50%;top:26px;transform:translateX(-50%);width:11px;height:11px;border-radius:50%;background:#0A0A0A;border:2px solid #17c9f0"></i><div style="width:46%">${bcard(i, 20, 13.5)}</div></div>`).join('')}</div>
    <div style="display:flex;justify-content:center;margin-top:24px">${cta()}</div></div>`,

  // 6: portrait banner + three-column grid with big numbers
  6: () => `<div ${A()}><div class="card" style="padding:0;overflow:hidden;position:relative;display:grid;grid-template-columns:1.3fr 1fr;min-height:380px"><div class="glow"></div><div style="padding:34px 36px;display:flex;flex-direction:column;justify-content:center">${head(520)}${intro(500, 15.5)}<div style="margin-top:22px;display:flex;gap:16px;align-items:center">${proof()}${cta()}</div></div>
      <div style="position:relative"><img src="${PHOTO}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 35%)"></div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px">${B.map((b, i) => `<div class="card" style="padding:22px;position:relative;overflow:hidden"><div class="g" style="position:absolute;right:16px;top:8px;font-size:54px;font-weight:600;color:rgba(255,255,255,.05)">${n(i)}</div><div class="g" style="font-weight:600;font-size:19px;letter-spacing:-.01em;position:relative">${b[0]}</div><p class="tx" style="font-size:13.5px;margin-top:10px;position:relative">${b[1]}</p></div>`).join('')}</div></div>`,
};
const HT = { 1: 1300, 2: 1400, 3: 1500, 4: 1300, 5: 2120, 6: 1100 };
const CSS = h => `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:${h}px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.send{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:14px;box-shadow:0 4px 20px -4px rgba(23,201,240,.45);white-space:nowrap}
.tile2{padding:14px 18px;border-radius:14px;background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);min-width:136px}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const nav = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = (body, h) => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS(h)}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${nav.map(([l, x]) => `<div class=nl style="left:${x}px;${l === 'More about me' ? 'color:#fff;font-weight:600' : ''}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `me-${k}.html`); fs.writeFileSync(f, page(V[k](), HT[k]));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1920,${HT[k]}`, '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `me-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
