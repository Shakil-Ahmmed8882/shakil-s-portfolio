// Projects lab: 6 layouts, same content, locked foam style.  node proj-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const IMG = 'file:///D:/personal/portfolio/public/project-image/';
const PR = [
  { t: 'Metro Hospitality', l: 'Company project', d: 'Guest check-in and stay portal with a direct-booking site. I built check-in v2 with document verification and e-signature, maintenance requests with camera upload, payment layouts, late-payment rules, coupons, discounts and checkout price details.', c: 'Co-built the add-on store.', tech: ['Next.js', 'React', 'TypeScript'], links: ['Live', 'Demo'] },
  { t: 'OurOwn', l: 'Company project', d: 'Community platform with feeds, reactions, threaded replies, communities, events, jobs, housing, marketplace and reels.', c: 'About 73% of front-end commits.', tech: ['React', 'TypeScript'], links: ['Live', 'Demo'] },
  { t: 'Hotel Operations Platform', l: 'Company project', d: 'Internal hotel operations UI for scheduling, attendance, tasks, supplies, role-based access and vendor bidding. Includes an AI assistant widget UI.', c: 'Largest front-end contributor, about 46%.', tech: ['Next.js', 'React', 'TypeScript'], links: [] },
  { t: 'T-Food', l: 'Client project', d: 'Multi-restaurant ordering platform with admin, customer and shop-owner roles, orders, menus, dashboards, analytics and points.', c: 'Built the front end and back end from scratch with one teammate; about 70–80% of the launched version.', tech: ['Full stack', 'Role-based auth'], links: ['Live', 'Code', 'Server'] },
  { t: 'Content Automation', l: 'Personal project', d: 'Write a post once and publish it to LinkedIn and a Facebook Page through a BullMQ / Redis queue with retries.', c: 'Solo build: about 54 endpoints, AES-256-GCM token encryption and 12 end-to-end tests.', tech: ['BullMQ', 'Redis', 'AES-256-GCM'], links: ['Live', 'Video', 'Code', 'Server'] },
  { t: 'RestOS', l: 'Personal project', d: 'Restaurant management with menus, ordering, role-based admin, order tracking and analytics. Payments use a sandbox.', c: 'Solo build: about 90 routes across 15 modules.', tech: ['React', 'Vite', 'Redux Toolkit', 'React Query', 'Express', 'MongoDB', 'Mongoose', 'Cloudinary'], links: ['Live', 'Code', 'Server'], img: 'rest-os.png' },
  { t: 'ACC', l: 'Client project', d: 'Brand site with catalog, authentication and an admin area.', c: 'Main contributor in a three-person team (261 commits).', tech: ['Next.js', 'MongoDB', 'NextAuth', 'Cloudinary', 'Tailwind'], links: ['Live', 'Code'], img: 'acc.png' },
  { t: 'FixItNow', l: 'Course project', d: 'Technician booking app with admin, customer and technician dashboards, booking status flow, Stripe Checkout with webhook and Zod validation.', c: 'Solo build: about 35 endpoints.', tech: ['Stripe Checkout', 'Zod'], links: ['Code', 'Server', 'API'] },
  { t: 'HelpTech', l: 'Course project', d: 'Tech tips community with rich-text posts, upvotes, comments, following, premium content and JWT authentication.', c: 'Solo course project.', tech: ['Next.js', 'React Query', 'Zod', 'JWT'], links: ['Live', 'Code', 'Server'], img: 'help-tech.png' },
  { t: 'Thakiba', l: 'In development', d: 'A booking product being built with a partner. It has not launched.', c: '', tech: [], links: [], dash: 1 },
];
const e = s => s.replace(/&/g, '&amp;');
const mono = (t, extra = '') => `<span class="mono" style="${extra}">${t}</span>`;
const pill = p => `<span class="pill ${p.dash ? 'dp' : ''}">${p.l}</span>`;
const chips = (p, max = 99) => p.tech.length ? `<div class="chips">${p.tech.slice(0, max).map(x => `<span class="chip">${e(x)}</span>`).join('')}${p.tech.length > max ? `<span class="chip">+${p.tech.length - max}</span>` : ''}</div>` : '';
const links = p => p.links.length ? `<div class="lks">${p.links.map((x, i) => `<span class="lk ${i === 0 ? 'pri' : ''}">${x} ↗</span>`).join('')}</div>` : '';
const shot = (p, h, extra = '') => p.img ? `<div class="shot" style="height:${h}px;${extra}"><img src="${IMG}${p.img}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>`
  : `<div class="shot ph" style="height:${h}px;${extra}"><div class="dots"><i></i><i></i><i></i></div><span class="g">${p.t.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><em>${p.dash ? 'In development' : 'Preview coming soon'}</em></div>`;
const clamp = (n, s) => `<p class="tx" style="font-size:13.5px;display:-webkit-box;-webkit-line-clamp:${n};-webkit-box-orient:vertical;overflow:hidden">${e(s)}</p>`;
const header = () => `<div class="eb"><i></i>04 — Selected Work</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:54px;margin-top:16px">Featured <span class="acc">projects.</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:620px">Company, client, personal and course work, each labelled honestly.</p>`;
const A = (top = 104) => `class="a" style="left:669px;top:${top}px;width:956px"`;
const cap = (n, t, c) => `<div class="gh"><span class="n">${n}</span><span class="gl g">${t}</span><span class="cnt">${c}</span></div>`;

const card = (p, h = 170, cl = 3) => `<div class="card ${p.dash ? 'dash' : ''}" style="padding:14px;display:flex;flex-direction:column;gap:14px">${shot(p, h)}<div style="padding:0 6px 6px;display:flex;flex-direction:column;gap:10px;flex:1"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="g" style="font-weight:600;font-size:19px;letter-spacing:-.01em">${p.t}</span>${pill(p)}</div>${clamp(cl, p.d)}${p.c ? `<div style="font-size:12.5px;color:#17c9f0;line-height:1.45">${e(p.c)}</div>` : ''}${chips(p, 4)}<div style="margin-top:auto">${links(p)}</div></div></div>`;

const V = {
  // 1: uniform two-column grid
  1: () => `<div ${A()}>${header()}<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:34px">${PR.map(p => card(p, 190, 3)).join('')}</div></div>`,

  // 2: one featured wide card + three-column grid
  2: () => `<div ${A()}>${header()}
    <div class="card" style="margin-top:34px;padding:16px;display:grid;grid-template-columns:1.1fr 1fr;gap:22px;position:relative;overflow:hidden"><div class="glow"></div>
      ${shot(PR[0], 300)}
      <div style="padding:10px 8px;display:flex;flex-direction:column;gap:14px">${mono('Featured', 'color:#17c9f0')}<div style="display:flex;justify-content:space-between;align-items:center"><span class="g" style="font-weight:600;font-size:28px;letter-spacing:-.02em">${PR[0].t}</span></div>${pill(PR[0])}<p class="tx" style="font-size:14.5px">${e(PR[0].d)}</p><div style="font-size:13px;color:#17c9f0">${e(PR[0].c)}</div>${chips(PR[0])}<div style="margin-top:auto">${links(PR[0])}</div></div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px">${PR.slice(1).map(p => card(p, 120, 4)).join('')}</div></div>`,

  // 3: horizontal rows
  3: () => `<div ${A()}>${header()}<div style="display:flex;flex-direction:column;gap:14px;margin-top:34px">${PR.map((p, i) => `<div class="card ${p.dash ? 'dash' : ''}" style="padding:14px;display:grid;grid-template-columns:250px 1fr;gap:20px;align-items:stretch">${shot(p, 150)}
      <div style="display:flex;flex-direction:column;gap:9px;padding:4px 6px 4px 0"><div style="display:flex;align-items:center;gap:12px">${mono('0' + (i + 1).toString().slice(-2).padStart(1, '0'), 'color:#17c9f0')}<span class="g" style="font-weight:600;font-size:20px;letter-spacing:-.01em">${p.t}</span>${pill(p)}</div>${clamp(2, p.d)}${p.c ? `<div style="font-size:12.5px;color:#17c9f0">${e(p.c)}</div>` : ''}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;gap:14px">${chips(p, 4)}${links(p)}</div></div></div>`).join('')}</div></div>`,

  // 4: grouped by label
  4: () => {
    const G = ['Company project', 'Client project', 'Personal project', 'Course project', 'In development'];
    return `<div ${A()}>${header()}${G.map((g, gi) => { const L = PR.filter(p => p.l === g); return `<div style="margin-top:${gi ? 26 : 34}px">${cap('0' + (gi + 1), g + (L.length > 1 ? 's' : ''), L.length)}<div style="display:grid;grid-template-columns:repeat(${Math.max(L.length, 2) === 2 ? 2 : 3},1fr);gap:14px">${L.map(p => card(p, L.length > 2 ? 110 : 140, 3)).join('')}</div></div>`; }).join('')}</div>`;
  },

  // 5: master list + detail panel
  5: () => `<div ${A()}>${header()}
    <div style="display:grid;grid-template-columns:300px 1fr;gap:16px;margin-top:34px;align-items:start">
      <div class="card" style="padding:12px;display:flex;flex-direction:column;gap:4px">${PR.map((p, i) => `<div class="mi ${i === 4 ? 'on' : ''}"><span class="mono" style="color:${i === 4 ? '#17c9f0' : 'rgba(244,244,245,.4)'}">${String(i + 1).padStart(2, '0')}</span><div style="flex:1"><div style="font-size:14px;font-weight:600">${p.t}</div><div class="mono" style="font-size:9.5px;margin-top:3px">${p.l}</div></div></div>`).join('')}</div>
      <div class="card" style="padding:16px;position:relative;overflow:hidden"><div class="glow"></div>${shot(PR[4], 330)}
        <div style="padding:20px 8px 8px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="g" style="font-weight:600;font-size:30px;letter-spacing:-.02em">${PR[4].t}</span>${pill(PR[4])}</div><p class="tx" style="font-size:15px">${e(PR[4].d)}</p><div style="font-size:13.5px;color:#17c9f0">${e(PR[4].c)}</div>${chips(PR[4])}<div>${links(PR[4])}</div></div></div>
    </div></div>`,

  // 6: bento with alternating widths
  6: () => `<div ${A()}>${header()}<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:34px">${PR.map((p, i) => {
    const span = [7, 5, 5, 7, 7, 5, 5, 7, 6, 6][i];
    return `<div class="card ${p.dash ? 'dash' : ''}" style="grid-column:span ${span};padding:14px;display:flex;flex-direction:column;gap:14px;${i === 0 ? 'position:relative;overflow:hidden' : ''}">${i === 0 ? '<div class="glow"></div>' : ''}${shot(p, span >= 7 ? 190 : 150)}<div style="padding:0 6px 6px;display:flex;flex-direction:column;gap:10px;flex:1"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="g" style="font-weight:600;font-size:${span >= 7 ? 21 : 19}px;letter-spacing:-.01em">${p.t}</span>${pill(p)}</div>${clamp(span >= 7 ? 3 : 2, p.d)}${p.c ? `<div style="font-size:12.5px;color:#17c9f0;line-height:1.45">${e(p.c)}</div>` : ''}${chips(p, span >= 7 ? 5 : 3)}<div style="margin-top:auto">${links(p)}</div></div></div>`;
  }).join('')}</div></div>`,
};
const HT = { 1: 2780, 2: 2180, 3: 2300, 4: 2520, 5: 1180, 6: 2380 };
const CSS = h => `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:${h}px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}.dash{border-style:dashed}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.gh{display:flex;align-items:center;gap:8px;margin-bottom:14px}.gh .n{font:400 11px 'Space Mono';color:#17c9f0}.gl{font-weight:600;font-size:17px;letter-spacing:-.01em}.cnt{margin-left:auto;font:400 11px 'Space Mono';color:rgba(244,244,245,.45)}
.pill{display:inline-block;white-space:nowrap;font:400 9.5px 'Space Mono';letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:999px;color:#17c9f0;background:rgba(23,201,240,.12);border:1px solid rgba(23,201,240,.3)}.pill.dp{color:#ffc857;background:rgba(255,200,87,.1);border-color:rgba(255,200,87,.3)}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{font-size:11px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);color:rgba(244,244,245,.75);white-space:nowrap}
.lks{display:flex;flex-wrap:wrap;gap:8px}.lk{font-size:12px;font-weight:600;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:rgba(244,244,245,.85);white-space:nowrap}.lk.pri{background:#17c9f0;border-color:#17c9f0;color:#04181c}
.shot{border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#111}
.shot.ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;position:relative;background:linear-gradient(135deg,rgba(23,201,240,.10),rgba(255,255,255,.02));background-color:#111}
.shot.ph .dots{position:absolute;left:12px;top:10px;display:flex;gap:5px}.shot.ph .dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.2)}
.shot.ph span{font-size:44px;font-weight:600;color:rgba(23,201,240,.8);letter-spacing:-.02em}.shot.ph em{font:400 10px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;font-style:normal;color:rgba(244,244,245,.4)}
.mi{display:flex;gap:12px;align-items:center;padding:11px 12px;border-radius:12px;border:1px solid transparent}.mi.on{background:rgba(23,201,240,.08);border-color:rgba(23,201,240,.28)}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const nav = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = (body, h) => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS(h)}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${nav.map(([l, x]) => `<div class=nl style="left:${x}px;${l === 'Projects' ? 'color:#fff;font-weight:600' : ''}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `proj-${k}.html`); fs.writeFileSync(f, page(V[k](), HT[k]));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1920,${HT[k]}`, '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `proj-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
