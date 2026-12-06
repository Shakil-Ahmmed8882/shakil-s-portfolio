// Contact + footer lab: 6 layouts, same content, locked foam style.  node contact-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const HT = 1500;
const svgf = n => fs.readFileSync(path.join(H, 'icons', n + '.svg'), 'utf8');
const ic = (n, sz = 20) => {
  if (n === 'linkedin') return `<img src="file:///D:/personal/portfolio/public/social-icons/linkedIn.png" style="width:${sz}px;height:${sz}px;object-fit:contain">`;
  if (n === 'email') return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
  return svgf(n).replace('<svg ', `<svg width="${sz}" height="${sz}" style="display:block" `);
};
const EMAIL = 'shakilahmmed8882@gmail.com';
const SO = [['whatsapp', 'WhatsApp'], ['linkedin', 'LinkedIn'], ['email', 'Email'], ['facebook', 'Facebook'], ['github', 'GitHub']];
const QL = ['About', 'Skills', 'Experience', 'Projects', 'Contact', 'More about me'];
const TITLE = `<div class="eb"><i></i>05 — Contact</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:54px;margin-top:16px">Say <span class="acc">hello</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:560px">I can help with full-stack web apps, production front ends and AI-assisted delivery.</p>`;
const field = (l, ph, tall) => `<div style="display:flex;flex-direction:column;gap:7px"><label class="mono">${l}</label><div class="inp" style="${tall ? 'height:120px;align-items:flex-start;padding-top:13px' : ''}">${ph}</div></div>`;
const btn = (extra = '') => `<div class="send" style="${extra}">Send message ↗</div>`;
const form = (cols = 1) => cols === 2
  ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">${field('Name', 'Your name')}${field('Email', 'you@domain.com')}</div><div style="margin-top:14px">${field('Message', 'Tell me about your project, timeline, and goals…', 1)}</div><div style="display:flex;justify-content:flex-end;margin-top:16px">${btn()}</div>`
  : `<div style="display:flex;flex-direction:column;gap:14px">${field('Name', 'Your name')}${field('Email', 'you@domain.com')}${field('Message', 'Tell me about your project, timeline, and goals…', 1)}<div style="display:flex;justify-content:flex-end">${btn()}</div></div>`;
const row = (id, l) => `<div class="srow"><div class="ib">${ic(id, 20)}</div><div style="flex:1"><div style="font-size:14px;font-weight:600">${l}</div>${id === 'email' ? `<div style="font-size:12px;color:rgba(244,244,245,.6);margin-top:2px">${EMAIL}</div>` : ''}</div><span style="color:rgba(244,244,245,.5)">↗</span></div>`;
const stile = (id, l) => `<div class="tile2"><div class="ib">${ic(id, 22)}</div><div style="font-size:13.5px;font-weight:600;margin-top:12px">${l}</div>${id === 'email' ? `<div style="font-size:11px;color:rgba(244,244,245,.55);margin-top:3px;word-break:break-all">${EMAIL}</div>` : '<div class="mono" style="font-size:9.5px;margin-top:5px">Open ↗</div>'}</div>`;
const chip = (id, l) => `<span class="chip2"><span style="display:flex">${ic(id, 16)}</span>${l}</span>`;
const mini = id => `<div class="ib sm">${ic(id, 16)}</div>`;
const resume = `<div class="send" style="padding:10px 18px;font-size:13px;display:inline-flex">⤓ Download Resume</div>`;
const copy = `<div style="display:flex;justify-content:space-between;align-items:center;padding-top:18px;margin-top:22px;border-top:1px solid rgba(255,255,255,.08)"><span class="mono">© 2026 Shakil Ahmmed. All rights reserved.</span><span class="mono">Built with intent · Next.js</span></div>`;
const blurb = `<p class="tx" style="font-size:14px;max-width:300px;margin-top:10px">AI-powered full-stack developer with <b style="color:#17c9f0;font-weight:600">3+ years</b> of hands-on experience building web applications.</p>`;
const brand = `<div class="g" style="font-weight:600;font-size:20px;display:flex;align-items:center;gap:10px"><span style="color:#17c9f0;font-size:28px">S</span>Shakil Ahmmed</div>`;
const A = (top = 104) => `class="a" style="left:669px;top:${top}px;width:956px"`;
const footA = () => `<div class="card" style="padding:26px 28px"><div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:30px"><div>${brand}${blurb}<div style="margin-top:16px">${resume}</div></div>
  <div><div class="mono" style="margin-bottom:12px">Quick Links</div><div style="display:flex;flex-direction:column;gap:9px;font-size:14px;color:rgba(244,244,245,.78)">${QL.map(x => `<span>${x}</span>`).join('')}</div></div>
  <div><div class="mono" style="margin-bottom:12px">Connect with me</div><div style="display:flex;gap:8px;flex-wrap:wrap">${SO.map(([i]) => mini(i)).join('')}</div></div></div>${copy}</div>`;
const footB = () => `<div style="text-align:center;padding:10px 0"><div style="display:flex;justify-content:center">${brand}</div><div style="display:flex;justify-content:center">${blurb}</div>
  <div style="display:flex;justify-content:center;gap:22px;margin:18px 0;font-size:13.5px;color:rgba(244,244,245,.72)">${QL.map(x => `<span>${x}</span>`).join('')}</div><div style="display:flex;justify-content:center;gap:8px">${SO.map(([i]) => mini(i)).join('')}</div>
  <div style="margin-top:20px">${resume}</div>${copy}</div>`;
const footC = () => `<div class="card" style="padding:20px 26px"><div style="display:flex;align-items:center;justify-content:space-between;gap:20px"><div>${brand}</div><div style="display:flex;gap:20px;font-size:13.5px;color:rgba(244,244,245,.72)">${QL.map(x => `<span>${x}</span>`).join('')}</div><div style="display:flex;gap:8px">${SO.map(([i]) => mini(i)).join('')}</div></div>${copy}</div>`;

const V = {
  // 1: split — intro + link rows on the left, form card on the right
  1: () => `<div ${A()}><div style="display:grid;grid-template-columns:1fr 1.1fr;gap:34px;align-items:start;margin-top:0"><div>${TITLE}<div style="display:flex;flex-direction:column;gap:9px;margin-top:32px">${SO.map(([i, l]) => row(i, l)).join('')}</div></div>
    <div class="card" style="padding:26px;margin-top:48px;position:relative;overflow:hidden"><div class="glow"></div>${form(1)}</div></div><div style="margin-top:56px">${footA()}</div></div>`,

  // 2: centered header, link chips, form card
  2: () => `<div ${A()}><div style="text-align:center;display:flex;flex-direction:column;align-items:center"><div class="eb"><i></i>05 — Contact<i></i></div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:54px;margin-top:16px">Say <span class="acc">hello</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:560px">I can help with full-stack web apps, production front ends and AI-assisted delivery.</p>
    <div style="display:flex;gap:10px;margin-top:26px;flex-wrap:wrap;justify-content:center">${SO.map(([i, l]) => chip(i, l)).join('')}</div></div>
    <div class="card" style="padding:28px;margin:34px auto 0;max-width:680px;position:relative;overflow:hidden"><div class="glow"></div>${form(2)}</div>
    <div class="mono" style="text-align:center;margin-top:16px">${EMAIL}</div><div style="margin-top:50px">${footB()}</div></div>`,

  // 3: bento — form card + link tiles
  3: () => `<div ${A()}>${TITLE}<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:34px">
    <div class="card" style="grid-column:span 7;padding:26px;position:relative;overflow:hidden"><div class="glow"></div>${form(2)}</div>
    <div style="grid-column:span 5;display:grid;grid-template-columns:1fr 1fr;gap:14px">${SO.map(([i, l], k) => `<div style="${k === 2 ? 'grid-column:span 2' : ''}">${stile(i, l)}</div>`).join('')}</div></div>
    <div style="margin-top:34px">${footA()}</div></div>`,

  // 4: email-first CTA card, then compact form
  4: () => `<div ${A()}>${TITLE}
    <div class="card" style="margin-top:34px;padding:28px 30px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:20px"><div class="glow"></div><div><div class="mono">Email me</div><div class="g" style="font-size:32px;font-weight:600;letter-spacing:-.02em;margin-top:8px">${EMAIL}</div></div><div class="send" style="padding:13px 24px">Write an email ↗</div></div>
    <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:14px;margin-top:14px;align-items:start"><div class="card" style="padding:24px">${form(2)}</div>
      <div class="card" style="padding:18px;display:flex;flex-direction:column;gap:9px"><div class="mono" style="margin:2px 0 4px">Elsewhere</div>${SO.filter(s => s[0] !== 'email').map(([i, l]) => row(i, l)).join('')}</div></div>
    <div style="margin-top:34px">${footC()}</div></div>`,

  // 5: form first (left), stacked link cards (right)
  5: () => `<div ${A()}>${TITLE}<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;margin-top:34px;align-items:start">
    <div class="card" style="padding:26px;position:relative;overflow:hidden"><div class="glow"></div><div class="gh"><span class="n">01</span><span class="gl g">Send a message</span></div>${form(2)}</div>
    <div style="display:flex;flex-direction:column;gap:14px"><div class="card" style="padding:18px"><div class="gh"><span class="n">02</span><span class="gl g">Reach me directly</span></div><div style="display:flex;flex-direction:column;gap:9px">${SO.map(([i, l]) => row(i, l)).join('')}</div></div></div></div>
    <div style="margin-top:34px">${footA()}</div></div>`,

  // 6: link tile strip first, full-width form
  6: () => `<div ${A()}>${TITLE}
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:34px">${SO.map(([i, l]) => stile(i, l)).join('')}</div>
    <div class="card" style="margin-top:14px;padding:28px 30px;position:relative;overflow:hidden"><div class="glow"></div><div style="display:grid;grid-template-columns:1fr 1.6fr;gap:34px"><div><div class="gh"><span class="n">06</span><span class="gl g">Or send a message</span></div><p class="tx" style="font-size:14px">Tell me about your project, timeline and goals. I read every message.</p></div><div>${form(2)}</div></div></div>
    <div style="margin-top:34px">${footA()}</div></div>`,
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:${HT}px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.gh{display:flex;align-items:center;gap:8px;margin-bottom:16px}.gh .n{font:400 11px 'Space Mono';color:#17c9f0}.gl{font-weight:600;font-size:16px;letter-spacing:-.01em}
.inp{display:flex;align-items:center;height:46px;padding:0 16px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);font-size:14px;color:rgba(244,244,245,.35)}
.send{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:14px;box-shadow:0 4px 20px -4px rgba(23,201,240,.45);white-space:nowrap}
.srow{display:flex;align-items:center;gap:14px;padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06)}
.ib{width:42px;height:42px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;background:rgba(23,201,240,.08);border:1px solid rgba(23,201,240,.22)}.ib.sm{width:36px;height:36px;border-radius:10px}
.tile2{padding:18px;border-radius:16px;background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);height:100%}
.chip2{display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:13.5px;font-weight:500}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const nav = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${nav.map(([l, x]) => `<div class=nl style="left:${x}px">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `contact-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1920,${HT}`, '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `contact-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
