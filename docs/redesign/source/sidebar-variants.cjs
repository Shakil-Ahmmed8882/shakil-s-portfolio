// Sidebar lab: 6 layouts, same content, avatar centred on top (shown after the hero).  node sidebar-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PHOTO = 'file:///D:/personal/portfolio/public/me/me.jpeg';
const sv = (d, sz = 18, sw = 1.6) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC = {
  Profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  About: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  Skills: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  Experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  Projects: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>',
  Contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  'More about me': '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  dl: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/>',
};
const NAV = ['Profile', 'About', 'Skills', 'Experience', 'Projects', 'Contact', 'More about me'];
const soc = n => {
  if (n === 'linkedin') return `<img src="file:///D:/personal/portfolio/public/social-icons/linkedIn.png" style="width:16px;height:16px;object-fit:contain">`;
  if (n === 'email') return sv(IC.Contact, 16);
  if (n === 'chat') return fs.readFileSync(path.join(H, 'icons', 'whatsapp.svg'), 'utf8').replace('<svg ', '<svg width="16" height="16" ');
  return fs.readFileSync(path.join(H, 'icons', n + '.svg'), 'utf8').replace('<svg ', '<svg width="16" height="16" ');
};
const SOC = ['chat', 'linkedin', 'email', 'facebook', 'github'];
const av = (sz, ring = 1, extra = '') => `<div style="width:${sz}px;height:${sz}px;border-radius:50%;padding:${ring ? 3 : 0}px;background:${ring ? 'conic-gradient(from 200deg,#17c9f0,rgba(23,201,240,.15),#17c9f0)' : 'none'};flex:none;${extra}"><img src="${PHOTO}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:top;display:block;border:3px solid #0d0e11"></div>`;
const eyebrow = `<div class="mono" style="display:flex;align-items:center;gap:8px;justify-content:center"><i style="width:6px;height:6px;border-radius:50%;background:#17c9f0;box-shadow:0 0 8px #17c9f0"></i>Digital Portfolio / 2026</div>`;
const name = (sz = 24) => `<div class="g" style="font-weight:600;font-size:${sz}px;letter-spacing:-.02em;text-align:center">Shakil Ahmmed</div><div style="font-size:13.5px;color:rgba(244,244,245,.68);text-align:center;margin-top:3px">AI-Powered Full-Stack Developer</div>`;
const loc = `<div style="display:flex;align-items:center;gap:6px;justify-content:center;font-size:11.5px;color:rgba(244,244,245,.6);margin-top:9px"><span style="color:#17c9f0;display:flex">${sv(IC.pin, 12)}</span>Chittagong, Bangladesh · Remote</div>`;
const stats = `<div style="display:grid;grid-template-columns:1fr 1fr;border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden"><div style="padding:11px 0;text-align:center;border-right:1px solid rgba(255,255,255,.1)"><div class="g" style="font-weight:600;font-size:19px">3+</div><div class="cap">Years hands-on</div></div><div style="padding:11px 0;text-align:center"><div class="g" style="font-weight:600;font-size:19px">188</div><div class="cap">Problems solved</div></div></div>`;
const navList = (active = 'Profile', pad = 10) => NAV.map((l, i) => `<div class="ni ${l === active ? 'on' : ''}" style="padding:${pad}px 12px"><span style="display:flex;color:${l === active ? '#17c9f0' : 'rgba(244,244,245,.6)'}">${sv(IC[l], 18)}</span><span style="flex:1">${l}</span><span class="mono" style="font-size:9.5px">0${i + 1}</span></div>`).join('');
const role = `<div class="rc"><div class="mono">Current role</div><div class="g" style="font-weight:600;font-size:15px;margin-top:7px">Front-End Developer</div><div style="font-size:12px;color:#17c9f0;margin-top:2px">SpaceCats Tech</div><div style="height:1px;background:rgba(255,255,255,.08);margin:12px 0"></div><div class="mono">My approach</div><div style="display:grid;grid-template-columns:repeat(4,1fr);margin-top:8px">${['Plan', 'Build', 'Test', 'Ship'].map((s, i) => `<div><div class="mono" style="color:#17c9f0;font-size:9.5px">0${i + 1}</div><div style="font-size:11.5px;font-weight:600;margin-top:2px">${s}</div></div>`).join('')}</div></div>`;
const WA = ['Production front ends', 'APIs and databases', 'Testing and delivery'];
const across = `<div class="mono" style="margin:0 0 9px 4px">Working across</div>${WA.map(w => `<div style="display:flex;align-items:center;gap:9px;font-size:12px;padding:3px 4px"><i style="width:5px;height:5px;border-radius:50%;background:#17c9f0"></i>${w}</div>`).join('')}`;
const btns = `<div class="pri"><span style="display:flex">${sv(IC.dl, 16)}</span>Download Resume</div><div class="sec"><span style="display:flex">${sv(IC.Contact, 16)}</span>Get in touch <span style="opacity:.6">↗</span></div>`;
const socials = `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${SOC.map(s => `<div class="sb">${soc(s)}</div>`).join('')}</div>`;

const socBar = `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${SOC.map(s => `<div class="sb">${soc(s)}</div>`).join('')}</div>`;
const socRound = (sz = 38) => `<div style="display:flex;justify-content:center;gap:10px">${SOC.map(s => `<div class="sb" style="width:${sz}px;height:${sz}px;border-radius:50%">${soc(s)}</div>`).join('')}</div>`;
const socSeg = `<div style="display:grid;grid-template-columns:repeat(5,1fr);border:1px solid rgba(255,255,255,.1);border-radius:14px;overflow:hidden;background:rgba(255,255,255,.025)">${SOC.map((s, i) => `<div style="height:40px;display:flex;align-items:center;justify-content:center;${i ? 'border-left:1px solid rgba(255,255,255,.08)' : ''}">${soc(s)}</div>`).join('')}</div>`;
const bottom = `<div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${btns}</div>`;
const banner = (kind = 'dots') => kind === 'dots'
  ? `<div style="height:74px;background:linear-gradient(180deg,rgba(23,201,240,.14),transparent),url(tile.svg);border-bottom:1px solid rgba(255,255,255,.07)"></div>`
  : `<div style="height:74px;background:radial-gradient(120% 140% at 50% 0%,rgba(23,201,240,.22),transparent 70%);border-bottom:1px solid rgba(255,255,255,.07)"></div>`;
const head = (kind = 'dots', avs = 104) => `${banner(kind)}<div style="display:flex;flex-direction:column;align-items:center;margin-top:-${avs / 2}px;padding:0 22px">${av(avs)}<div style="margin-top:12px">${name()}</div>${loc}</div>`;
const toc = (active = 'About') => `<div style="border-top:1px solid rgba(255,255,255,.08)">${NAV.map((l, i) => `<div style="display:flex;align-items:center;gap:12px;height:41px;border-bottom:1px solid rgba(255,255,255,.07);font-size:14px;${l === active ? 'color:#fff;font-weight:600' : 'color:rgba(244,244,245,.7)'}"><span style="display:flex;color:${l === active ? '#17c9f0' : 'inherit'}">${sv(IC[l], 17)}</span><span style="flex:1">${l}</span>${l === active ? '<span style="color:#17c9f0">→</span>' : `<span class="mono" style="font-size:9.5px">0${i + 1}</span>`}</div>`).join('')}</div>`;
const chips = `<div class="mono" style="margin:0 0 9px 2px">Working across</div><div style="display:flex;flex-wrap:wrap;gap:6px">${WA.map(w => `<span class="chp">${w}</span>`).join('')}</div>`;
const wrap = inner => `<div style="display:flex;flex-direction:column;height:100%">${inner}</div>`;
const pad = inner => `<div style="padding:0 22px 22px;display:flex;flex-direction:column;flex:1">${inner}</div>`;

const V = {
  // 1: dotted banner, square social buttons where the stats were, contents nav
  1: () => wrap(`${head('dots')}${pad(`<div style="margin-top:18px">${socBar}</div><div style="margin-top:16px">${toc()}</div><div style="margin-top:18px">${across}</div>${bottom}`)}`),
  // 2: glow banner, round social buttons, contents nav
  2: () => wrap(`${head('glow')}${pad(`<div style="margin-top:18px">${socRound(40)}</div><div style="margin-top:18px">${toc()}</div><div style="margin-top:18px">${across}</div>${bottom}`)}`),
  // 3: dotted banner, one segmented social bar, working across as chips
  3: () => wrap(`${head('dots')}${pad(`<div style="margin-top:18px">${socSeg}</div><div style="margin-top:16px">${toc()}</div><div style="margin-top:18px">${chips}</div>${bottom}`)}`),
  // 4: glow banner, pill nav rows (active pill), segmented social bar
  4: () => wrap(`${head('glow', 100)}${pad(`<div style="margin-top:18px">${socSeg}</div><div style="margin-top:14px">${navList('About', 11)}</div><div style="margin-top:18px">${across}</div>${bottom}`)}`),
  // 5: dotted banner, icon-tile nav rows, round social buttons
  5: () => wrap(`${head('dots')}${pad(`<div style="margin-top:18px">${socRound(38)}</div>
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:5px">${NAV.map((l, i) => `<div style="display:flex;align-items:center;gap:12px;padding:5px 8px;border-radius:12px;${l === 'About' ? 'background:rgba(23,201,240,.08);border:1px solid rgba(23,201,240,.3)' : 'border:1px solid transparent'}"><span style="width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:${l === 'About' ? 'rgba(23,201,240,.15)' : 'rgba(255,255,255,.05)'};color:${l === 'About' ? '#17c9f0' : 'rgba(244,244,245,.7)'}">${sv(IC[l], 17)}</span><span style="flex:1;font-size:14px;font-weight:${l === 'About' ? 600 : 400};color:${l === 'About' ? '#fff' : 'rgba(244,244,245,.72)'}">${l}</span><span class="mono" style="font-size:9.5px">0${i + 1}</span></div>`).join('')}</div>
    <div style="margin-top:18px">${across}</div>${bottom}`)}`),
  // 6: glow banner, rail nav with active bar, square social buttons
  6: () => wrap(`${head('glow')}${pad(`<div style="margin-top:18px">${socBar}</div>
    <div style="margin-top:16px;position:relative;padding-left:14px"><div style="position:absolute;left:0;top:4px;bottom:4px;width:2px;background:rgba(255,255,255,.08);border-radius:2px"></div><div style="position:absolute;left:0;top:${4 + 1 * 42}px;height:34px;width:2px;background:#17c9f0;border-radius:2px;box-shadow:0 0 10px #17c9f0"></div>
      ${NAV.map((l, i) => `<div style="height:42px;display:flex;align-items:center;gap:12px;font-size:14px;color:${l === 'About' ? '#fff' : 'rgba(244,244,245,.65)'};font-weight:${l === 'About' ? 600 : 400}"><span class="mono" style="color:${l === 'About' ? '#17c9f0' : 'rgba(244,244,245,.35)'};width:18px">0${i + 1}</span>${l}</div>`).join('')}</div>
    <div style="margin-top:18px">${chips}</div>${bottom}`)}`),
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:1080px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}
.mono{font:400 10px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.cap{font-size:10.5px;color:rgba(244,244,245,.6);margin-top:3px}
.side{position:absolute;left:261px;top:0;width:340px;height:1080px;background:#0d0e11;border-left:1px solid rgba(255,255,255,.05);border-right:1px solid rgba(255,255,255,.05);overflow:hidden}
.ni{display:flex;align-items:center;gap:13px;font-size:14px;color:rgba(244,244,245,.68);border-radius:12px}.ni.on{background:rgba(255,255,255,.06);color:#fff;font-weight:600}
.rc{padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.09);background:linear-gradient(135deg,rgba(23,201,240,.07),rgba(255,255,255,.015))}
.pc{border-radius:18px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.025)}
.pri{display:flex;align-items:center;justify-content:center;gap:9px;height:44px;border-radius:14px;background:#17c9f0;color:#04181c;font-weight:600;font-size:14px;box-shadow:0 6px 22px -6px rgba(23,201,240,.55)}
.sec{display:flex;align-items:center;justify-content:center;gap:9px;height:42px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);font-weight:600;font-size:13.5px}
.sb{height:36px;border-radius:11px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);display:flex;align-items:center;justify-content:center;color:#fff}
.nt{height:62px;border-radius:14px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}.nt.on{border-color:rgba(23,201,240,.4);background:rgba(23,201,240,.08)}
.chp{font-size:11px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04)}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const nav = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="out/about-a.png" style="left:0;top:0;width:1920px;height:1080px">
<div class=side>${body}</div>`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `side2-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1920,1080', '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `side2-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
