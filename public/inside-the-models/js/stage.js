// The stage: a canvas for step-by-step films and small 3D scenes. Drawing is a pure function of time, so scrubbing works.
const K={bg:'#f7ecdb',floor:'#efe0c8',panel:'#ecdcc2',line:'#d2bd9b',ink:'#21110d',dim:'#6a564e',blue:'#2046c0',blue2:'#6d87e0',blue3:'#c2ccf1',red:'#cc2c14',red2:'#e88570',red3:'#f4c6ba',white:'#21110d',lo:[222,140,20],hi:[250,206,104],lit:[255,244,214]};
const lerp=(a,b,k)=>a+(b-a)*k,mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,part=(k,a,b)=>ease(clamp((k-a)/(b-a),0,1));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgb=(a,o=1)=>`rgba(${a.map(v=>Math.round(clamp(v,0,255))).join()},${o})`,TINT={[K.blue]:K.blue3,[K.blue2]:K.blue3,[K.red]:K.red3,[K.red2]:K.red3},blend=(a,b,k)=>{const t=(a===K.bg||a===K.panel)&&TINT[b];return rgb(t?k<.35?mix(hex(a),hex(t),k/.35):mix(hex(t),hex(b),(k-.35)/.65):mix(hex(a),hex(b),k))},fade=(c,o)=>rgb(hex(c),o);
// -1..1 becomes pale to deep, in cobalt for stored values and vermilion for values in use
const RAMP={blue:[[232,228,232],[124,146,222],[22,42,140]],red:[[246,226,208],[232,122,92],[150,22,8]]};
const heat=(v,hue='blue')=>{const r=RAMP[hue],u=clamp((v+1)/2,0,1);return u<.5?mix(r[0],r[1],u*2):mix(r[1],r[2],u*2-1)};
const texture=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=f(i,j),o=(j*w+i)*4;d.data[o]=q[0];d.data[o+1]=q[1];d.data[o+2]=q[2];d.data[o+3]=q[3]??255}x.putImageData(d,0,0);return c};
class Stage{
 constructor(cv){this.cv=cv;this.c=cv.getContext('2d');this.cam={yaw:-.6,pitch:.5,zoom:40,at:[0,0,0],x:.5,y:.5};this.q=[]}
 size(w,h){const d=Math.min(devicePixelRatio||1,2.5);this.W=w;this.H=h;this.d=d;this.cv.width=Math.round(w*d);this.cv.height=Math.round(h*d);this.cv.style.height=h+'px';this.v=w<600}
 clear(bg=K.bg){const c=this.c;c.setTransform(this.d,0,0,this.d,0,0);c.globalAlpha=1;c.fillStyle=bg;c.fillRect(0,0,this.W,this.H)}
 a(o,f){if(o<=.003)return;const c=this.c,p=c.globalAlpha;c.globalAlpha=p*clamp(o,0,1);f();c.globalAlpha=p}
 font(s=15,w=400,m){this.c.font=`${w} ${s}px ${m?'"DM Mono",Menlo,monospace':'"Instrument Sans",system-ui,sans-serif'}`}
 text(t,x,y,{s=15,w=400,c=K.ink,al='left',m,base='alphabetic',rot,max}={}){const g=this.c;this.font(s,w,m);g.fillStyle=c;g.textAlign=al;g.textBaseline=base;if(rot){g.save();g.translate(x,y);g.rotate(rot);g.fillText(t,0,0,max);g.restore()}else g.fillText(t,x,y,max)}
 wide(t,s=15,w=400,m){this.font(s,w,m);return this.c.measureText(t).width}
 // text wrapped to a width; returns the height used
 para(t,x,y,w,o={}){const s=o.s||15,lh=o.lh||s*1.42;let l='',n=0;this.font(s,o.w,o.m);for(const q of t.split(' ')){const u=l?l+' '+q:q;if(this.c.measureText(u).width>w&&l){this.text(l,x,y+n*lh,o);this.font(s,o.w,o.m);n++;l=q}else l=u}this.text(l,x,y+n*lh,o);return(n+1)*lh}
 rr(x,y,w,h,r=6,fill,st,lw=1.5){const c=this.c;c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),Math.max(0,Math.min(r,w/2,h/2)));if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
 dot(x,y,r,f,st,lw=2){const c=this.c;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
 // polyline or curve drawn up to fraction k, with an optional arrow head
 path(p,{c=K.blue,w=2,k=1,dash,head,close,fill}={}){const g=this.c;if(k<=0)return p[0];g.beginPath();g.moveTo(...p[0]);let L=0,seg=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);seg.push(d);L+=d}let left=L*k,e=p[0],b=p[0];for(let i=1;i<p.length&&left>0;i++){const f=Math.min(1,left/(seg[i-1]||1));b=p[i-1];e=[lerp(p[i-1][0],p[i][0],f),lerp(p[i-1][1],p[i][1],f)];g.lineTo(...e);left-=seg[i-1]}if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.setLineDash(dash||[]);g.stroke();g.setLineDash([])}
  if(head&&k>.05){const an=Math.atan2(e[1]-b[1],e[0]-b[0]),s=head===true?6+w*1.6:head;g.beginPath();g.moveTo(e[0]+Math.cos(an)*s*.55,e[1]+Math.sin(an)*s*.55);g.lineTo(e[0]+Math.cos(an+2.5)*s,e[1]+Math.sin(an+2.5)*s);g.lineTo(e[0]+Math.cos(an-2.5)*s,e[1]+Math.sin(an-2.5)*s);g.closePath();g.fillStyle=c;g.fill()}return e}
 curve(a,b,c,d,n=26){return range(n+1).map(i=>{const t=i/n,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])})}
 arc(x1,y1,x2,h){return this.curve([x1,y1],[lerp(x1,x2,.12),y1-h*1.33],[lerp(x1,x2,.88),y1-h*1.33],[x2,y1])}
 strip(v,x,y,w,h,{hue='blue',vert,k=1,gap=0}={}){const c=this.c,n=v.length,m=Math.ceil(n*k);for(let i=0;i<m;i++){c.fillStyle=rgb(heat(v[i],hue));vert?c.fillRect(x,y+i*h/n,w,h/n-gap+(gap?0:.6)):c.fillRect(x+i*w/n,y,w/n-gap+(gap?0:.6),h)}}
 // --- 3D, orthographic: x right, y up, z towards the back ---
 see(o){Object.assign(this.cam,o);const{yaw,pitch}=this.cam;this.cy=Math.cos(yaw);this.sy=Math.sin(yaw);this.cp=Math.cos(pitch);this.sp=Math.sin(pitch)}
 p3(x,y,z){const m=this.cam,a=x-m.at[0],b=y-m.at[1],e=z-m.at[2],u=this.cy*a+this.sy*e,w=-this.sy*a+this.cy*e;return[this.W*m.x+u*m.zoom,this.H*m.y-(b*this.cp+w*this.sp)*m.zoom,w*this.cp-b*this.sp]}
 push(d,f){this.q.push([d,f])}
 flush(){this.q.sort((a,b)=>b[0]-a[0]);const q=this.q;this.q=[];for(const[,f]of q)f()}
 poly(pts,fill,st,lw=1){const c=this.c;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin='round';c.stroke()}}
 // an image laid on the parallelogram o, o+u, o+v (world space)
 img3(im,o,u,v,al=1){const c=this.c,a=this.p3(...o),b=this.p3(o[0]+u[0],o[1]+u[1],o[2]+u[2]),e=this.p3(o[0]+v[0],o[1]+v[1],o[2]+v[2]);c.save();c.imageSmoothingEnabled=false;c.globalAlpha*=al;c.transform((b[0]-a[0])/im.width,(b[1]-a[1])/im.width,(e[0]-a[0])/im.height,(e[1]-a[1])/im.height,a[0],a[1]);c.drawImage(im,0,0);c.restore()}
 // a solid box from corner (x,y,z); tex may give images for the front, top and side faces
 box(x,y,z,w,h,d,col,{o=1,tex={},st,now}={}){const P=(a,b,c)=>this.p3(x+a*w,y+b*h,z+c*d),m=P(.5,.5,.5)[2];const f=()=>this.a(o,()=>{const base=hex(col),face=(k,pts,im,oo,u,v)=>{this.poly(pts,rgb(base.map(q=>q*k)),st||rgb(base.map(q=>Math.min(255,q*k*1.35+10))),.8);if(im)this.img3(im,oo,u,v)};
   if(this.sp>0)face(1.12,[P(0,1,0),P(1,1,0),P(1,1,1),P(0,1,1)],tex.top,[x,y+h,z+d],[w,0,0],[0,0,-d]);
   if(this.sy>0)face(.62,[P(0,0,0),P(0,1,0),P(0,1,1),P(0,0,1)],tex.side,[x,y+h,z+d],[0,0,-d],[0,-h,0]);else face(.62,[P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)],tex.side,[x+w,y+h,z],[0,0,d],[0,-h,0]);
   if(this.cy>0)face(.86,[P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],tex.front,[x,y+h,z],[w,0,0],[0,-h,0])});now?f():this.push(m,f);return m}
 tag(t,x,y,o={}){const s=o.s||14,w=this.wide(t,s,o.w||500)+16,h=s+12,al=o.al||'center',X=al==='center'?x-w/2:al==='right'?x-w:x;this.rr(X,y-h/2,w,h,5,o.bg||K.panel,o.st);this.text(t,X+8,y+s*.35,{s,w:o.w||500,c:o.c||K.ink});return w}
}
// film(el,{steps:[{t,x,d}],draw(g,i,k,s)}): i is the step, k its progress 0..1, s the live state object.
// Next plays one step and stops, so the reader sets the pace. Play runs the whole film.
const FILMS={};
const film=(el,{steps,draw,h=.5,min=340,max=560,live=false,drag=false,label='',state={},ctl,bg})=>{
 const n=steps.length;el.classList.add('film');el.innerHTML=`<div class="stg"><canvas role="img" tabindex="${drag?0:-1}"></canvas>${drag?'<span class="dragme">Drag to turn</span>':''}</div>${n?`<div class="say" aria-live="polite"><b></b><span></span></div><div class="tp"><button type="button" class="bk" aria-label="Back one step">Back</button><button type="button" class="nx go">Next</button><div class="tk" role="group" aria-label="Steps">${steps.map((s,i)=>`<button type="button" aria-label="Step ${i+1}: ${esc(s.t)}"><i></i></button>`).join('')}</div><button type="button" class="pl">Play all</button></div>`:''}`;
 const box=$('.stg',el),cv=$('canvas',el),g=new Stage(cv),say=$('.say',el),tk=$$('.tk button',el),nx=$('.nx',el),bk=$('.bk',el),pl=$('.pl',el);let first=0,t=0,goal=0,all=false,last=0,shown=-1,vis=false,seen=false,raf=0,dirty=true;const s=state;s.g=g;s.time=0;s.turn=[0,0];
 const dur=i=>steps[i]?.d||3.2,read=i=>Math.max(2.4,steps[i].x.split(' ').length/3.4);let hold=0;
 const F={state:s,redraw(){dirty=true;kick()},go(i,k=0){t=clamp(i+k,0,n-1e-4);goal=t;all=false;F.redraw()},play(i){t=clamp(i,0,n-1);goal=i+1-1e-4;if(calm)t=goal;F.redraw()},get step(){return Math.floor(t)},el,g};
 const paint=()=>{const i=n?Math.min(n-1,Math.floor(t)):0,k=n?clamp(t-i,0,1):1;g.clear(bg);g.c.save();draw(g,i,k,s);g.c.restore();if(n&&shown!==i){shown=i;$('b',say).textContent=steps[i].t;$('span',say).innerHTML=' '+steps[i].x;cv.setAttribute('aria-label',(label?label+'. ':'')+steps[i].t);bk.disabled=i===0;nx.textContent=i===n-1?'Start again':'Next'}else if(!n)cv.setAttribute('aria-label',label);
  tk.forEach((b,j)=>{b.toggleAttribute('data-on',j===i);b.firstChild.style.width=clamp(t-j,0,1)*100+'%'});if(pl)pl.textContent=all?'Pause':'Play all'};
 const tick=now=>{raf=0;if(!vis)return;const dt=clamp((now-last)/1000,0,.05);last=now;s.time+=dt;let run=false;if(t<goal){t=Math.min(goal,t+dt/dur(Math.floor(t)));run=true;hold=0}else if(all){hold+=dt;run=true;const i=Math.floor(t);if(hold>read(i)*.75){if(i<n-1){t=i+1;goal=i+2-1e-4;hold=0}else{all=false;run=false}}}
  if(run||dirty||(live&&!calm)){dirty=false;paint()}if(run||(live&&!calm)||dirty)kick()};
 const kick=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}};
 if(n){nx.onclick=()=>{all=false;const i=Math.floor(t);F.play(i===n-1?0:i+1)};bk.onclick=()=>{all=false;F.play(Math.max(0,Math.floor(t)-1))};tk.forEach((b,i)=>b.onclick=()=>{all=false;F.play(i)});pl.onclick=()=>{all=!all;if(all){if(Math.floor(t)===n-1&&t>=goal)t=0;goal=Math.floor(t)+1-1e-4;hold=0}else goal=t;F.redraw()}}
 if(drag){let p=null;cv.style.touchAction='pan-y';cv.style.cursor='grab';cv.onpointerdown=e=>{p=[e.clientX,e.clientY,...s.turn,e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};cv.onpointermove=e=>{if(!p)return s.hover?.(e);s.turn=[p[2]+(e.clientX-p[0])/170,clamp(p[3]+(e.clientY-p[1])/220,-.9,.9)];$('.dragme',el)?.remove();F.redraw()};cv.onpointerup=cv.onpointercancel=e=>{if(p&&Math.hypot(e.clientX-p[4],e.clientY-p[5])<5)s.click?.(e);p=null;cv.style.cursor='grab'};cv.onkeydown=e=>{const d={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(d){e.preventDefault();s.turn=[s.turn[0]+d[0],clamp(s.turn[1]+d[1],-.9,.9)];F.redraw()}}}
 const at=()=>{const w=box.clientWidth;if(!w)return;const H=typeof h==='function'?h(w):clamp(w*h,min,max);g.size(w,Math.round(H));s.sized?.(g);F.redraw();if(vis)paint();else if(!first){first=1;queueMicrotask(paint)}};new ResizeObserver(at).observe(box);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){if(n&&!seen&&e[0].intersectionRatio>.35){seen=true;F.play(0)}kick()}},{threshold:[0,.4]}).observe(box);
 document.fonts?.ready.then(()=>F.redraw());at();ctl?.(F);if(el.dataset.fig)FILMS[el.dataset.fig]=F;return F};
