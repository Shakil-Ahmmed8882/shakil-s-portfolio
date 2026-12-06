// Fast hero lab: static HTML + headless Chrome (no dev server, no Remotion). node quick.cjs [v1 v2 ...]
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const H=__dirname,OUT=path.join(H,'out');fs.mkdirSync(OUT,{recursive:true});
const CH='C:/Program Files/Google/Chrome/Application/chrome.exe';
const DESC="I have 3+ years building web apps across front end and back end. At SpaceCats Tech, I build production Next.js front ends for a US hospitality client. I also build full-stack client and personal products, from APIs to payments. I plan with specs, use Claude Code and Codex, and test what ships.";
const V={
 v1:{align:'top',top:56,h1:60,leadW:520,photoW:700,fade:30},
 v2:{align:'center',heroH:800,h1:62,leadW:520,photoW:720,fade:32,bottomFade:1},
 v3:{align:'center',h1:68,leadW:480,photoW:760,fade:38,glow:1},
 v4:{align:'center',h1:60,leadW:500,photoW:700,fade:24,onPhoto:1}};
const stat=(b,s)=>`<div class="st"><b>${b}</b><span>${s}</span></div>`;
const how=`<span class="how">Plan · Build · Test · Ship</span>`;
const role=`<span class="chip"><i class="dot"></i>Front-End Developer at SpaceCats Tech</span>`;
const links=[['Home',931],['About',1001],['Skills',1071],['Experience',1135],['Projects',1243],['More about me',1329]];
const page=v=>{const hh=v.heroH||1016;
 const mask=`linear-gradient(to right,transparent 0,#000 ${v.fade}%),linear-gradient(to bottom,transparent 0,#000 14%${v.bottomFade?',#000 86%,transparent 100%':''})`;
 return `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&family=Space+Mono&display=swap" rel=stylesheet>
<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1920px;height:1080px;overflow:hidden}
body{background:#0A0A0A url(tile.svg) 0 0 repeat;font-family:Inter,sans-serif;color:#f4f4f5;position:relative}
.a{position:absolute}.g{font-family:'Space Grotesk'}
.chip{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(20,20,22,.88);font-size:14px;white-space:nowrap}
.dot{width:7px;height:7px;border-radius:50%;background:#17c9f0;display:inline-block}
.card{background:rgba(20,20,22,.9);border:1px solid rgba(255,255,255,.1);border-radius:18px}
.st b{display:block;font:600 38px 'Space Grotesk';letter-spacing:-.03em;color:#17c9f0;line-height:1}.st span{display:block;margin-top:6px;font-size:13px;color:rgba(244,244,245,.62)}
.how{font:400 12px 'Space Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.62);border-left:2px solid #17c9f0;padding-left:12px;display:inline-block}
.btn{border-radius:999px;padding:14px 26px;font-weight:600;font-size:15px}
.nl{position:absolute;top:0;height:64px;display:flex;align-items:center;font-size:15px;color:rgba(244,244,245,.7)}</style>
<img class=a src="sidebar.png" style="left:261px;top:0;width:340px;height:1080px">
<div class="a g" style="left:675px;top:0;height:64px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px"><span style="color:#17c9f0;font-size:26px">S</span>Shakil Ahmmed</div>
${links.map(([l,x],i)=>`<div class=nl style="left:${x}px;${i?'':'color:#fff;font-weight:600'}">${l}</div>`).join('')}
<div class=a style="left:1540px;top:15px;width:83px;height:30px;border-radius:999px;background:#17c9f0;color:#04181c;font-weight:600;font-size:13px;display:flex;align-items:center;justify-content:center">Contact</div>
<div class=a style="left:0;top:64px;width:1920px;height:${hh}px">
 <div class=a style="right:0;top:0;bottom:0;width:${v.photoW}px">
  ${v.glow?'<div class=a style="left:12%;right:0;top:12%;bottom:0;background:radial-gradient(60% 55% at 55% 40%,rgba(23,201,240,.2),transparent 70%)"></div>':''}
  <div class=a style="inset:0;-webkit-mask-image:${mask};-webkit-mask-composite:source-in;mask-image:${mask};mask-composite:intersect"><img src="me.jpeg" style="width:100%;height:100%;object-fit:cover;object-position:60% 18%"></div>
  ${v.onPhoto?`<div class="a card" style="left:110px;bottom:150px;padding:16px 22px">${stat('3+','Years hands-on')}</div><div class="a card" style="left:110px;bottom:46px;padding:16px 22px">${stat('188','Problems solved')}</div>`:''}
  <div class=a style="right:28px;bottom:32px">${role}</div></div>
 <div class=a style="left:693px;top:0;height:${hh}px;width:560px;display:flex;flex-direction:column;justify-content:${v.align==='center'?'center':'flex-start'};padding-top:${v.align==='top'?v.top:0}px">
  <div style="font:400 13px 'Space Mono';letter-spacing:.2em;text-transform:uppercase;color:#17c9f0">Shakil Ahmmed / Portfolio</div>
  <div class=g style="font-weight:600;letter-spacing:-.035em;line-height:1;font-size:${v.h1}px;margin-top:14px">AI-Powered<br><span style="color:#17c9f0;white-space:nowrap">Full-Stack</span><br>Developer</div>
  <p style="margin-top:20px;max-width:${v.leadW}px;font-size:17px;line-height:1.65;color:rgba(244,244,245,.68)">${DESC}</p>
  <div style="display:flex;gap:12px;margin-top:26px"><span class=btn style="background:#17c9f0;color:#04181c;box-shadow:0 8px 30px -8px rgba(23,201,240,.7)">Download Resume</span><span class=btn style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)">Contact</span></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px">${['Claude Code','Codex','Figma','Git &amp; GitHub'].map(c=>`<span class=chip>${c}</span>`).join('')}</div>
  ${v.onPhoto?`<div style="margin-top:28px">${how}</div>`:`<div style="display:flex;gap:44px;align-items:flex-end;margin-top:30px;padding-top:22px;border-top:1px solid rgba(255,255,255,.1)">${stat('3+','Years hands-on')}${stat('188','Problems solved')}${how}</div>`}
 </div></div>`};
const pick=process.argv.slice(2).filter(a=>V[a]);
for(const k of pick.length?pick:Object.keys(V)){
 const f=path.join(H,`page-${k}.html`);fs.writeFileSync(f,page(V[k]));
 execFileSync(CH,['--headless=new','--disable-gpu','--hide-scrollbars','--window-size=1920,1080','--virtual-time-budget=6000',`--screenshot=${path.join(OUT,`hero-${k}.png`)}`,'file:///'+f.split(path.sep).join('/')],{stdio:'ignore'});
 console.log('done',k);}
