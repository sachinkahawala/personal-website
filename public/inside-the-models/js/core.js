// Shared helpers: figures register with fig(id, fn) and run the first time their chapter opens.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sum=a=>a.reduce((x,y)=>x+y,0),range=n=>[...Array(n).keys()];
const softmax=(a,t=1)=>{const m=Math.max(...a),e=a.map(x=>Math.exp((x-m)/t)),s=sum(e);return e.map(x=>x/s)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283185*r());
const pick=(p,r=Math.random)=>{let u=r(),i=0;for(;i<p.length-1&&(u-=p[i])>0;i++);return i};
const human=n=>{const a=Math.abs(n);return a>=1e12?+(n/1e12).toPrecision(3)+'T':a>=1e9?+(n/1e9).toPrecision(3)+'B':a>=1e6?+(n/1e6).toPrecision(3)+'M':a>=1e4?+(n/1e3).toPrecision(3)+'K':Math.round(n).toLocaleString('en')};
const bytes=n=>n>=1e12?(n/1e12).toFixed(2)+' TB':n>=1e9?(n/1e9).toFixed(n<1e10?2:1)+' GB':n>=1e6?(n/1e6).toFixed(1)+' MB':n>=1e3?(n/1e3).toFixed(1)+' KB':Math.round(n)+' B';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FIGS={},fig=(id,fn)=>{FIGS[id]=fn};
const cache={},load=u=>cache[u]??=fetch((document.documentElement.dataset.base||'')+u).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r.json()});
const unb64=(s,T=Uint8Array)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const add=(p,tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;p.append(e);return e};
const ui={n:0,
 bar:p=>add(p,'div','ctl'),
 range(p,{label,min,max,step=1,value,fmt=x=>x,on}){const id='c'+(++ui.n),f=add(p,'div','f',`<label for="${id}"><span>${label}</span><output></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`),i=$('input',f),o=$('output',f);
  const up=()=>{o.textContent=fmt(+i.value)};up();i.addEventListener('input',()=>{up();on?.(+i.value)});return{get v(){return +i.value},set v(x){i.value=x;up()},el:f,i}},
 seg(p,{label,opts,value,on}){const f=add(p,'div','f',(label?`<span class="l">${label}</span>`:'')+'<div class="seg" role="group"></div>'),g=$('.seg',f);let cur=value;if(label)g.setAttribute('aria-label',label);
  const bs=opts.map(([v,t])=>{const b=add(g,'button','',t);b.type='button';b.onclick=()=>{set(v);on?.(v)};return[v,b]}),set=v=>{cur=v;bs.forEach(([k,b])=>b.setAttribute('aria-pressed',k===v))};set(value);return{get v(){return cur},set v(x){set(x)},el:f}},
 btn(p,t,on,go){const b=add(p,'button',go?'go':'',t);b.type='button';b.onclick=on;return b},
 select(p,{label,opts,value,on}){const id='c'+(++ui.n),f=add(p,'div','f',`<label for="${id}">${label}</label><select id="${id}">${opts.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>`),s=$('select',f);if(value!=null)s.value=value;s.onchange=()=>on?.(s.value);return{get v(){return s.value},set v(x){s.value=x},el:f}}};
const barRows=rows=>`<div class="bars">${rows.map(r=>`<div class="r ${r.c||''}"${r.tip?` data-tip="${esc(r.tip)}"`:''}><span>${esc(r.l)}</span><span class="t"><i style="width:${clamp(r.w*100,0,100).toFixed(2)}%"></i></span><span class="v">${esc(r.v)}</span></div>`).join('')}</div>`;
const watch=(el,draw)=>{let w=0;const ro=new ResizeObserver(()=>{const n=el.clientWidth;if(n&&n!==w){w=n;draw()}});ro.observe(el)};
// Every timer loop runs only while its figure is on screen
const loop=(el,fn)=>{let on=0,run=false,vis=false;const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&run)go()});io.observe(el);const go=()=>{if(!on){on=requestAnimationFrame(t)}},t=()=>{on=0;if(run&&vis){fn();go()}};return{start(){run=true;go()},stop(){run=false},get on(){return run}}};

// Line chart drawn at the element's own width, with crosshair readout
function chart(el,o){const draw=()=>{const s=typeof o==='function'?o():o,W=el.clientWidth||600,H=s.h||260,m={l:s.ml??48,r:s.mr??16,t:14,b:s.xl?46:28},f=v=>s.xlog?Math.log10(v):v,g=v=>s.ylog?Math.log10(v):v,
  X=v=>m.l+(f(v)-f(s.x[0]))/(f(s.x[1])-f(s.x[0]))*(W-m.l-m.r),Y=v=>H-m.b-(g(v)-g(s.y[0]))/(g(s.y[1])-g(s.y[0]))*(H-m.t-m.b),xf=s.xf||(v=>v),yf=s.yf||(v=>v);
  let xt=s.xt;if(W<460&&xt.length>5)xt=xt.filter((_,i)=>i%2===0);
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.alt||'')}" style="height:${H}px">`+s.yt.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text class="d" x="${m.l-8}" y="${Y(v)+4.5}" text-anchor="end" font-size="13">${yf(v)}</text>`).join('')
  +xt.map(v=>`<text class="d" x="${X(v)}" y="${H-m.b+19}" text-anchor="middle" font-size="13">${xf(v)}</text>`).join('')+(s.xl?`<text class="d" x="${(m.l+W-m.r)/2}" y="${H-5}" text-anchor="middle" font-size="13.5">${s.xl}</text>`:'')
  +(s.vs||[]).map(r=>`<line x1="${X(r.x)}" x2="${X(r.x)}" y1="${m.t}" y2="${H-m.b}" stroke="var(--dim)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${X(r.x)+(r.a==='end'?-7:7)}" y="${m.t+(r.dy||12)}" text-anchor="${r.a||'start'}" font-size="13.5">${r.t}</text>`).join('')
  +(s.hs||[]).map(r=>`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(r.y)}" y2="${Y(r.y)}" stroke="var(--dim)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${r.a==='start'?m.l+6:W-m.r}" y="${Y(r.y)+(r.dy||-6)}" text-anchor="${r.a||'end'}" font-size="13.5">${r.t}</text>`).join('')
  +s.series.map(q=>(q.p.length>1?`<path d="M${q.p.map(p=>X(p[0]).toFixed(1)+' '+Y(clamp(p[1],Math.min(...s.y),Math.max(...s.y))).toFixed(1)).join('L')}" fill="none" stroke="var(--${q.c||'blue'})" stroke-width="${q.w||2.2}" stroke-linejoin="round" ${q.dash?`stroke-dasharray="${q.dash}"`:''}/>`:'')+(q.dots?q.p.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" fill="var(--${q.c||'blue'})" stroke="var(--bg)" stroke-width="2"/>`).join(''):'')+(q.at!=null&&q.n?(p=>`<text x="${X(p[0])+(q.dx||0)}" y="${Y(p[1])+(q.dy??-9)}" text-anchor="${q.a||'middle'}" font-size="14" font-weight="600">${q.n}</text>`)(q.p[Math.min(q.p.length-1,Math.round(q.at*(q.p.length-1)))]):'')).join('')
  +(s.pts||[]).map(p=>`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r||6}" fill="var(--${p.c||'red'})" stroke="var(--bg)" stroke-width="2"/>`+(p.t?`<text x="${X(p.x)+(p.dx??10)}" y="${Y(p.y)+(p.dy??-10)}" text-anchor="${p.a||'start'}" font-size="14" font-weight="600">${p.t}</text>`:'')).join('')
  +`<line class="ch" y1="${m.t}" y2="${H-m.b}" stroke="var(--ink)" stroke-width="1" visibility="hidden"/></svg>`;
  const sv=$('svg',el),cl=$('.ch',el);sv.querySelectorAll('text[font-weight="600"]').forEach(t=>{const b=t.getBBox();if(!b.width)return;const d=b.x<4?4-b.x:b.x+b.width>W-4?W-4-b.x-b.width:0;if(d)t.setAttribute('x',+t.getAttribute('x')+d)});if(s.tip!==false){sv.onpointermove=e=>{const b=sv.getBoundingClientRect(),px=(e.clientX-b.left)*W/b.width;if(px<m.l||px>W-m.r)return hideTip(),cl.setAttribute('visibility','hidden');let u=f(s.x[0])+(px-m.l)/(W-m.l-m.r)*(f(s.x[1])-f(s.x[0]));if(s.xlog)u=10**u;
   const rows=s.series.filter(q=>q.n&&q.p.length>1).map(q=>{let b=q.p[0];for(const p of q.p)if(Math.abs(f(p[0])-f(u))<Math.abs(f(b[0])-f(u)))b=p;return[q.n,b]});if(!rows.length)return;const x0=X(rows[0][1][0]);cl.setAttribute('x1',x0);cl.setAttribute('x2',x0);cl.setAttribute('visibility','visible');
   showTip((s.xn||'')+' '+(s.xf2||xf)(rows[0][1][0])+'\n'+rows.map(([n,p])=>`${(s.yf2||yf)(p[1])}  ${n}`).join('\n'),e.clientX,e.clientY)};sv.onpointerleave=()=>{hideTip();cl.setAttribute('visibility','hidden')}}};
 watch(el,draw);draw();return draw}
let tipEl;const showTip=(t,x,y)=>{tipEl||=add(document.body,'div');tipEl.id='tip';tipEl.textContent=t.trim();tipEl.style.opacity=1;const w=tipEl.offsetWidth,h=tipEl.offsetHeight;tipEl.style.left=clamp(x+14,6,innerWidth-w-6)+'px';tipEl.style.top=(y-h-12<6?y+18:y-h-12)+'px'},hideTip=()=>{if(tipEl)tipEl.style.opacity=0};
document.addEventListener('pointerover',e=>{const t=e.target.closest?.('[data-tip]');if(t)showTip(t.dataset.tip,e.clientX,e.clientY);else if(!e.target.closest?.('svg'))hideTip()});
document.addEventListener('focusin',e=>{const t=e.target.closest?.('[data-tip]');if(t){const b=t.getBoundingClientRect();showTip(t.dataset.tip,b.left,b.top)}});document.addEventListener('focusout',hideTip);
