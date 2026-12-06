// Before & After lab: 6 layouts, same content, locked foam style + locked sidebar.  node ba-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const HT = 1080;
// DRAFT copy from the owner's own words (numbers to be confirmed by him)
const CTX = 'In-house hotel operations platform · SpaceCats Tech';
const BEFORE = ['About 1 year without a release', 'Many roles and changing requirements', 'Project structure kept shifting'];
const AFTER = ['5 modules released in the first month', 'About 80% of the scope released in 2 months', 'Built with my team, spec-driven and AI-assisted'];
const HOW = [['Specs first', 'Each module planned on paper before code.'], ['Small slices', 'Big features split into shippable pieces.'], ['AI-assisted, human-checked', 'Claude Code for speed; we reviewed and tested what shipped.']];
const head = (c = '') => `<div class="eb" style="${c}"><i></i>Impact — Before &amp; after</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1.02;font-size:54px;margin-top:16px">From stuck to <span class="acc">shipped.</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:640px">${CTX}</p>`;
const li = (arr, dot) => `<ul class="bl">${arr.map(x => `<li><i style="background:${dot}"></i>${x}</li>`).join('')}</ul>`;
const tag = (t, c) => `<span class="pill" style="color:${c};border-color:${c}55;background:${c}18">${t}</span>`;
const GREY = '#8a8f98', CY = '#17c9f0';
const stat = (n, l, c = '#fff') => `<div><div class="g" style="font-size:44px;font-weight:600;letter-spacing:-.03em;line-height:1;color:${c}">${n}</div><div style="font-size:12.5px;color:rgba(244,244,245,.6);margin-top:8px;line-height:1.4">${l}</div></div>`;
const howRow = () => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px">${HOW.map((h, i) => `<div class="card" style="padding:18px 20px"><div class="mono" style="color:${CY}">0${i + 1}</div><div class="g" style="font-weight:600;font-size:16px;margin-top:8px">${h[0]}</div><p class="tx" style="font-size:13px;margin-top:6px">${h[1]}</p></div>`).join('')}</div>`;
const A = (top = 104) => `class="a" style="left:669px;top:${top}px;width:956px"`;

// ---- Project turnaround: locked compare-slider body + multi-case selector variations ----
const CASES = [
  { n: '01', title: 'Hotel Operations Platform', ctx: 'Company project · SpaceCats Tech', before: { big: '~12 mo', lab: 'without a release', b: BEFORE }, after: { stats: [['5', 'modules in month one'], ['~80%', 'scope in 2 months']], b: AFTER } },
];
const SOON = [{ n: '02', title: 'Next case', ctx: 'Added soon' }, { n: '03', title: 'Next case', ctx: 'Added soon' }];
const headT = () => `<div class="eb"><i></i>06 — Impact</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1.02;font-size:54px;margin-top:16px">Project <span class="acc">turnaround.</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:640px">How a stalled hotel operations platform reached release in two months.</p>`;
const slider = (c, h = 300) => `<div class="card" style="padding:0;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;position:relative;min-height:${h}px">
  <div style="padding:28px;background:repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 10px,transparent 10px 20px);filter:saturate(0)">${tag('Before', GREY)}<div style="margin-top:20px">${stat(c.before.big, c.before.lab, 'rgba(244,244,245,.8)')}</div>${li(c.before.b, GREY)}</div>
  <div style="padding:28px 28px 28px 42px;background:radial-gradient(90% 90% at 100% 0%,rgba(23,201,240,.14),transparent 70%)">${tag('After', CY)}<div style="margin-top:20px;display:flex;gap:30px">${c.after.stats.map(s => stat(s[0], s[1], CY)).join('')}</div>${li(c.after.b, CY)}</div>
  <div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:${CY};box-shadow:0 0 14px ${CY}"></div>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:#0d0e11;border:2px solid ${CY};display:flex;align-items:center;justify-content:center;color:${CY};font-weight:700">⇆</div></div>`;
const caseHead = c => `<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><span class="mono" style="color:${CY}">${c.n}</span><span class="g" style="font-weight:600;font-size:19px">${c.title}</span><span class="mono">${c.ctx}</span></div>`;
const A0 = CASES[0];
const V = {
  // 1: tab pills above the card
  1: () => `<div ${A()}>${headT()}
    <div style="display:flex;gap:10px;margin-top:30px;align-items:center"><div class="tab on"><span class="mono" style="color:${CY}">01</span>Hotel Operations Platform</div>${SOON.map(s => `<div class="tab off"><span class="mono">${s.n}</span>${s.title}<span class="mono" style="font-size:9px">soon</span></div>`).join('')}<span style="margin-left:auto" class="mono">1 / 3</span></div>
    <div style="margin-top:14px">${slider(A0, 320)}</div>${howRow()}</div>`,

  // 2: case list on the left, slider on the right
  2: () => `<div ${A()}>${headT()}<div style="display:grid;grid-template-columns:250px 1fr;gap:16px;margin-top:30px;align-items:start">
    <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px"><div class="mi on"><span class="mono" style="color:${CY}">01</span><div><div style="font-size:14px;font-weight:600;line-height:1.3">Hotel Operations Platform</div><div class="mono" style="font-size:9.5px;margin-top:4px">SpaceCats Tech</div></div></div>${SOON.map(s => `<div class="mi"><span class="mono">${s.n}</span><div><div style="font-size:14px;color:rgba(244,244,245,.45)">${s.title}</div><div class="mono" style="font-size:9.5px;margin-top:4px">Added soon</div></div></div>`).join('')}</div>
    <div>${caseHead(A0)}${slider(A0, 330)}</div></div>${howRow()}</div>`,

  // 3: accordion, first case open
  3: () => `<div ${A()}>${headT()}<div style="display:flex;flex-direction:column;gap:12px;margin-top:30px">
    <div class="card" style="padding:16px 16px 18px;border-color:rgba(23,201,240,.3)"><div style="display:flex;align-items:center;justify-content:space-between;padding:2px 8px 14px"><div style="display:flex;align-items:center;gap:14px"><span class="mono" style="color:${CY}">01</span><span class="g" style="font-weight:600;font-size:20px">Hotel Operations Platform</span><span class="mono">Company project · SpaceCats Tech</span></div><span style="color:${CY};font-size:18px">−</span></div>${slider(A0, 290)}</div>
    ${SOON.map(s => `<div class="card dashx" style="padding:18px 24px;display:flex;align-items:center;justify-content:space-between"><div style="display:flex;align-items:center;gap:14px"><span class="mono">${s.n}</span><span style="font-size:16px;color:rgba(244,244,245,.45)" class="g">${s.title}</span><span class="mono" style="font-size:9.5px">Added soon</span></div><span style="color:rgba(244,244,245,.4);font-size:18px">+</span></div>`).join('')}</div>${howRow()}</div>`,

  // 4: carousel controls with counter and dots
  4: () => `<div ${A()}>${headT()}<div style="display:flex;align-items:center;justify-content:space-between;margin-top:30px">${caseHead(A0).replace('margin-bottom:14px', 'margin-bottom:0')}<div style="display:flex;align-items:center;gap:14px"><span class="mono">01 / 03</span><div style="display:flex;gap:6px"><i style="width:22px;height:6px;border-radius:9px;background:${CY}"></i><i style="width:6px;height:6px;border-radius:9px;background:rgba(255,255,255,.25)"></i><i style="width:6px;height:6px;border-radius:9px;background:rgba(255,255,255,.25)"></i></div><div class="arr">←</div><div class="arr on2">→</div></div></div>
    <div style="margin-top:14px">${slider(A0, 330)}</div>${howRow()}</div>`,

  // 5: thumbnail cards row above, active highlighted
  5: () => `<div ${A()}>${headT()}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px">
    <div class="card" style="padding:14px 16px;border-color:rgba(23,201,240,.4);box-shadow:0 0 0 1px rgba(23,201,240,.15)"><div style="display:flex;gap:4px;height:34px"><div style="flex:1;border-radius:8px;background:repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 6px,rgba(255,255,255,.02) 6px 12px)"></div><div style="flex:1;border-radius:8px;background:linear-gradient(90deg,rgba(23,201,240,.25),${CY})"></div></div><div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px"><span class="g" style="font-weight:600;font-size:15px">Hotel Operations Platform</span><span class="mono" style="color:${CY}">01</span></div><div class="mono" style="font-size:9.5px;margin-top:5px">~12 mo → 2 mo</div></div>
    ${SOON.map(s => `<div class="card dashx" style="padding:14px 16px;opacity:.7"><div style="height:34px;border-radius:8px;border:1px dashed rgba(255,255,255,.14)"></div><div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px"><span class="g" style="font-size:15px;color:rgba(244,244,245,.45)">${s.title}</span><span class="mono">${s.n}</span></div><div class="mono" style="font-size:9.5px;margin-top:5px">Added soon</div></div>`).join('')}</div>
    <div style="margin-top:14px">${slider(A0, 310)}</div>${howRow()}</div>`,

  // 6: segmented switch inside the card header, result stats inline
  6: () => `<div ${A()}>${headT()}<div class="card" style="margin-top:30px;padding:14px 14px 0;overflow:hidden">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 6px 14px"><div class="seg"><div class="s on">01 · Hotel Operations Platform</div><div class="s">02</div><div class="s">03</div></div><div style="display:flex;gap:18px;align-items:center"><span style="font-size:13px"><b class="g" style="color:${CY};font-size:18px">5</b> modules</span><span style="font-size:13px"><b class="g" style="color:${CY};font-size:18px">~80%</b> in 2 mo</span></div></div>
    <div style="margin:0 -14px;border-top:1px solid rgba(255,255,255,.1)">${slider(A0, 300).replace('class="card"', 'class=""').replace('border-radius:20px', '')}</div></div>${howRow()}</div>`,
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:${HT}px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}
.tile{padding:18px 20px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.pill{display:inline-block;font:400 10px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;padding:4px 11px;border-radius:999px;border:1px solid}
.bl{list-style:none;margin-top:20px;display:flex;flex-direction:column;gap:10px;font-size:14px;color:rgba(244,244,245,.78);line-height:1.5}.bl li{display:flex;gap:10px;align-items:baseline}.bl li i{width:6px;height:6px;border-radius:50%;flex:none;transform:translateY(-2px)}
.tab{display:flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;font-size:13.5px;font-weight:600;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}.tab.on{border-color:rgba(23,201,240,.5);background:rgba(23,201,240,.1);color:#fff}.tab.off{border-style:dashed;color:rgba(244,244,245,.45);font-weight:500}
.mi{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:12px;border:1px solid transparent}.mi.on{background:rgba(23,201,240,.08);border-color:rgba(23,201,240,.3)}
.dashx{border-style:dashed}.arr{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;color:rgba(244,244,245,.7)}.arr.on2{background:rgba(255,255,255,.06);color:#fff}
.seg{display:flex;gap:4px;padding:4px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}.seg .s{padding:8px 16px;border-radius:999px;font-size:13px;color:rgba(244,244,245,.5)}.seg .s.on{background:rgba(23,201,240,.14);color:#fff;font-weight:600;border:1px solid rgba(23,201,240,.4)}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const nav = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="sidebar-new.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${nav.map(([l, x]) => `<div class=nl style="left:${x}px">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `ba2-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1920,${HT}`, '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `ba2-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
