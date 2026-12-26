// Drawings and the map of the field
fig('f64',el=>{const B=(x,y,t,c='blue')=>`<rect x="${x-46}" y="${y-15}" width="92" height="30" rx="5" fill="var(--${c})"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" style="fill:var(--fillink)">${t}</text>`,P=(d,c='blue',w=2.5,x='')=>`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${x}/>`,plus=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/><path d="M${x-5} ${y}h10M${x} ${y-5}v10" stroke="var(--ink)" stroke-width="1.6"/>`,Y=[250,170,90];
 const one=`<svg viewBox="0 0 280 300" role="img" aria-label="Plain residual: one path, each layer adds to it">${P('M80 296V6','blue',5)}${Y.map((y,i)=>P(`M80 ${y+26}H190V${y+15}`)+P(`M190 ${y-15}V${y-30}H89`,'red')+B(190,y,'layer '+(i+1))+plus(80,y-30)).join('')}</svg>`;
 const two=`<svg viewBox="0 0 280 300" role="img" aria-label="Hyper-connections: several parallel paths, mixed between layers">${[30,58,86,114].map(x=>P(`M${x} 296V6`,'blue',4)).join('')}${Y.map((y,i)=>P(`M114 ${y+26}H210V${y+15}`)+P(`M210 ${y-15}V${y-30}H126`,'red')+B(210,y,'layer '+(i+1))+`<rect x="18" y="${y-42}" width="108" height="24" rx="4" fill="var(--bg)" stroke="var(--red)" stroke-width="2"/><text x="72" y="${y-25}" text-anchor="middle" font-size="14">mix</text>`).join('')}</svg>`;
 const three=`<svg viewBox="0 0 296 300" role="img" aria-label="Attention residuals: a layer chooses among all earlier outputs">${Y.map((y,i)=>P(`M80 ${y+(i?65:46)}V${y+15}`,'blue',2.5)+B(80,y,'block '+(i+1))).join('')}${P('M80 75V44')}${P('M126 250C210 240 210 60 128 34','blue',1.8)}${P('M126 170C190 160 190 60 128 32','blue',6)}${P('M126 90C160 84 160 50 128 30','blue',3)}${B(80,28,'block 4','red')}<text class="d" x="206" y="150" font-size="14">weights are</text><text class="d" x="206" y="168" font-size="14">chosen by</text><text class="d" x="206" y="186" font-size="14">attention</text></svg>`;
 el.innerHTML=`<div class="row" style="grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))">${[['Plain residual','2015 to today. Everything is added to one running total.',one],['Hyper-connections','DeepSeek-V4. Several parallel paths, with learned mixing that is constrained so the signal cannot grow or shrink.',two],['Attention residuals','Kimi K3. Each block of layers picks which earlier outputs it wants, and how much of each.',three]].map(([t,d,s])=>`<div><p class="note" style="margin-bottom:12px;min-height:6em"><b>${t}</b><br>${d}</p><div style="max-width:300px">${s}</div></div>`).join('')}</div>`});

fig('f113',el=>{const T=[['Coding','tests pass'],['Mathematics','answer matches'],['Tools and agents','task completed'],['Writing','reviewer scores']],c=['blue','blue','blue','blue'];const draw=()=>{const W=el.clientWidth||900,v=W<640;const w=v?420:940,h=v?560:330;let s='';const box=(x,y,bw,bh,a,b,col)=>`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="var(--${col})"/><text x="${x+bw/2}" y="${y+bh/2+(b?-4:5)}" text-anchor="middle" font-size="16" font-weight="600" style="fill:var(--fillink)">${a}</text>${b?`<text x="${x+bw/2}" y="${y+bh/2+16}" text-anchor="middle" font-size="14" style="fill:var(--fillink)">${b}</text>`:''}`,L=d=>`<path d="${d}" fill="none" stroke="var(--dim)" stroke-width="1.8"/>`;
  if(v){s+=T.map((t,i)=>L(`M210 74V${100}H${i%2?315:105}V${120+(i>>1)*90}`)).join('')+T.map((t,i)=>box(i%2?220:10,120+(i>>1)*84,190,64,...t,'blue')).join('')+L('M105 268V310H210V350M315 268V310H210')+box(90,10,240,64,'Fine-tuned model','one starting point','blue')+box(90,350,240,72,'One student','corrected token by token','red')+`<text class="d" x="210" y="452" text-anchor="middle" font-size="15">The student answers a coding question.</text><text class="d" x="210" y="474" text-anchor="middle" font-size="15">Only the coding teacher grades it.</text>`}
  else s+=T.map((t,i)=>L(`M190 165C260 165 260 ${50+i*76} 330 ${50+i*76}`)+L(`M540 ${50+i*76}C620 ${50+i*76} 620 165 700 165`)+box(330,20+i*76,210,60,...t,'blue')).join('')+box(0,130,190,70,'Fine-tuned model','one starting point','blue')+box(700,126,240,78,'One student','corrected token by token','red')+`<text class="d" x="820" y="236" text-anchor="middle" font-size="15">Coding question?</text><text class="d" x="820" y="258" text-anchor="middle" font-size="15">Only the coding teacher grades it.</text>`;
  el.innerHTML=`<svg viewBox="0 0 ${w} ${v?490:h}" role="img" aria-label="A model is trained into four specialists by reinforcement learning, which then teach one student">${s}</svg>`};watch(el,draw);draw()});

const EV=[
['1948','found','Shannon predicts text','Claude Shannon builds English-like text from tables of which letters and words tend to follow which.',''],
['1986','found','Backpropagation','Rumelhart, Hinton and Williams popularise the method still used to train almost every network.',''],
['1997','found','LSTM','Gated memory lets recurrent networks learn over longer distances.',''],
['2003','found','Neural language model','Bengio’s group learns word vectors while predicting the next word.',''],
['2012','found','AlexNet','A deep network trained on two GPUs wins the ImageNet contest by a wide margin.',''],
['2013','found','word2vec','Fast training of word vectors, with arithmetic on meaning.','1301.3781'],
['2014-09','arch','Attention','Bahdanau, Cho and Bengio let a translator look back at every source word.','1409.0473'],
['2015-12','arch','Residual connections','ResNet adds a direct path through depth, which makes very deep networks trainable.','1512.03385'],
['2017-01','arch','Sparse mixture of experts','Shazeer and colleagues scale routed experts to 137 billion parameters.','1701.06538'],
['2017-06','arch','The transformer','“Attention Is All You Need” removes recurrence.','1706.03762'],
['2018-06','model','GPT','OpenAI shows that next-word pretraining helps many language tasks.',''],
['2018-10','model','BERT','Google’s bidirectional encoder reshapes search and classification.','1810.04805'],
['2019-02','model','GPT-2','1.5 billion parameters. OpenAI stages its release over misuse concerns.',''],
['2020-01','train','Scaling laws','Loss falls predictably with size, data and compute.','2001.08361'],
['2020-05','model','GPT-3','175 billion parameters. Examples in the prompt become a way of programming.','2005.14165'],
['2020-10','modal','Vision Transformer','Images become sequences of patches.','2010.11929'],
['2021-01','modal','CLIP','Images and captions share one space.','2103.00020'],
['2021-04','arch','Rotary position embeddings','Position becomes rotation. Later adopted nearly everywhere.','2104.09864'],
['2021-06','train','LoRA','Fine-tuning with small add-on matrices.','2106.09685'],
['2022-01','train','Chain of thought','Writing out steps improves reasoning.','2201.11903'],
['2022-03','train','InstructGPT','Human comparisons turn a predictor into an assistant.','2203.02155'],
['2022-03','train','Chinchilla','Most large models had read too little for their size.','2203.15556'],
['2022-05','serve','FlashAttention','The same attention, reorganised for GPU memory.','2205.14135'],
['2022-08','modal','Stable Diffusion','Open-weight image generation in a compressed space.','2112.10752'],
['2022-11','serve','Speculative decoding','A small model drafts and a large one checks.','2211.17192'],
['2022-11','model','ChatGPT','Released on 30 November. The field goes public.',''],
['2023-02','model','LLaMA','Meta’s research release starts the modern open-weight era.','2302.13971'],
['2023-03','model','GPT-4','A step up in ability. The report withholds architecture and size.','2303.08774'],
['2023-05','train','DPO','Preference training without a separate reward model.','2305.18290'],
['2023-09','serve','vLLM and PagedAttention','Memory paging arrives in model serving.','2309.06180'],
['2023-12','arch','Mamba','A selective state-space model challenges attention on long sequences.','2312.00752'],
['2023-12','model','Mixtral 8x7B','Mixture of experts becomes mainstream in open models.','2401.04088'],
['2024-05','arch','DeepSeek-V2','Latent attention shrinks the KV cache.','2405.04434'],
['2024-07','model','Llama 3.1 405B','A dense open model reaches the frontier of its day.','2407.21783'],
['2024-09','train','OpenAI o1','The first widely used model trained to think at length.',''],
['2024-11','agent','Model Context Protocol','A shared interface between models and tools.',''],
['2024-12','model','DeepSeek-V3','671 billion parameters, 37 billion active, trained in FP8.','2412.19437'],
['2025-01','train','DeepSeek-R1','An open recipe for reasoning through reinforcement learning.','2501.12948'],
['2025-07','model','Kimi K2','A trillion parameters, trained with the Muon optimiser.','2507.20534'],
['2025-08','model','gpt-oss','OpenAI’s first open-weight language models since GPT-2, in 4-bit form.','2508.10925'],
['2025-09','arch','Qwen3-Next','Three linear-attention layers for each full one.','https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct'],
['2025-09','arch','DeepSeek Sparse Attention','V3.2-Exp reads only the 2,048 most relevant tokens.','2512.02556'],
['2025-12','agent','MCP moves to a foundation','The protocol joins the Agentic AI Foundation under the Linux Foundation.',''],
['2026-01','arch','Engram','Large lookup tables for short phrases, held in ordinary memory.','2601.07372'],
['2026-02','model','GLM-5','744 billion parameters, sparse attention and asynchronous reinforcement learning.','2602.15763'],
['2026-02','modal','Qwen3.5','A hybrid-attention model trained on text and images together.','https://huggingface.co/Qwen/Qwen3.5-397B-A17B'],
['2026-03','arch','Attention residuals','Attention applied to depth instead of time.','2603.15031'],
['2026-04','model','DeepSeek-V4','A million tokens of context with compressed attention and hyper-connections.','2606.19348'],
['2026-06','arch','DiffusionGemma','Google releases an open model that writes many words at once.','2608.00146'],
['2026-06','model','Nemotron 3 Ultra','550 billion parameters, mixing Mamba-2 with attention.','https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16'],
['2026-07','model','Kimi K3','2.78 trillion parameters, 104 billion active, with no position encoding.','2607.24653'],
['2026-07','serve','DSpark','A drafter that makes V4-Flash 60% to 85% faster for each user.','2607.05147'],
['2026-09','arch','DeepSeek-V4.1-Flash','Adds 196 billion parameters of lookup tables and shrinks the global cache to 890 bytes per token.','2609.19969'],
['2026-11','arch','GLM-5.4','A looped transformer: 28 layers are used twice.','https://z.ai/blog/glm-5.4'],
['2026-12','arch','Qwen4-35B-A3B','Linear plus sparse attention with a native million-token context.','https://huggingface.co/Qwen/Qwen4-35B-A3B'],
['2026-12','model','MiniMax-M4','2.74 trillion parameters, 128 query heads sharing one key-value head.','https://github.com/MiniMax-AI/MiniMax-M4']];
const KIND={arch:'Architecture',model:'Models',train:'Training',serve:'Serving',modal:'Images and sound',agent:'Agents',found:'Early foundations'};
const srcUrl=s=>!s?'':s.startsWith('http')?s:'https://arxiv.org/abs/'+s;
fig('f161',el=>{const c=ui.bar(el),o=add(el,'div');let k='all';const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');const draw=()=>{const L=EV.filter(e=>k==='all'||e[1]===k);let y='';o.innerHTML=`<p class="note dim" style="margin-bottom:6px" aria-live="polite">${L.length} of ${EV.length} events</p>`+L.map(e=>{const Y=e[0].slice(0,4),nw=Y!==y;y=Y;return`<div class="ev"><b class="y">${nw?Y:''}</b><span class="m">${e[0][5]?M[+e[0].slice(5)-1]:''}</span><div><b>${e[2]}</b> <span class="dim kd">${KIND[e[1]]}</span><br>${e[3]}${e[4]?` <a href="${srcUrl(e[4])}" target="_blank" rel="noopener">source<span class="vh"> for ${e[2]}</span></a>`:''}</div></div>`}).join('')};
 ui.seg(c,{label:'Show',opts:[['all','Everything'],...Object.entries(KIND)],value:k,on:v=>{k=v;draw()}});draw()});

const CMP=[ // name, date, total B, active B, attention, cache or position note, training note, context, source
['GPT-3','2020-05',175,175,'Full','Learned positions, LayerNorm, GELU','2K','2005.14165'],
['Llama 3.1 405B','2024-07',405,405,'Full, grouped-query','RoPE, RMSNorm, SwiGLU','128K','2407.21783'],
['DeepSeek-V3','2024-12',671,37,'Full, latent (MLA)','FP8 training, multi-token prediction','128K','2412.19437'],
['Kimi K2','2025-07',1040,32.6,'Full, latent (MLA)','384 experts, MuonClip','128K','2507.20534'],
['gpt-oss-120b','2025-08',117,5.1,'Alternating local and full','4-bit weights (MXFP4)','128K','2508.10925'],
['Qwen3-Next','2025-09',80,3,'3 linear to 1 full','Gated DeltaNet','256K','https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct'],
['GLM-5','2026-02',744,40,'Sparse (DSA)','28.5T tokens, asynchronous RL','200K','2602.15763'],
['DeepSeek-V4-Pro','2026-04',1600,49,'Compressed sparse','Hyper-connections, Muon','1M','2606.19348'],
['Nemotron 3 Ultra','2026-06',550,55,'Mamba-2 plus attention','Latent experts','1M','2512.20856'],
['Kimi K3','2026-07',2780,104,'3 linear to 1 full','Attention residuals, no positions','1M','2607.24653'],
['DeepSeek-V4.1-Flash','2026-09',748,16,'Compressed sparse','196B of the total is lookup tables; 8B active when reading','1M','2609.19969'],
['MiniMax-M4','2026-12',2740,66,'Sparse blocks, one shared KV head','28 specialists distilled into one','1M','https://github.com/MiniMax-AI/MiniMax-M4']];
fig('f162',el=>{const c=ui.bar(el),o=add(el,'div','scroll');let k=1,d=-1;const f=v=>v>=1000?+(v/1000).toFixed(2)+'T':v+'B',ctx=s=>parseFloat(s)*(s.endsWith('M')?1000:1);const draw=()=>{const R=[...CMP].sort((a,b)=>{const x=k===7?a[1]:k===2?a[2]:k===3?a[3]:k===4?a[2]/a[3]:k===6?ctx(a[6]):a[1],y=k===7?b[1]:k===2?b[2]:k===3?b[3]:k===4?b[2]/b[3]:k===6?ctx(b[6]):b[1];return(x<y?1:x>y?-1:0)*-d*-1||0});
 o.innerHTML=`<table class="stack spec"><thead><tr><th>Model</th><th>Released</th><th class="num">Stored</th><th class="num">Used per token</th><th>Attention</th><th>Notable</th><th class="num">Context</th></tr></thead><tbody>${R.map(r=>`<tr><td data-l="Model"><b>${r[7]?`<a href="${srcUrl(r[7])}" target="_blank" rel="noopener">${r[0]}</a>`:r[0]}</b></td><td data-l="Released">${r[1]}</td><td data-l="Stored" class="num">${f(r[2])}</td><td data-l="Used per token" class="num">${f(r[3])}</td><td data-l="Attention">${r[4]}</td><td data-l="Notable">${r[5]}</td><td data-l="Context" class="num">${r[6]}</td></tr>`).join('')}</tbody></table>`};
 ui.seg(c,{label:'Sort by',opts:[[1,'Newest'],[2,'Stored'],[3,'Used per token'],[4,'Most sparse'],[6,'Context']],value:k,on:v=>{k=v;draw()}});draw()});
fig('gloss',el=>{const q=$('#gq'),it=$$('.g',el),n=$('#gn');const f=()=>{const s=q.value.trim().toLowerCase();let c=0;it.forEach(e=>{const ok=!s||e.textContent.toLowerCase().includes(s);e.hidden=!ok;c+=ok});n.textContent=s?`${c} of ${it.length} terms`:`${it.length} terms`};q.oninput=f;f()});
