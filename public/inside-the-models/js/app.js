// The shell: chapters, contents, remembered place, and starting each figure when its chapter first opens
(()=>{
const store={get(k){try{return localStorage.getItem('itm-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('itm-'+k,v)}catch{}}};
const pages=$$('main>section'),ids=pages.map(p=>p.id),title=id=>$('#'+id).dataset.t,toc=$('#toc'),menu=$('#menu'),where=$('#where'),prog=$('#prog');
let cur=null,read=new Set((store.get('read')||'').split(',').filter(Boolean));const started=new Set();
const startFigs=sec=>$$('[data-fig]',sec).forEach(el=>{const id=el.dataset.fig;if(started.has(id))return;started.add(id);const f=FIGS[id];if(!f)return;
 const fail=e=>{console.error(id,e);el.innerHTML='<p class="note">This figure could not start. Reload the page to try again.</p>'};try{const r=f(el);r?.catch?.(fail)}catch(e){fail(e)}});
const marks=()=>{$$('#toc a').forEach(a=>{const id=a.hash.slice(1);a.toggleAttribute('aria-current',id===cur);if(id===cur)a.setAttribute('aria-current','page');const i=$('i',a);if(i)i.textContent=read.has(id)?'read':''})};
// Pictures load with their chapter. Once it has settled, fetch the first picture of the next one, so that turning the page is instant
let aheadT;const ahead=id=>{clearTimeout(aheadT);aheadT=setTimeout(()=>{if(navigator.connection?.saveData)return;const m=$('.set .pic img',pages[ids.indexOf(id)+1]||pages[0]);if(m)m.loading='eager'},2500)};
const show=(id,o={})=>{if(!ids.includes(id))id='cover';const fresh=id!==cur;if(fresh){cur=id;pages.forEach(p=>{if(p.id===id)p.removeAttribute('hidden');else p.setAttribute('hidden','until-found')});where.textContent=id==='cover'?'':title(id);const sec=$('#'+id);document.body.dataset.part=sec.dataset.part;if(id!=='cover'){store.set('place',id);const b=$('#resume');if(b){b.href='#'+id;b.textContent='Continue: '+title(id)}}marks();startFigs(sec);ahead(id)}
 if(o.scroll!==false&&fresh)scrollTo(0,o.y||0);bar();hideTip()};
const bar=()=>{const s=$('#'+cur),h=s.offsetHeight-innerHeight+56,y=scrollY-s.offsetTop+56;const f=cur==='cover'?0:clamp(h>0?y/h:1,0,1);prog.style.width=f*100+'%';if(f>.92&&cur!=='cover'&&!read.has(cur)){read.add(cur);store.set('read',[...read].join(','));marks()}};
const route=()=>{const h=location.hash.slice(1),el=h&&document.getElementById(h);if(!h||h==='cover')return show('cover');const sec=el?.closest('main>section');if(!sec)return show('cover');const f=sec.id!==cur;show(sec.id);if(el!==sec)requestAnimationFrame(()=>el.scrollIntoView());else if(!f)scrollTo(0,0)};
const place=store.get('place');if(place&&ids.includes(place)&&place!=='cover'){const b=$('#resume');b.href='#'+place;b.textContent='Continue: '+title(place)}
addEventListener('hashchange',()=>{close();route()});addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);
// The browser's own find-in-page can open a hidden chapter
pages.forEach(p=>p.addEventListener('beforematch',()=>{show(p.id,{scroll:false});history.replaceState(null,'','#'+p.id)}));
const close=()=>{if(!toc.classList.contains('open'))return;toc.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.onclick=()=>{const o=toc.classList.toggle('open');menu.setAttribute('aria-expanded',o);if(o)($('a[aria-current]',toc)||$('a',toc)).focus()};$('#toc .x').onclick=()=>{close();menu.focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toc.classList.contains('open')){close();menu.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();close();route()}});
// One switch opens every deeper section, for readers who want the equations in line
const deep=$('#deep'),setDeep=on=>{document.documentElement.classList.toggle('deep',on);deep.setAttribute('aria-pressed',on);$$('details.dp').forEach(d=>{d.open=on});store.set('deep',on?1:'')};deep.onclick=()=>setDeep(deep.getAttribute('aria-pressed')!=='true');if(store.get('deep'))setDeep(true);
route();
})();
