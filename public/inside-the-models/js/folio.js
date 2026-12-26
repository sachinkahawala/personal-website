// Folio: a small GPT trained for this book, run in plain JavaScript one token at a time.
// Same recipe as larger models: RMSNorm before each sublayer, rotary positions, a KV cache, tied output head.
class GPT{
 constructor(j){Object.assign(this,{D:j.D,L:j.L,H:j.H,T:j.T,chars:j.chars,V:j.chars.length,params:j.params});this.ix=Object.fromEntries([...j.chars].map((c,i)=>[c,i]));
  this.full={};for(const[k,t]of Object.entries(j.w)){const q=unb64(t.q,Int8Array),s=unb64(t.s,Float32Array),n=q.length/s.length,f=new Float32Array(q.length);for(let i=0;i<q.length;i++)f[i]=q[i]*s[i/n|0];this.full[k]=f}
  this.w=this.full;const h=this.D/this.H;this.freq=range(h/2).map(i=>1/10000**(2*i/h))}
 encode(s){return[...s].map(c=>this.ix[c]).filter(i=>i!==undefined)}
 cache(){return range(this.L).map(()=>[]) }
 mul(x,M,n){const y=new Float32Array(n);for(let i=0;i<x.length;i++){const a=x[i];if(a===0)continue;for(let j=0,o=i*n;j<n;j++)y[j]+=a*M[o+j]}return y}
 norm(x,g){let s=0;for(const a of x)s+=a*a;s=1/Math.sqrt(s/x.length+1e-6);return x.map((a,i)=>a*g[i]*s)}
 // One token in, next-token scores out. The cache holds a key and a value for every earlier token.
 step(id,pos,cache,keep){const{D,L,H,w}=this,h=D/H;let x=w.E.slice(id*D,id*D+D);
  for(let l=0;l<L;l++){const z=this.mul(this.norm(x,w['n1'+l]),w['qkv'+l],3*D),q=z.subarray(0,D),k=z.slice(D,2*D),v=z.slice(2*D);
   for(let a=0;a<H;a++)for(let i=0;i<h/2;i++){const t=pos*this.freq[i],c=Math.cos(t),s=Math.sin(t),o=a*h+2*i;for(const u of[q,k]){const p=u[o],r=u[o+1];u[o]=p*c-r*s;u[o+1]=p*s+r*c}}
   const C=cache[l];C.push([k,v]);if(C.length>this.T)C.shift();const out=new Float32Array(D),sc=new Float32Array(C.length);
   for(let a=0;a<H;a++){const o=a*h;let m=-1e9;for(let t=0;t<C.length;t++){const K=C[t][0];let d=0;for(let i=0;i<h;i++)d+=q[o+i]*K[o+i];sc[t]=d/Math.sqrt(h);if(sc[t]>m)m=sc[t]}let S=0;for(let t=0;t<sc.length;t++)S+=sc[t]=Math.exp(sc[t]-m);if(keep)keep.push([l,a,Array.from(sc,e=>e/S)]);
    for(let t=0;t<C.length;t++){const p=sc[t]/S,Vv=C[t][1];for(let i=0;i<h;i++)out[o+i]+=p*Vv[o+i]}}
   const r=this.mul(out,w['o'+l],D);for(let i=0;i<D;i++)x[i]+=r[i];
   const u=this.mul(this.norm(x,w['n2'+l]),w['u'+l],4*D);for(let i=0;i<u.length;i++){const a=u[i];u[i]=.5*a*(1+Math.tanh(.7978845608*(a+.044715*a*a*a)))}
   const g=this.mul(u,w['d'+l],D);for(let i=0;i<D;i++)x[i]+=g[i]}
  x=this.norm(x,w.nf);const lg=new Float32Array(this.V);for(let t=0;t<this.V;t++){let s=0;for(let i=0;i<D;i++)s+=x[i]*w.E[t*D+i];lg[t]=s}return lg}
 // Round every weight matrix to b bits, one scale per group of 32 weights
 quantise(b){if(b>=32){this.w=this.full;return}const m=2**(b-1)-1;this.w=Object.fromEntries(Object.entries(this.full).map(([k,f])=>{if(k[0]==='n')return[k,f];const o=new Float32Array(f.length);for(let g=0;g<f.length;g+=32){let s=0;const e=Math.min(g+32,f.length);for(let i=g;i<e;i++)s=Math.max(s,Math.abs(f[i]));s=s/m||1;for(let i=g;i<e;i++)o[i]=Math.round(f[i]/s)*s}return[k,o]}))}
 loss(ids){const c=this.cache();let s=0;for(let i=0;i<ids.length-1;i++){const p=softmax(Array.from(this.step(ids[i],i,c)));s-=Math.log(p[ids[i+1]]+1e-12)}return s/(ids.length-1)}
}
const folio=()=>cache.folio??=load('data/folio.json').then(j=>{const m=new GPT(j.main);m.info=j;return m});
const draft=()=>cache.draft??=load('data/folio.json').then(j=>new GPT(j.draft));
