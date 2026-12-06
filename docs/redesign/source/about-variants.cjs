// About-section layout lab. Same content, 4 layouts. Plain headless Chrome, no dev server.
//   node about-quick.cjs            -> all     |   node about-quick.cjs a c   -> some
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'); fs.mkdirSync(OUT, { recursive: true });
const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const Q = [
  { n: 1, label: 'Communication & Collaboration', text: 'I work daily with designers, a tech lead, PM and QA in a remote Scrum team, and guide new front-end teammates and interns. I have spoken with 1,000+ people on Clubhouse, HelloTalk and Duolingo.' },
  { n: 2, label: 'Problem Breakdown', text: 'I think on paper and split large features into small pieces. Clarity helps me build and test each part.' },
  { n: 3, label: 'Continuous Learning', text: 'I am exploring LLMs and RAG at a basic level, heading toward AI engineering.' },
];
const L = [
  { t: 'Next Level AI-Driven Software Engineering Bootcamp', s: 'Programming Hero', st: 'almost done' },
  { t: 'Scalable Databases with PostgreSQL', s: 'Stack Learner', st: 'in progress' },
  { t: 'Deep-focus study sessions', s: 'by Fahim Abdullah', st: '' },
  { t: 'Data Structures & Algorithms', s: 'Phitron, 2026', st: 'completed' },
];
const esc = s => s.replace(/&/g, '&amp;');
const title = (sz) => `<div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1.02;font-size:${sz}px">My top<br><span class="acc">3 qualifications</span> include:</div>`;
const eyebrow = `<div class="eb"><i></i>01 — Who I am</div>`;
const pill = st => st ? `<span class="pill ${st.replace(' ', '-')}">${st}</span>` : '';
const num = n => `<span class="num">${n}</span>`;

const V = {
  // a: header, then three equal cards, then a wide "learning path" card
  a: () => `<div class="a" style="left:669px;top:104px;width:956px">
    ${eyebrow}<div style="margin-top:16px">${title(54)}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:36px">
      ${Q.map(q => `<div class="card" style="padding:26px 24px">${num(q.n)}<div class="g lab">${esc(q.label)}</div><p class="tx">${q.text}</p></div>`).join('')}
    </div>
    <div class="card" style="margin-top:18px;padding:24px 28px">
      <div class="mono">Learning path</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 28px;margin-top:16px">
        ${L.map(l => `<div class="li"><div><b>${esc(l.t)}</b><span>${esc(l.s)}</span></div>${pill(l.st)}</div>`).join('')}
      </div></div></div>`,

  // b: editorial, sticky-style title left, big numbered rows right
  b: () => `<div class="a" style="left:669px;top:104px;width:956px;display:grid;grid-template-columns:330px 1fr;gap:56px">
    <div>${eyebrow}<div style="margin-top:16px">${title(42)}</div>
      <p class="tx" style="margin-top:22px;max-width:290px">Three things that shape how I work with a team, break down features and keep learning.</p></div>
    <div>${Q.map((q, i) => `<div style="display:grid;grid-template-columns:78px 1fr;gap:10px;padding:26px 0;border-top:1px solid rgba(255,255,255,.1)">
        <div class="g big">0${q.n}</div>
        <div><div class="g lab" style="margin-top:6px">${esc(q.label)}</div><p class="tx" style="margin-top:8px">${q.text}</p>
          ${i === 2 ? `<div style="display:flex;flex-direction:column;gap:9px;margin-top:16px">${L.map(l => `<div class="li2"><span class="d ${l.st.replace(' ', '-')}"></span><span><b>${esc(l.t)}</b> <em>${esc(l.s)}</em></span>${pill(l.st)}</div>`).join('')}</div>` : ''}
        </div></div>`).join('')}</div></div>`,

  // c: bento grid
  c: () => `<div class="a" style="left:669px;top:104px;width:956px">
    <div style="display:flex;justify-content:space-between;align-items:flex-end">${'<div>' + eyebrow + '<div style="margin-top:16px">' + title(50) + '</div></div>'}
      <div class="mono" style="padding-bottom:8px">3 qualifications · 4 courses</div></div>
    <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:16px;margin-top:34px">
      <div class="card" style="grid-column:span 7;padding:30px;position:relative;overflow:hidden"><div class="glow"></div>${num(1)}<div class="g lab" style="font-size:26px">${esc(Q[0].label)}</div><p class="tx" style="font-size:17px;margin-top:12px">${Q[0].text}</p>
        <div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">${['Designers', 'Tech lead', 'PM', 'QA', 'Interns'].map(c => `<span class="chip">${c}</span>`).join('')}</div></div>
      <div class="card" style="grid-column:span 5;padding:30px">${num(2)}<div class="g lab" style="font-size:24px">${esc(Q[1].label)}</div><p class="tx" style="font-size:17px;margin-top:12px">${Q[1].text}</p></div>
      <div class="card" style="grid-column:span 12;padding:28px 30px"><div style="display:flex;gap:16px;align-items:center">${num(3)}<div><div class="g lab" style="font-size:24px;margin:0">${esc(Q[2].label)}</div><p class="tx" style="margin-top:4px">${Q[2].text}</p></div></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px">${L.map(l => `<div class="mini"><div style="min-height:46px"><b>${esc(l.t)}</b></div><span>${esc(l.s)}</span><div style="margin-top:10px">${pill(l.st) || '<span class="pill none">ongoing</span>'}</div></div>`).join('')}</div></div>
    </div></div>`,

  // d: vertical timeline with connected learning card
  d: () => `<div class="a" style="left:669px;top:104px;width:956px">
    ${eyebrow}<div style="margin-top:16px">${title(52)}</div>
    <div style="position:relative;margin-top:40px;padding-left:64px">
      <div class="a" style="left:21px;top:20px;bottom:40px;width:2px;background:linear-gradient(to bottom,hsl(190 90% 52%),rgba(23,201,240,.15))"></div>
      ${Q.slice(0, 2).map(q => `<div style="position:relative;margin-bottom:22px"><div class="a node" style="left:-64px;top:6px">${q.n}</div>
        <div class="card" style="padding:22px 26px"><div class="g lab" style="margin:0">${esc(q.label)}</div><p class="tx" style="margin-top:8px;max-width:760px">${q.text}</p></div></div>`).join('')}
      <div style="position:relative"><div class="a node" style="left:-64px;top:6px">3</div>
        <div class="card" style="padding:22px 26px;display:grid;grid-template-columns:1fr 1fr;gap:28px">
          <div><div class="g lab" style="margin:0">${esc(Q[2].label)}</div><p class="tx" style="margin-top:8px">${Q[2].text}</p></div>
          <div style="display:flex;flex-direction:column;gap:11px">${L.map(l => `<div class="li2"><span class="d ${l.st.replace(' ', '-')}"></span><span><b>${esc(l.t)}</b> <em>${esc(l.s)}</em></span>${pill(l.st)}</div>`).join('')}</div>
        </div></div></div></div>`,
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:1080px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 12px 'Space Mono';letter-spacing:.16em;text-transform:uppercase;color:rgba(244,244,245,.55)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}
.num{display:inline-flex;width:34px;height:34px;border-radius:50%;border:2px solid #17c9f0;align-items:center;justify-content:center;font:600 14px 'Space Grotesk';margin-bottom:14px}
.node{width:44px;height:44px;border-radius:50%;background:#0A0A0A;border:2px solid #17c9f0;box-shadow:0 0 0 6px rgba(23,201,240,.1),0 0 24px rgba(23,201,240,.35);display:flex;align-items:center;justify-content:center;font:600 16px 'Space Grotesk'}
.lab{font-weight:600;font-size:20px;color:#17c9f0;letter-spacing:-.01em;margin-bottom:10px}
.tx{font-size:15.5px;line-height:1.65;color:rgba(244,244,245,.68)}
.big{font-size:46px;font-weight:600;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1.5px rgba(23,201,240,.8);line-height:1}
.li{display:flex;justify-content:space-between;gap:14px;align-items:center;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.04)}
.li b,.li2 b{font-weight:600;font-size:14.5px;display:block}.li span{font-size:12.5px;color:rgba(244,244,245,.55)}
.li2{display:flex;align-items:center;gap:10px;font-size:14px}.li2 b{display:inline}.li2 em{font-style:normal;color:rgba(244,244,245,.5);font-size:13px}.li2 .pill{margin-left:auto}
.pill{font-size:11px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.15);color:rgba(244,244,245,.75);white-space:nowrap}
.pill.completed{background:rgba(23,201,240,.15);border-color:rgba(23,201,240,.5);color:#17c9f0}
.pill.in-progress,.pill.almost-done{border-color:rgba(255,200,87,.5);color:#ffc857;background:rgba(255,200,87,.08)}
.d{width:9px;height:9px;border-radius:50%;border:2px solid rgba(244,244,245,.4);flex:none}.d.completed{background:#17c9f0;border-color:#17c9f0}.d.in-progress,.d.almost-done{border-color:#ffc857}
.chip{font-size:12.5px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}
.mini{background:rgba(255,255,255,.04);border-radius:14px;padding:16px}.mini b{font-size:14px;font-weight:600;line-height:1.3;display:block}.mini span{font-size:12.5px;color:rgba(244,244,245,.55)}.pill.none{border-style:dashed}
.glow{position:absolute;right:-60px;top:-60px;width:260px;height:260px;background:radial-gradient(circle,rgba(23,201,240,.18),transparent 70%)}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const links = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${links.map(([l, x]) => `<div class=nl style="left:${x}px;${l === 'About' ? 'color:#fff;font-weight:600' : ''}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;

const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `about-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1920,1080', '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `about-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
