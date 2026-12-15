// Projeto Cantinex | Análise de Público-Alvo — interações da página.
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=$('#hero'),menu=$('#menu'),mbtn=$('#mbtn'),tip=$('#tip');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* tema: mesma chave e mesmo controle do site de Análise de Mercado */
const THEME_KEY='cantinex-tema-v1';
const themeIcons={light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></svg>',dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1z"/></svg>'};
function applyTheme(theme,save=false){
  document.documentElement.dataset.theme=theme;const dark=theme==='dark';
  $$('.theme-toggle').forEach(b=>{b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');b.title=dark?'Ativar tema claro':'Ativar tema escuro';$('.theme-icon',b).innerHTML=themeIcons[dark?'light':'dark'];$('.theme-label',b).textContent=dark?'Claro':'Escuro'});
  if(save)try{localStorage.setItem(THEME_KEY,theme)}catch(e){}
}
applyTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');
$$('.theme-toggle').forEach(b=>b.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true)));

/* linhas onduladas de fundo */
function waves(svg){const w=1200,h=800;let d='';for(let k=0;k<26;k++){const y0=k*34-60;let p=`M0 ${y0}`;for(let x=0;x<=w;x+=60){const y=y0+Math.sin(x/170+k*.45)*26+Math.sin(x/53+k)*6;p+=` L${x} ${y.toFixed(1)}`}d+=`<path d="${p}"/>`}svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('preserveAspectRatio','none');svg.innerHTML=`<g fill="none" stroke="currentColor" stroke-width="1">${d}</g>`}
$$('.lines').forEach(waves);

/* fatores de escolha (página 17 do PDF) */
const F=[
 ['Limpeza','32.4%',32.4,'var(--blue)','É o fator mais citado. Higiene também aparece em primeiro lugar em pesquisas do Sebrae/PR e da Unicamp de 2025. Para o Cantin, significa tornar a limpeza visível: salão, banheiro, cozinha e acabamentos do novo ponto.'],
 ['Cordialidade','17%',17,'var(--navy)','O atendimento é o segundo fator. É um ponto forte do Cantin, segundo o kick-off: relacionamento próximo e clientes chamados pelo nome.'],
 ['Ambiente','12.4%',12.4,'var(--gold)','Conforto e aparência do salão. O ponto maior permite trabalhar melhor esse fator.'],
 ['Comida saborosa','10.3%',10.3,'var(--gold-2)','O sabor é esperado de qualquer restaurante. Sozinho, pesa menos na escolha do que higiene e atendimento, embora seja o que faz o cliente voltar.'],
 ['Preço','7.2%',7.2,'var(--muted)','O preço raramente é o fator decisivo, mas funciona como filtro: o cliente descarta o que não cabe no bolso e, entre o que cabe, escolhe por outros motivos. No delivery, o preço sobe para o 4º lugar (Sebrae/PR, 2025).'],
 ['Outros','20.7%',20.7,'var(--line)','Reúne os demais fatores citados na pesquisa.']];
{const C=2*Math.PI*70;let acc=0;$('#donut').innerHTML=F.map(([l,v,p,c],i)=>{const len=p/100*C;const s=`<circle r="70" cx="100" cy="100" stroke="${c}" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-acc).toFixed(2)}" transform="rotate(-90 100 100)" tabindex="0" data-k="${i}" data-tt="${esc(l+' · '+v)}" data-tip="${esc(F[i][4])}"></circle>`;acc+=len;return s}).join('');
 $('#leg').innerHTML=F.map(([l,v,p,c,t],i)=>`<li tabindex="0" data-k="${i}" data-tt="${esc(l+' · '+v)}" data-tip="${esc(t)}"><i style="background:${c}"></i>${esc(l)}<b>${esc(v)}</b></li>`).join('');}

/* calendário (página 21 do PDF) */
const D=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const rows=[['Presencial (vale)',[25,50,100,100,25,'–','–']],['Delivery',[50,50,50,50,100,100,75]],['Cantin da Mari',['','','',100,100,'teste','teste'],'c']];
const lv={0:'fraca',25:'entre fraca e média',50:'média',75:'entre média e forte',100:'forte'};
const why={
 'Presencial (vale)':['Segunda tem menor volume: com o trabalho híbrido, menos gente vai ao escritório.','Terça já tem mais gente nos escritórios.','Quarta é o pico nacional: concentrou 21,54% do consumo com vale-refeição (Pluxee/Abrasel, 2025).','Quinta é, com a quarta, o dia de escritório cheio: 65% das reservas de mesa em escritórios caem na quarta e na quinta.','Sexta tem menor volume pelo trabalho híbrido, mas o maior ticket da semana (R$ 44,99).','O consumo com vale-refeição se concentra nos dias úteis; a pesquisa não traz leitura para o sábado.','O consumo com vale-refeição se concentra nos dias úteis; a pesquisa não traz leitura para o domingo.'],
 'Delivery':['No começo da semana, o delivery tem movimento médio.','Movimento médio no delivery.','Movimento médio no delivery.','Movimento médio no delivery.','Sexta e sábado concentram mais pedidos no Sudeste; de sexta a domingo, são cerca de 37% mais pedidos que nos outros dias (iFood).','Sábado é, com a sexta, o dia mais forte do delivery no Sudeste.','Domingo segue forte, um pouco abaixo de sexta e sábado.'],
 'Cantin da Mari':['A cliente não apontou a segunda como dia forte no kick-off.','A cliente não apontou a terça como dia forte no kick-off.','Quarta é percebida como fraca pela cliente. Isso vai contra o padrão do mercado, em que quarta é o pico, e cai justamente no dia do tropeiro, o prato preferido de BH. Hipótese: o problema é o público do entorno nesse dia, e não o prato. Medir antes de mudar o cardápio.','Quinta é percebida pela cliente como um dos dias mais movimentados.','Sexta é percebida pela cliente como um dos dias mais movimentados.','Abertura no sábado em estudo: ainda é um teste, condicionado à capacidade da equipe e à demanda.','Abertura no domingo em estudo: ainda é um teste. No mercado, o gatilho para comer fora no domingo é o encontro de família.']};
const cell=v=>typeof v==='number'?`<i class="dot" style="--f:${v}%" aria-hidden="true"></i><span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${lv[v]}</span>`:esc(v);
$('#cal').innerHTML=`<thead><tr><th></th>${D.map((d,i)=>`<th><button data-day="${i}" aria-pressed="false">${d}</button></th>`).join('')}</tr></thead><tbody>${rows.map(([n,v,c])=>`<tr class="${c||''}"><td>${n}</td>${v.map((x,i)=>`<td tabindex="0" data-tt="${esc(D[i]+' · '+n+(typeof x==='number'?': '+lv[x]:x==='teste'?': em teste':''))}" data-tip="${esc(why[n][i])}">${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody>`;
const daySum=['Segunda: dia mais fraco no presencial, por causa do trabalho híbrido; delivery médio.','Terça: presencial e delivery em nível médio.','Quarta: pico do almoço presencial no mercado. No Cantin, é percebida como fraca e é o dia do tropeiro, por isso vale medir antes de mudar o cardápio.','Quinta: dia forte no presencial e um dos dias mais movimentados do Cantin.','Sexta: menor volume no presencial, mas maior ticket; forte no delivery e no Cantin.','Sábado: forte no delivery. No Cantin, em teste; metade dos vizinhos funciona no almoço de sábado.','Domingo: delivery forte, em clima de família. No Cantin, em teste.'];
$('#cal').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(!b)return;const i=+b.dataset.day,was=b.getAttribute('aria-pressed')==='true';$$('#cal [aria-pressed]').forEach(x=>x.setAttribute('aria-pressed','false'));$$('#cal .hl').forEach(x=>x.classList.remove('hl'));const box=$('#daybox');if(was){box.innerHTML='<b>Escolha um dia</b>Toque no nome de um dia para destacá-lo e ler o resumo.';return}b.setAttribute('aria-pressed','true');$$('#cal tr').forEach(r=>r.cells[i+1]?.classList.add('hl'));const [t,...r]=daySum[i].split(': ');box.innerHTML=`<b>${esc(t)}</b>${esc(r.join(': '))}`});

/* indicadores: cada número abre a explicação */
let fid=0;
$$('.fig').forEach(f=>{const more=$('.more',f);if(!more)return;const id='fx'+(++fid);more.id=id;
  const b=document.createElement('button');b.className='fb';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',id);
  [...f.childNodes].filter(n=>n!==more).forEach(n=>b.append(n));
  const cue=document.createElement('span');cue.className='more-cue';cue.textContent='O que significa';b.append(cue);
  f.prepend(b);b.addEventListener('click',()=>{const o=!f.classList.contains('open');f.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));cue.textContent=o?'Fechar':'O que significa'})});

/* legenda flutuante nos gráficos */
let pinned=null;
function place(el){const r=el.getBoundingClientRect(),t=tip.getBoundingClientRect(),m=12;let x=r.left+r.width/2-t.width/2;x=Math.max(m,Math.min(x,innerWidth-t.width-m));let y=r.top-t.height-10;if(y<(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||56)+8)y=r.bottom+10;tip.style.left=x+'px';tip.style.top=y+'px'}
function show(el){$$('[data-tip].on').forEach(x=>x!==el&&x.classList.remove('on'));const k=el.dataset.k;if(k!=null)$$(`[data-k="${k}"]`).forEach(x=>x.classList.add('on'));el.classList.add('on');tip.innerHTML=`<strong>${esc(el.dataset.tt||'')}</strong>${esc(el.dataset.tip)}`;tip.classList.add('on');place(el)}
function hide(){tip.classList.remove('on');$$('[data-tip].on').forEach(x=>x.classList.remove('on'));pinned=null}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||pinned)return;const el=e.target.closest('[data-tip]');if(el)show(el)});
document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse'||pinned)return;const el=e.target.closest('[data-tip]');if(el&&!el.contains(e.relatedTarget))hide()});
document.addEventListener('click',e=>{const el=e.target.closest('[data-tip]');if(el){if(pinned===el){hide();return}show(el);pinned=el;return}if(pinned&&!e.target.closest('#tip'))hide()});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(el)show(el)});
document.addEventListener('focusout',e=>{if(e.target.closest('[data-tip]'))hide()});
addEventListener('scroll',()=>{if(tip.classList.contains('on'))hide()},{passive:true});
document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(el);pinned=el}});

/* animações ao rolar */
function fill(el){const go=b=>{const m=+b.dataset.max;$$('i[data-v]',b).forEach(i=>i.style.width=(+i.dataset.v/m*100)+'%')};$$('[data-seg] div',el).forEach(d=>d.style.width=d.dataset.w+'%');$$('[data-bars]',el).forEach(go);if(el.matches('[data-bars]'))go(el)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');fill(e.target);io.unobserve(e.target)}}),{threshold:.15});
function arm(v){$$('.rv',v).forEach(el=>{if(reduce){el.classList.add('in');fill(el)}else io.observe(el)})}

/* menu de tópicos: ir direto ao tópico, sem parar nos intermediários */
let lockUntil=0;
function setAct(a,instant){const nav=a.parentNode;$$('a',nav).forEach(x=>x.classList.toggle('act',x===a));
  if(nav.scrollWidth>nav.clientWidth+2){nav.scrollTo({left:a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:instant||reduce?'auto':'smooth'})}}
const spy=new IntersectionObserver(es=>{if(Date.now()<lockUntil)return;es.forEach(e=>{if(e.isIntersecting){const a=$(`.side a[href="#${e.target.id}"]`);if(a)setAct(a)}})},{rootMargin:'-35% 0px -60% 0px'});
$$('.ch').forEach(c=>spy.observe(c));
$$('.side a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=$(a.getAttribute('href'));if(!t)return;
  hide();setAct(a);lockUntil=Date.now()+3000;
  const y=Math.max(0,Math.min(t.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||80),document.documentElement.scrollHeight-innerHeight));
  lockY=Math.round(y);window.scrollTo({top:y,behavior:reduce?'auto':'smooth'})}));
let lockY=null;
addEventListener('scroll',()=>{if(lockY!=null&&Math.abs(scrollY-lockY)<3){lockY=null;setTimeout(()=>{lockUntil=0},150)}},{passive:true});

/* navegação entre a abertura e as seções */
let cur='home',busy=false;
const T=ms=>reduce?0:ms;
function showView(id,animate){
  $$('.view').forEach(v=>v.classList.toggle('on',v.id===id));
  const band=$('#'+id+' .band');
  hero.classList.add('gone');window.scrollTo(0,0);band.classList.remove('short');
  if(animate&&!reduce)requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>band.classList.add('short'),250)));else band.classList.add('short');
  arm($('#'+id));cur=id;const first=$('#'+id+' .side a');if(first)setAct(first,true);
}
function fadeOut(cb){const v=$('#'+cur);v.style.transition='opacity .45s';v.style.opacity=0;setTimeout(()=>{v.style.opacity='';cb()},T(450))}
function resetHero(){hero.classList.remove('pick','pick-l','pick-r','gone');$$('.view').forEach(v=>v.classList.remove('on'));cur='home';window.scrollTo(0,0)}
function open(id){
  closeAbout();hide();if(busy||id===cur){closeMenu();return}closeMenu();busy=true;
  const go=()=>{hero.classList.add('pick',id==='consumidores'?'pick-l':'pick-r');setTimeout(()=>{showView(id,true);busy=false;history.replaceState(null,'','#'+id)},T(900))};
  if(cur!=='home')fadeOut(()=>{resetHero();setTimeout(go,T(500))});else go();
}
function home(){closeAbout();closeMenu();hide();if(cur==='home'||busy)return;fadeOut(()=>{resetHero();history.replaceState(null,'',location.pathname+location.search)})}
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){e.preventDefault();open(o.dataset.open);return}const h=e.target.closest('[data-home]');if(h){e.preventDefault();home()}});


/* página "Sobre a pesquisa": abre por cima e devolve a leitura ao mesmo ponto */
let aboutFrom=null,aboutY=0;
function openAbout(k){const p=$('#about-'+k);if(!p)return;hide();closeMenu();aboutFrom=document.activeElement;aboutY=scrollY;p.scrollTop=0;p.inert=false;p.classList.add('open');setTimeout(()=>$('[data-close]',p).focus({preventScroll:true}),50)}
function closeAbout(){const p=$('.about.open');if(!p)return;p.classList.remove('open');p.inert=true;if(aboutFrom&&aboutFrom.focus)aboutFrom.focus({preventScroll:true});aboutFrom=null;if(Math.abs(scrollY-aboutY)>2)window.scrollTo(0,aboutY)}
document.addEventListener('click',e=>{const c=e.target.closest('[data-about-cur]');if(c){e.preventDefault();openAbout(cur==='home'?'consumidores':cur);return}const o=e.target.closest('[data-about]');if(o){openAbout(o.dataset.about);return}if(e.target.closest('[data-close]'))closeAbout()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeAbout()});

/* menu sobreposto */
function closeMenu(){menu.classList.remove('open');menu.inert=true;mbtn.setAttribute('aria-expanded','false')}
mbtn.addEventListener('click',()=>{hide();const o=!menu.classList.contains('open');menu.classList.toggle('open',o);menu.inert=!o;mbtn.setAttribute('aria-expanded',String(o));if(o)$('a',menu).focus()});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();hide()}});

/* rótulos das tabelas empilhadas no celular */
$$('.stack table').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.tBodies[0].rows].forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]||''))});

/* abre direto pelo endereço (#consumidores ou #motivacoes) */
const h=location.hash.slice(1);if(h==='consumidores'||h==='motivacoes'){hero.classList.add('pick',h==='consumidores'?'pick-l':'pick-r');showView(h,false)}
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k==='consumidores'||k==='motivacoes')open(k)});
}
