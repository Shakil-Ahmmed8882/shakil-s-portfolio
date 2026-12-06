// Experience lab: 6 layouts, same content, locked foam style.  node exp-quick.cjs [1..6]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const H = __dirname, OUT = path.join(H, 'out'), CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const P = 'file:///D:/personal/portfolio/public/inspiration/';
const HT = 1500;
const J = [
  { co: 'SpaceCats Tech', role: 'Front-End Developer', d: 'Mar 2025 — Present', loc: 'Oro Valley, Arizona, US (Remote)', logo: 'gk.png', now: 1, b: [
    'Build production Next.js / React / TypeScript apps on REST APIs for a US hospitality client.',
    'Largest front-end contributor (about 46%) on a multi-role hotel operations platform covering scheduling, attendance, supplies and vendor bidding.',
    'Work with designers, tech lead, PM and QA in a remote Scrum team; guide new front-end teammates and interns.',
    'Use spec-driven development with Claude Code daily.'] },
  { co: 'Radyan-it Inc', role: 'Full-Stack Developer', d: 'Aug 2024 — Jan 2025', loc: 'Irving, Texas, US (Remote)', letter: 'R', b: [
    'Built a Next.js job-seeker front end and Express.js / MongoDB REST APIs for résumé upload, NID verification and job matching.',
    'Worked on Google and email authentication and database schema design.'] },
  { co: 'CloudGen', role: 'Front-End Developer', d: 'Feb 2024 — Jul 2024', loc: 'Dhaka', letter: 'C', b: [
    'Built responsive Next.js / Tailwind / TypeScript interfaces from Figma designs and integrated REST APIs.'] },
];
const PS = [['Codeforces', 114, 'Problems solved', 'codeforces.png'], ['CodeChef', 39, '2★ · Problems solved', 'codechef.jpeg'], ['LeetCode', 35, 'Problems solved', 'leetcode.png']];
const CE = [
  ['Complete Web Development', 'Programming Hero', '2023', 'JavaScript, HTML, CSS, React and a Scrum team project in a year-long course.', 'webdev-l1.jpg'],
  ['Next Level Web Development (Full-Stack)', 'Programming Hero', '2024', 'TypeScript, Node, Express, React, Redux, Next.js, SQL, PostgreSQL, Prisma, MongoDB and Mongoose.', 'next-level.jpg'],
  ['Data Structures & Algorithms, Certificate of Recognition', 'Phitron', '2026', 'Recognition for an outstanding result in the course.', 'phitron.png'],
];
const e = s => s.replace(/&/g, '&amp;');
const badge = (j, sz = 44) => j.logo ? `<img src="${P}${j.logo}" style="width:${sz}px;height:${sz}px;border-radius:12px;object-fit:cover;flex:none">`
  : `<div style="width:${sz}px;height:${sz}px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;background:rgba(23,201,240,.12);border:1px solid rgba(23,201,240,.35);color:#17c9f0;font:600 ${sz * .45}px 'Space Grotesk'">${j.letter}</div>`;
const pill = t => `<span class="pill">${t}</span>`;
const bl = (j, fs_ = 14.5) => `<ul class="bl" style="font-size:${fs_}px">${j.b.map(x => `<li>${e(x)}</li>`).join('')}</ul>`;
const plat = (p, sz = 26) => `<img src="${P}${p[3]}" style="width:${sz}px;height:${sz}px;border-radius:8px;object-fit:cover;flex:none">`;
const header = () => `<div class="eb"><i></i>03 — Professional Journey</div><div class="g" style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:54px;margin-top:16px">Experience <span class="acc">&amp; milestones.</span></div><p class="tx" style="margin-top:12px;font-size:17px;max-width:620px">Front-end work on production teams, full-stack work in client and personal projects.</p>`;
const cap = (n, t, extra = '') => `<div class="gh"><span class="n">${n}</span><span class="gl g">${t}</span>${extra}</div>`;
const jobHead = (j, sz = 44) => `<div style="display:flex;gap:14px;align-items:center">${badge(j, sz)}<div><div class="g" style="font-weight:600;font-size:19px;letter-spacing:-.01em">${j.role}</div><div style="font-size:14px;color:rgba(244,244,245,.7);margin-top:2px"><span style="color:#17c9f0">${j.co}</span></div></div></div>`;
const meta = (j, al = 'left') => `<div class="mono" style="line-height:1.7;text-align:${al}">${j.d}${j.now ? ' ' + pill('current') : ''}<br>${j.loc}</div>`;
const statTiles = () => PS.map(p => `<div class="tile" style="flex-direction:row;align-items:center;gap:12px;padding:11px 14px">${plat(p)}<div><div class="g" style="font-size:24px;font-weight:600;line-height:1">${p[1]}</div><div style="font-size:12px;font-weight:600;margin-top:3px">${p[0]}</div><div style="font-size:10.5px;color:rgba(244,244,245,.5)">${p[2]}</div></div></div>`).join('');
const certRow = c => `<div class="row2"><img src="${P}${c[4]}" style="width:54px;height:40px;border-radius:8px;object-fit:cover;flex:none"><div style="flex:1"><div style="font-size:13.5px;font-weight:600;line-height:1.3">${e(c[0])}</div><div style="font-size:11.5px;color:rgba(244,244,245,.55);margin-top:2px">${c[1]} · ${c[2]}</div></div></div>`;
const A = (top = 104) => `class="a" style="left:669px;top:${top}px;width:956px"`;
const RC = ['#17c9f0', '#7c9cff', '#5fd08a'];

const V = {
  // 1: vertical timeline rail, then problem solving + certificates side by side
  1: () => `<div ${A()}>${header()}
    <div style="position:relative;margin-top:34px;padding-left:34px">
      <div style="position:absolute;left:7px;top:10px;bottom:10px;width:1px;background:linear-gradient(#17c9f0,rgba(255,255,255,.12))"></div>
      ${J.map(j => `<div style="position:relative;margin-bottom:16px"><i style="position:absolute;left:-34px;top:26px;width:15px;height:15px;border-radius:50%;background:${j.now ? '#17c9f0' : '#0A0A0A'};border:2px solid ${j.now ? '#17c9f0' : 'rgba(255,255,255,.35)'};box-shadow:${j.now ? '0 0 0 5px rgba(23,201,240,.15)' : 'none'}"></i>
        <div class="card" style="padding:20px 24px"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px">${jobHead(j)}${meta(j, 'right')}</div>${bl(j)}</div></div>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:5fr 7fr;gap:16px;margin-top:6px">
      <div class="card" style="padding:20px 22px">${cap('04', 'Problem solving', '<span class="cnt">188 solved</span>')}<div style="display:flex;flex-direction:column;gap:8px">${statTiles()}</div></div>
      <div class="card" style="padding:20px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:flex;flex-direction:column;gap:8px">${CE.map(certRow).join('')}</div></div>
    </div></div>`,

  // 2: jobs on the left, side column with stats + certificates
  2: () => `<div ${A()}>${header()}
    <div style="display:grid;grid-template-columns:1.55fr 1fr;gap:16px;margin-top:34px;align-items:start">
      <div style="display:flex;flex-direction:column;gap:14px">${J.map(j => `<div class="card" style="padding:20px 22px;${j.now ? 'position:relative;overflow:hidden' : ''}">${j.now ? '<div class="glow"></div>' : ''}${jobHead(j)}<div style="margin-top:12px">${meta(j)}</div>${bl(j, 14)}</div>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="card" style="padding:20px 22px"><div class="mono">Problem solving</div><div style="display:flex;align-items:baseline;gap:10px;margin:8px 0 14px"><span class="g" style="font-size:54px;font-weight:600;letter-spacing:-.03em;line-height:1">188</span><span class="tx">solved</span></div><div style="display:flex;flex-direction:column;gap:8px">${statTiles()}</div></div>
        <div class="card" style="padding:20px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:flex;flex-direction:column;gap:8px">${CE.map(certRow).join('')}</div></div>
      </div></div></div>`,

  // 3: bento board
  3: () => `<div ${A()}>${header()}
    <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:30px">
      <div class="card" style="grid-column:span 7;padding:22px 24px;position:relative;overflow:hidden"><div class="glow"></div><div style="display:flex;justify-content:space-between;align-items:flex-start">${jobHead(J[0], 48)}${pill('current')}</div><div class="mono" style="margin-top:14px">${J[0].d} · ${J[0].loc}</div>${bl(J[0], 14.5)}</div>
      <div style="grid-column:span 5;display:flex;flex-direction:column;gap:14px">
        ${[1, 2].map(i => `<div class="card" style="padding:18px 20px;flex:1">${jobHead(J[i], 38)}<div class="mono" style="margin-top:10px">${J[i].d} · ${J[i].loc}</div>${bl(J[i], 13)}</div>`).join('')}</div>
      <div class="card" style="grid-column:span 5;padding:20px 22px">${cap('04', 'Problem solving')}<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:12px"><span class="g" style="font-size:48px;font-weight:600;letter-spacing:-.03em;line-height:1">188</span><span class="tx">solved</span></div>
        ${PS.map(p => `<div style="display:flex;align-items:center;gap:10px;margin-top:9px">${plat(p, 24)}<span style="font-size:12.5px;font-weight:600;width:84px">${p[0]}</span><div style="flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.07)"><div style="width:${p[1] / 114 * 100}%;height:100%;border-radius:9px;background:#17c9f0"></div></div><span class="g" style="font-weight:600;font-size:15px;width:30px;text-align:right">${p[1]}</span></div>`).join('')}
        <div class="mono" style="margin-top:12px">CodeChef 2★</div></div>
      <div class="card" style="grid-column:span 7;padding:20px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:flex;flex-direction:column;gap:8px">${CE.map(certRow).join('')}</div></div>
    </div></div>`,

  // 4: three journey columns, certificates as thumbnail cards
  4: () => `<div ${A()}>${header()}
    <div style="display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:14px;margin-top:32px;align-items:stretch">
      ${J.map(j => `<div class="card" style="padding:20px;display:flex;flex-direction:column;${j.now ? 'position:relative;overflow:hidden' : ''}">${j.now ? '<div class="glow"></div>' : ''}<div class="mono" style="color:#17c9f0">${j.d}</div>${j.now ? '<div style="margin-top:8px">' + pill('current') + '</div>' : ''}<div style="margin:16px 0 4px">${jobHead(j, 40)}</div><div class="mono" style="margin-top:8px">${j.loc}</div>${bl(j, 13.5)}</div>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:4fr 8fr;gap:14px;margin-top:14px">
      <div class="card" style="padding:20px 22px">${cap('04', 'Problem solving', '<span class="cnt">188 solved</span>')}<div style="display:flex;flex-direction:column;gap:8px">${statTiles()}</div></div>
      <div class="card" style="padding:20px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${CE.map(c => `<div class="tile" style="padding:0;overflow:hidden"><img src="${P}${c[4]}" style="width:100%;height:92px;object-fit:cover"><div style="padding:11px 12px"><div style="font-size:12.5px;font-weight:600;line-height:1.3">${e(c[0])}</div><div class="mono" style="margin-top:7px">${c[1]} · ${c[2]}</div><div style="font-size:11px;line-height:1.45;color:rgba(244,244,245,.55);margin-top:7px">${e(c[3])}</div></div></div>`).join('')}</div></div>
    </div></div>`,

  // 5: ledger rows, stat strip, certificate list
  5: () => `<div ${A()}>${header()}
    <div class="card" style="margin-top:34px;padding:6px 26px">${J.map((j, i) => `<div style="display:grid;grid-template-columns:190px 1fr;gap:26px;padding:22px 0;${i ? 'border-top:1px solid rgba(255,255,255,.08)' : ''}">
      <div>${meta(j)}</div><div>${jobHead(j, 40)}${bl(j, 14)}</div></div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px">
      <div class="card" style="padding:16px 20px;display:flex;flex-direction:column;justify-content:center"><div class="mono">Problem solving</div><div style="display:flex;align-items:baseline;gap:8px;margin-top:6px"><span class="g" style="font-size:44px;font-weight:600;line-height:1;letter-spacing:-.03em">188</span><span class="tx">solved</span></div></div>
      ${PS.map(p => `<div class="card" style="padding:16px 18px">${plat(p, 28)}<div class="g" style="font-size:28px;font-weight:600;line-height:1;margin-top:12px">${p[1]}</div><div style="font-size:12.5px;font-weight:600;margin-top:5px">${p[0]}</div><div style="font-size:10.5px;color:rgba(244,244,245,.5);margin-top:2px">${p[2]}</div></div>`).join('')}
    </div>
    <div class="card" style="margin-top:14px;padding:18px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${CE.map(certRow).join('')}</div></div></div>`,

  // 6: featured current role, earlier roles, ring chart, certificates
  6: () => `<div ${A()}>${header()}
    <div class="card" style="margin-top:34px;padding:24px 26px;position:relative;overflow:hidden"><div class="glow"></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px">${jobHead(J[0], 52)}<div style="text-align:right">${pill('current')}<div class="mono" style="margin-top:10px;line-height:1.7">${J[0].d}<br>${J[0].loc}</div></div></div>
      <ul class="bl" style="font-size:14.5px;display:grid;grid-template-columns:1fr 1fr;column-gap:30px">${J[0].b.map(x => `<li>${e(x)}</li>`).join('')}</ul></div>
    <div class="mono" style="margin:22px 0 10px">Earlier</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">${[1, 2].map(i => `<div class="card" style="padding:18px 22px">${jobHead(J[i], 40)}<div class="mono" style="margin-top:10px">${J[i].d} · ${J[i].loc}</div>${bl(J[i], 13.5)}</div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:5fr 7fr;gap:14px;margin-top:14px">
      <div class="card" style="padding:20px 22px;display:flex;gap:20px;align-items:center">
        <div style="position:relative;width:128px;height:128px;flex:none"><svg viewBox="0 0 36 36" width="128" height="128" style="transform:rotate(-90deg)"><circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="3"/>${(() => { let o = 0; return PS.map((p, i) => { const f = p[1] / 188 * 97.4, s = `<circle cx="18" cy="18" r="15.5" fill="none" stroke="${RC[i]}" stroke-width="3" stroke-dasharray="${f - 1} 97.4" stroke-dashoffset="${-o}"/>`; o += f; return s; }).join(''); })()}</svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><span class="g" style="font-size:34px;font-weight:600;line-height:1">188</span><span class="mono" style="font-size:9.5px">solved</span></div></div>
        <div style="display:flex;flex-direction:column;gap:11px">${PS.map((p, i) => `<div style="display:flex;align-items:center;gap:9px"><i style="width:9px;height:9px;border-radius:50%;background:${RC[i]}"></i><div><span class="g" style="font-weight:600;font-size:15px">${p[1]}</span> <span style="font-size:12.5px;font-weight:600">${p[0]}</span><div style="font-size:10.5px;color:rgba(244,244,245,.5)">${p[2]}</div></div></div>`).join('')}</div></div>
      <div class="card" style="padding:20px 22px">${cap('05', 'Certificates', '<span class="cnt">3</span>')}<div style="display:flex;flex-direction:column;gap:8px">${CE.map(certRow).join('')}</div></div>
    </div></div>`,
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:${HT}px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}.acc{color:#17c9f0}
.mono{font:400 11px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.5)}
.eb{display:flex;align-items:center;gap:12px;font:400 12px 'Space Mono';letter-spacing:.22em;text-transform:uppercase;color:rgba(244,244,245,.6)}.eb i{width:34px;height:1px;background:rgba(244,244,245,.5)}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:20px}
.tx{font-size:15.5px;line-height:1.6;color:rgba(244,244,245,.68)}
.gh{display:flex;align-items:center;gap:8px;margin-bottom:14px}.gh .n{font:400 11px 'Space Mono';color:#17c9f0}.gl{font-weight:600;font-size:16px;letter-spacing:-.01em}.cnt{margin-left:auto;font:400 11px 'Space Mono';color:rgba(244,244,245,.45)}
.tile{display:flex;flex-direction:column;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06)}
.row2{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06)}
.pill{display:inline-block;font:400 10px 'Space Mono';letter-spacing:.12em;text-transform:uppercase;padding:3px 9px;border-radius:999px;color:#17c9f0;background:rgba(23,201,240,.12);border:1px solid rgba(23,201,240,.3)}
.bl{list-style:none;margin-top:14px;display:flex;flex-direction:column;gap:9px;color:rgba(244,244,245,.74);line-height:1.55}.bl li{position:relative;padding-left:16px}.bl li:before{content:'';position:absolute;left:0;top:.62em;width:6px;height:6px;border-radius:50%;background:#17c9f0;opacity:.8}
.glow{position:absolute;right:-60px;top:-60px;width:240px;height:240px;background:radial-gradient(circle,rgba(23,201,240,.16),transparent 70%);pointer-events:none}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}`;
const links = [['Home', 931], ['About', 1001], ['Skills', 1071], ['Experience', 1135], ['Projects', 1243], ['More about me', 1329]];
const page = body => `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet><style>${CSS}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${links.map(([l, x]) => `<div class=nl style="left:${x}px;${l === 'Experience' ? 'color:#fff;font-weight:600' : ''}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>${body}`;
const pick = process.argv.slice(2).filter(a => V[a]);
for (const k of pick.length ? pick : Object.keys(V)) {
  const f = path.join(H, `exp-${k}.html`); fs.writeFileSync(f, page(V[k]()));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1920,${HT}`, '--virtual-time-budget=6000', `--screenshot=${path.join(OUT, `exp-${k}.png`)}`, 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore', timeout: 60000 });
  console.log('done', k);
}
