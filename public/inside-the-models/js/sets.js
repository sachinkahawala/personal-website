// Scroll films: a photographed set stays in view while its steps scroll past, and the picture moves with the reader.
// Frames sit between rest points. At a rest point the frame gives way to a sharper still.
(()=>{
const BASE=(document.documentElement.dataset.base||'')+'art/',all=[];
const make=el=>{const name=el.dataset.set,n=+el.dataset.n,steps=[...el.querySelectorAll('.step')],holds=steps.length,per=(n-1)/(holds-1),pic=el.querySelector('.pic'),cv=pic.querySelector('canvas'),g=cv.getContext('2d'),still=[...pic.querySelectorAll('img')];
 const fr=Array(n).fill(null);let want=false,drawn=-1,cur=0,goal=0,raf=0,near=false;
 const fetchAll=()=>{still.forEach(m=>{m.loading='eager'});if(want||calm||el.dataset.still!=null||navigator.connection?.saveData)return;want=true;const order=[];for(const s of[9,3,1])for(let i=0;i<n;i+=s)if(!order.includes(i))order.push(i);let k=0;const next=()=>{if(k>=order.length)return;const i=order[k++],m=new Image();m.decoding='async';m.onload=()=>{fr[i]=m;if(Math.abs(i-cur)<9)drawn=-1,kick();next()};m.onerror=next;m.src=`${BASE}${name}/${String(i).padStart(3,'0')}.avif`};for(let q=0;q<6;q++)next()};
 // Where the reader is: each step holds the picture still around its middle, and moves it in between
 const read=()=>{const small=innerWidth<900,line=small?innerHeight*.74:innerHeight*.52,c=steps.map(s=>{const b=s.getBoundingClientRect();return b.top+b.height/2});if(line<=c[0])return 0;if(line>=c[holds-1])return n-1;let i=0;while(line>c[i+1])i++;const f=(line-c[i])/(c[i+1]-c[i]),u=clamp((f-.2)/.6,0,1);return(i+u*u*(3-2*u))*per};
 const paint=()=>{let i=Math.round(cur),b=-1;for(let d=0;d<n&&b<0;d++){if(fr[i-d])b=i-d;else if(fr[i+d])b=i+d}const h=Math.round(cur/per),rest=calm||Math.abs(cur-h*per)<.35||b<0;const ok=m=>m.complete&&m.naturalWidth;if(rest&&!ok(still[h])){still[h].loading='eager';still[h].onload=()=>{drawn=-1;near=true;kick()}}if(!rest||ok(still[h])||b>=0)still.forEach((m,k)=>m.classList.toggle('on',rest&&k===h&&!!ok(m)));steps.forEach((s,k)=>s.classList.toggle('on',k===h));if(b>=0&&b!==drawn){drawn=b;if(cv.width!==fr[b].naturalWidth){cv.width=fr[b].naturalWidth;cv.height=fr[b].naturalHeight}g.drawImage(fr[b],0,0)}};
 let last=0;const tick=t=>{raf=0;goal=read();const d=goal-cur,dt=Math.min(200,t-last);last=t;cur=calm||Math.abs(d)<.04?goal:cur+d*(1-Math.exp(-dt/68));paint();if(cur!==goal)kick()};const kick=()=>{if(!raf&&near)raf=requestAnimationFrame(tick)};
 new IntersectionObserver(e=>{near=e[0].isIntersecting;if(near){fetchAll();kick()}},{rootMargin:'60% 0px'}).observe(el);
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{drawn=-1;kick()});still[0].classList.add('on');steps[0].classList.add('on');
 all.push({el,to:i=>{const s=steps[i],b=s.getBoundingClientRect(),small=innerWidth<900;scrollTo({top:scrollY+b.top+b.height/2-innerHeight*(small?.74:.52),behavior:calm?'auto':'smooth'})}})};
document.querySelectorAll('.set').forEach(make);
})();
