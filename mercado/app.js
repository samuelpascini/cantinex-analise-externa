/* ---------- Ilustrações (SVG em linha) ---------- */
const S = (inner) => `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color:var(--navy)">${inner}</svg>`;
const G = 'stroke="#BF9457"';
const ICON = {
  star: S(`<path d="M60 18l12 25 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4z"/><path ${G} d="M30 104h60"/>`),
  stars: S(`<rect x="16" y="30" width="88" height="60" rx="14"/><path ${G} d="M34 60l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z"/><path d="M66 52h24M66 64h24M66 76h14"/>`),
  chat: S(`<path d="M20 30h80v48H52l-18 16V78H20z"/><path ${G} d="M38 50h44M38 62h28"/>`),
  clock: S(`<circle cx="60" cy="62" r="38"/><path ${G} d="M60 40v22l14 10"/><path d="M50 16h20"/>`),
  plate: S(`<circle cx="60" cy="62" r="34"/><circle ${G} cx="60" cy="62" r="20"/><path d="M14 34v22a6 6 0 0 0 6 6v30M14 34v14M20 34v14M106 34c-8 6-8 22 0 28v30"/>`),
  card: S(`<rect x="16" y="32" width="88" height="56" rx="10"/><path ${G} d="M16 50h88"/><path d="M28 74h22"/>`),
  moto: S(`<circle cx="30" cy="84" r="14"/><circle cx="92" cy="84" r="14"/><path d="M30 84l18-28h26l18 28M56 56l-6-14h-12"/><rect ${G} x="62" y="30" width="26" height="22" rx="4"/>`),
  map: S(`<path d="M18 30l26-10 32 10 26-10v70l-26 10-32-10-26 10z"/><path d="M44 20v70M76 30v70"/><circle ${G} cx="60" cy="50" r="9"/><path ${G} d="M60 59v12"/>`),
  box: S(`<path d="M18 48h84v40a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z"/><path d="M14 48h92"/><path ${G} d="M40 36c0-8 8-8 8-16M60 36c0-8 8-8 8-16M80 36c0-8 8-8 8-16"/>`),
  moon: S(`<path d="M76 20a40 40 0 1 0 26 60 32 32 0 0 1-26-60z"/><circle ${G} cx="34" cy="30" r="5"/>`),
  cal: S(`<rect x="16" y="24" width="88" height="76" rx="12"/><path d="M16 44h88M38 16v16M82 16v16"/><rect ${G} x="72" y="56" width="20" height="30" rx="4"/>`),
  phone: S(`<rect x="34" y="12" width="52" height="96" rx="12"/><path d="M52 96h16"/><rect ${G} x="44" y="28" width="32" height="20" rx="4"/><path d="M44 60h32M44 72h20"/>`),
  talk: S(`<path d="M18 26h56v36H40l-14 12V62h-8z"/><path ${G} d="M84 46h18v32h-8v12L80 78H54V70"/>`),
  fire: S(`<path d="M60 104c-22 0-34-14-34-32 0-20 18-26 18-48 14 8 20 20 18 32 6-4 8-10 8-16 14 10 24 22 24 34 0 18-12 30-34 30z"/><path ${G} d="M60 104c-8 0-12-6-12-12 0-8 10-12 12-22 8 8 12 14 12 22 0 6-4 12-12 12z"/>`),
  coin: S(`<circle cx="60" cy="60" r="40"/><path ${G} d="M72 44c-4-4-8-5-12-5-8 0-12 4-12 9 0 12 24 8 24 21 0 6-6 10-12 10-5 0-10-2-14-6M60 32v8M60 80v8"/>`),
  law: S(`<path d="M60 18v84M36 102h48M24 34h72"/><path ${G} d="M24 34l-12 30a12 12 0 0 0 24 0zM96 34l-12 30a12 12 0 0 0 24 0z"/>`),
  percent: S(`<circle cx="38" cy="38" r="12"/><circle cx="82" cy="82" r="12"/><path ${G} d="M90 28L30 92"/>`),
  cart: S(`<path d="M14 24h14l12 52h52l10-36H34"/><circle cx="46" cy="94" r="7"/><circle cx="84" cy="94" r="7"/><path ${G} d="M70 20v24M60 34l10 10 10-10"/>`),
  wallet: S(`<rect x="16" y="34" width="88" height="62" rx="10"/><path d="M28 34l50-18 8 18"/><rect ${G} x="72" y="54" width="32" height="22" rx="6"/><circle ${G} cx="84" cy="65" r="2"/>`),
  trend: S(`<path d="M16 100h88M16 100V18"/><path ${G} d="M26 82l20-22 16 12 30-36"/><path ${G} d="M78 36h14v14"/>`),
  chart: S(`<path d="M16 100h88"/><rect x="24" y="62" width="14" height="38" rx="3"/><rect x="48" y="44" width="14" height="56" rx="3"/><rect x="72" y="30" width="14" height="70" rx="3"/><path ${G} d="M22 40c20-6 40-16 74-28" stroke-dasharray="4 6"/>`),
  pay: S(`<rect x="14" y="30" width="92" height="60" rx="10"/><circle ${G} cx="60" cy="60" r="14"/><path ${G} d="M60 52v16M55 56h8a4 4 0 0 1 0 8h-6"/><path d="M28 46v28M92 46v28"/>`)
};

const THEME_KEY='cantinex-tema-v1';
const themeIcons={light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></svg>',dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1z"/></svg>'};
function applyTheme(theme,save=false){
  document.documentElement.dataset.theme=theme;
  const dark=theme==='dark';
  document.querySelectorAll('.theme-toggle').forEach(b=>{
    b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');b.title=dark?'Ativar tema claro':'Ativar tema escuro';
    b.querySelector('.theme-icon').innerHTML=themeIcons[dark?'light':'dark'];b.querySelector('.theme-label').textContent=dark?'Claro':'Escuro';
  });
  if(save)try{localStorage.setItem(THEME_KEY,theme)}catch(e){}
}
applyTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');
document.querySelectorAll('.theme-toggle').forEach(b=>b.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true)));

/* ---------- Estado de leitura ---------- */
const KEY='cantinex-lidos-v1', KEY_LAST='cantinex-ultimo-v1';
function loadSet(){try{const r=localStorage.getItem(KEY);return new Set(r?JSON.parse(r):[])}catch(e){return new Set()}}
let lidos=loadSet();
let ultimo=(()=>{try{return localStorage.getItem(KEY_LAST)}catch(e){return null}})();
function persist(){try{localStorage.setItem(KEY,JSON.stringify([...lidos]));if(ultimo)localStorage.setItem(KEY_LAST,ultimo)}catch(e){}}

const byId=id=>ART.find(a=>a.id===id);
const catName=id=>(CATS.find(c=>c.id===id)||{}).nome||'';
const shared=(a,b)=>a&&b?a.tags.filter(t=>b.tags.includes(t)).length:0;

/* ---------- Algoritmo de recomendação ---------- */
// Página inicial: prioriza não lidos, dá peso a temas parecidos com a última leitura e sorteia o resto.
function homePicks(n=3){
  const last=byId(ultimo);
  const scored=ART.map(a=>({a,s:(lidos.has(a.id)?0:10)+shared(a,last)*2+Math.random()*6}));
  return scored.sort((x,y)=>y.s-x.s).slice(0,n).map(x=>x.a);
}
// Dentro do artigo: temas em comum pesam mais; não lidos vêm antes.
function related(cur,n=3){
  return ART.filter(a=>a.id!==cur.id)
    .map(a=>({a,s:shared(a,cur)*4+(lidos.has(a.id)?0:3)+Math.random()}))
    .sort((x,y)=>y.s-x.s).slice(0,n).map(x=>x.a);
}

/* ---------- Render da página inicial ---------- */
// Resolve nomes do catálogo LOGOS ou objetos personalizados.
const logosForCard = a => {
  if (!Array.isArray(a.img)) return null;
  const entries = a.img.map(i => typeof i === 'string' ? LOGOS[i] : i).filter(Boolean);
  // Mantém o critério visual anterior: imagens locais têm prioridade.
  const local = entries.filter(i => i.url.startsWith('assets/') || i.url.startsWith('data:image/'));
  const picked = (local.length ? local : entries).slice(0, 2);
  return picked.length ? picked : null;
};

const thumbInner=a=>{const logos=logosForCard(a);return logos?`<div class="source-logos${logos.length>1?' multi':''}">${logos.map(i=>`<span class="source-logo"><img src="${i.url}" alt="${i.name}" loading="lazy" decoding="async" data-fallback="${i.fallback||''}"><span class="logo-fallback">${i.name}</span></span>`).join('')}</div>`:typeof a.img==='string'?`<img src="${a.img}" alt="">`:(ICON[a.icon]||ICON.plate);};
// Captura de erros também funciona para imagens criadas após a navegação.
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('.source-logo')){const fallback=i.dataset.fallback;delete i.dataset.fallback;if(fallback&&i.getAttribute('src')!==fallback){i.src=fallback}else{i.closest('.source-logo').classList.add('failed')}}},true);
const citeInline=c=>c.url?`<a class="source-inline" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.label}</a>`:`<span class="source-inline internal">${c.label}</span>`;
const sourceLead=a=>citeInline(a.leadSource);
const readTag='<span class="tag-read"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>Lido</span>';
function cardHTML(a,feat){
  return `<a class="card${feat?' feat':''}${lidos.has(a.id)?' read':''}" href="#${a.id}" data-id="${a.id}">
    ${readTag}
    <div class="thumb ${a.tint}">${thumbInner(a)}</div>
    <div class="body"><span class="cat">${catName(a.cat)}</span><h3>${a.title}</h3>${feat?`<p class="lead">${a.sub}</p>`:''}<span class="src">${a.src}</span></div>
  </a>`;
}
function soonHTML(s){
  return `<div class="card soon" aria-disabled="true"><div class="thumb">${ICON[s.icon]}</div>
    <div class="body"><span class="cat">${catName(s.cat)}</span><h3>${s.title}</h3><span class="soon-tag">Em produção</span></div></div>`;
}
function renderRec(){
  const picks=homePicks(3);
  document.getElementById('rec').innerHTML=picks.map(a=>cardHTML(a)).join('');
}
let filtro='todos';
function renderFilters(){
  const count=id=>id==='todos'?ART.length+SOON.length:ART.filter(a=>a.cat===id).length+SOON.filter(s=>s.cat===id).length;
  document.getElementById('filters').innerHTML=CATS.map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="${c.id===filtro}">${c.nome}<small>${count(c.id)}</small></button>`).join('');
}
function renderGrid(){
  const arts=ART.filter(a=>filtro==='todos'||a.cat===filtro);
  const soon=SOON.filter(s=>filtro==='todos'||s.cat===filtro);
  document.getElementById('grid').innerHTML=arts.map(a=>cardHTML(a)).join('')+soon.map(soonHTML).join('');
}
function renderProgress(){}
function refreshReadStates(){
  document.querySelectorAll('.card[data-id]').forEach(el=>el.classList.toggle('read',lidos.has(el.dataset.id)));
  renderProgress();
}
document.getElementById('filters').addEventListener('click',e=>{
  const b=e.target.closest('.chip');if(!b)return;
  filtro=b.dataset.cat;renderFilters();renderGrid();
});
document.getElementById('reset').addEventListener('click',()=>{
  lidos=new Set();ultimo=null;try{localStorage.removeItem(KEY);localStorage.removeItem(KEY_LAST)}catch(e){}
  renderRec();renderGrid();renderProgress();
});
document.getElementById('home-link')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});

/* ---------- Visualizações ---------- */
function fmt(v){return String(v).replace('.',',')+'%'}
function vizHTML(v){
  const h=v.title?`<h4>${v.title}</h4>`:'';
  const note=v.note?`<p class="viz-note">${v.note}</p>`:'';
  if(v.type==='bars') return `<div class="viz">${h}<div class="bars">${v.items.map(i=>`
    <div class="bar-row"><div class="lbl"><span>${i.l}</span><b class="${i.hl?'hl':''}">${i.txt||fmt(i.v)}</b></div>
    <div class="track"><div class="fill${i.gold?' gold':''}${i.dashed?' dashed':''}" data-w="${i.v}"></div></div></div>`).join('')}</div>${note}</div>`;
  if(v.type==='stats') return `<div class="viz">${h}<div class="stats">${v.items.map(i=>`<div class="stat"><div class="n">${i.n}</div><div class="l">${i.l}</div></div>`).join('')}</div>${note}</div>`;
  if(v.type==='waffle') return `<div class="viz">${h}<div class="waffle">${Array.from({length:v.total},(_,k)=>`<span class="${k<v.on?'':'off'}" style="transition-delay:${k*60}ms"></span>`).join('')}</div><p class="waffle-txt" style="margin:0">${v.txt}</p>${note}</div>`;
  if(v.type==='rank') return `<div class="viz">${h}<ol class="rank">${v.items.map(i=>`<li class="${i.hl?'hl':''}${i.m?' muted':''}"><span class="pos">${i.p}</span><span class="nm">${i.l}</span><span class="nt">${i.nt||''}</span></li>`).join('')}</ol>${note}</div>`;
  if(v.type==='split'){
    const cols=['#00104C','var(--track)','#BF9457'];
    return `<div class="viz">${h}<div class="split">${v.segs.map(s=>`<div class="s${s.c}" data-w="${s.v}">${s.v>=25?s.l.replace(/ \d+%$/,''):''}</div>`).join('')}</div>
    <div class="split-legend">${v.segs.map(s=>`<span><i style="background:${cols[s.c]}"></i>${/\d+%$/.test(s.l)?s.l:s.l+' '+s.v+'%'}</span>`).join('')}</div>${note}</div>`;
  }
  if(v.type==='week'){
    const d=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
    return `<div class="viz"><h4>Dias que concentram mais pedidos</h4><div class="week">${d.map((x,k)=>`<div class="${v.hl.includes(k)?'hl':''}">${x}</div>`).join('')}</div></div>`;
  }
  if(v.type==='table'){
    return `<div class="viz">${h}<div class="vtable-wrap"><table class="vtable"><thead><tr>${v.head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r=>`<tr>${r.map((c,k)=>k===0?`<th scope="row">${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${note}</div>`;
  }
  return '';
}
function animateViz(root){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    root.querySelectorAll('[data-w]').forEach(el=>el.style.width=el.dataset.w+'%');
    root.querySelectorAll('.waffle').forEach(el=>el.classList.add('go'));
  }));
}

/* ---------- Artigo ---------- */
function miniHTML(a){
  return `<a class="mini${lidos.has(a.id)?' read':''}" href="#${a.id}" data-inner="1"><div class="thumb ${a.tint}">${thumbInner(a)}</div><div><span class="cat">${catName(a.cat)}${lidos.has(a.id)?' (lido)':''}</span><b>${a.title}</b></div></a>`;
}
function renderArticle(a){
  const rel=related(a,4);
  const next=rel.find(x=>!lidos.has(x.id))||rel[0];
  const side=rel.filter(x=>x!==next).slice(0,3);
  document.getElementById('r-main').innerHTML=`
    <span class="r-cat">${catName(a.cat)}</span>
    <h1 id="r-title">${a.title}</h1>
    <p class="r-sub">${sourceLead(a)} ${a.sub}</p>
    ${a.viz.map(vizHTML).join('')}
    ${a.text.map((t,i)=>`${a.sectionHeadings?.[i]?`<h2 class="article-section">${a.sectionHeadings[i]}</h2>`:""}<p class="t">${a.paragraphSources[i]?.label=== ""?"":citeInline(a.paragraphSources[i]||{label:"Na prática,"})+" "}${t}</p>${a.paragraphLists?.[i]?`<ul class="article-list">${a.paragraphLists[i].map(item=>`<li>${item}</li>`).join("")}</ul>`:""}`).join('')}
    ${a.recs.length?`<div class="box"><div class="box-h">O que isso muda para o restaurante</div>
      <div class="box-b"><ul>${a.recs.map(r=>`<li>${r}</li>`).join('')}</ul><p class="who">Recomendações da equipe IBMEX.</p></div></div>`:""}
    <div class="fontes"><h5>Fontes</h5>${a.sourcesSummary?`<p>${a.sourcesSummary}</p>`:""}<ol>${a.fontes.map(f=>`<li>${f.url?`<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.n}</a>`:f.n}. <span>${f.d}</span></li>`).join('')}</ol></div>
    <div class="next"><h5>Próxima leitura</h5>${cardHTML(next).replace('<a class="card','<a data-inner="1" class="card')}</div>`;
  document.getElementById('r-side').innerHTML=`<h5>Leia também</h5>${side.map(miniHTML).join('')}`;
  animateViz(document.getElementById('r-main'));
}

/* ---------- Abrir e fechar com expansão suave ---------- */
const reader=document.getElementById('reader');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE='cubic-bezier(.2,.75,.15,1)', DUR=460;
let pendingOrigin=null, openedFromHome=false, currentId=null;

function ghostAnim(from,to,cb){
  const g=document.createElement('div');g.className='ghost';
  Object.assign(g.style,{top:from.top+'px',left:from.left+'px',width:from.width+'px',height:from.height+'px',borderRadius:from.r+'px',opacity:from.o??1});
  document.body.appendChild(g);g.getBoundingClientRect();
  g.style.transition=`top ${DUR}ms ${EASE},left ${DUR}ms ${EASE},width ${DUR}ms ${EASE},height ${DUR}ms ${EASE},border-radius ${DUR}ms ${EASE},opacity ${DUR}ms ease`;
  Object.assign(g.style,{top:to.top+'px',left:to.left+'px',width:to.width+'px',height:to.height+'px',borderRadius:to.r+'px',opacity:to.o??1});
  let done=false;const fin=()=>{if(done)return;done=true;cb(g)};
  g.addEventListener('transitionend',fin,{once:true});setTimeout(fin,DUR+80);
}
const full=()=>({top:0,left:0,width:innerWidth,height:innerHeight,r:0});
const rectOf=el=>{const r=el.getBoundingClientRect();return{top:r.top,left:r.left,width:r.width,height:r.height,r:22}};

function markRead(id){lidos.add(id);ultimo=id;persist()}

function openArticle(id,origin){
  const a=byId(id);if(!a)return;
  const wasOpen=reader.classList.contains('on');
  currentId=id;
  const show=()=>{
    renderArticle(a);markRead(id);
    reader.scrollTop=0;
    document.querySelectorAll('.r-content').forEach(el=>el.classList.add('enter'));
    reader.classList.add('on');document.documentElement.classList.add('locked');
    requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('.r-content').forEach(el=>el.classList.remove('enter'))));
    document.getElementById('back').focus({preventScroll:true});
  };
  if(wasOpen){ // troca de artigo dentro da leitura
    const m=document.querySelectorAll('.r-content');m.forEach(el=>el.classList.add('enter'));
    setTimeout(()=>{renderArticle(a);markRead(id);reader.scrollTop=0;requestAnimationFrame(()=>m.forEach(el=>el.classList.remove('enter')))},reduce?0:220);
    return;
  }
  if(origin&&!reduce){ghostAnim(rectOf(origin),full(),g=>{show();g.style.transition='opacity .25s ease';g.style.opacity=0;setTimeout(()=>g.remove(),260)})}
  else show();
}
function closeArticle(){
  if(!reader.classList.contains('on'))return;
  const id=currentId;currentId=null;
  refreshReadStates();
  const target=[...document.querySelectorAll(`main .card[data-id="${id}"]`)].find(el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
  const hide=()=>{reader.classList.remove('on');document.documentElement.classList.remove('locked')};
  if(target&&!reduce){
    ghostAnim(full(),{...rectOf(target),o:.0},g=>g.remove());
    hide();
  } else hide();
  if(target) target.focus({preventScroll:true});
}

/* Navegação: cada artigo tem um endereço (#nome), então o botão voltar do celular funciona. */
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');if(!link)return;
  const id=link.getAttribute('href').slice(1);if(!byId(id))return;
  if(link.dataset.inner){e.preventDefault();location.replace('#'+id);return}
  pendingOrigin=link;openedFromHome=true;
});
function route(){
  const id=location.hash.slice(1);
  if(byId(id)){openArticle(id,pendingOrigin);pendingOrigin=null}
  else closeArticle();
}
addEventListener('hashchange',route);
document.getElementById('back').addEventListener('click',()=>{
  if(openedFromHome){openedFromHome=false;history.back()} else location.replace('#');
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&reader.classList.contains('on'))document.getElementById('back').click()});

/* ---------- Início ---------- */
renderRec();renderFilters();renderGrid();renderProgress();
if(byId(location.hash.slice(1)))route();
