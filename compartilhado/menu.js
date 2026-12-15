// Menu do site, comum a todas as páginas.
// Uso: <script src="(caminho)/compartilhado/menu.js" data-raiz="../" data-atual="mercado"></script>
// - data-raiz: caminho da página até a raiz do site ("" na raiz, "../" dentro de uma análise)
// - data-atual: "inicio", "mercado" ou "publico-alvo"
// Carregue este arquivo antes dos scripts da página: o botão de tema (.theme-toggle) é criado aqui
// e o script de cada página aplica o tema e liga o clique, com a chave cantinex-tema-v1.
// Para adicionar uma análise, inclua um item em PAGINAS.
(function(){
  var me=document.currentScript;
  var raiz=me.getAttribute('data-raiz')||'';
  var atual=me.getAttribute('data-atual')||'';
  var PAGINAS=[
    ['inicio','Início',raiz||'./'],
    ['mercado','Análise de Mercado',raiz+'mercado/'],
    ['publico-alvo','Público-Alvo',raiz+'publico-alvo/']
  ];
  var btn=document.getElementById('mbtn');
  if(!btn)return;
  btn.setAttribute('aria-controls','pmenu');
  btn.setAttribute('aria-expanded','false');

  var nav=document.createElement('nav');
  nav.className='pmenu';nav.id='pmenu';nav.setAttribute('aria-label','Menu do site');nav.inert=true;
  var html='<svg class="pmenu-lines" aria-hidden="true"></svg><p class="pmenu-eb">Projeto Cantinex · Análise Externa</p>';
  PAGINAS.forEach(function(p){
    html+='<a href="'+p[2]+'" data-pagina="'+p[0]+'"'+(p[0]===atual?' aria-current="page"':'')+'>'+p[1]+'</a>';
  });
  html+='<div class="pmenu-theme"><span>Aparência</span><button type="button" class="theme-toggle" aria-label="Ativar tema escuro" aria-pressed="false"><span class="theme-icon" aria-hidden="true"></span><span class="theme-label">Escuro</span></button></div>';
  nav.innerHTML=html;
  document.body.appendChild(nav);

  // linhas onduladas de fundo
  var svg=nav.querySelector('.pmenu-lines'),w=1200,h=800,d='';
  for(var k=0;k<26;k++){var y0=k*34-60,p='M0 '+y0;for(var x=0;x<=w;x+=60){var y=y0+Math.sin(x/170+k*.45)*26+Math.sin(x/53+k)*6;p+=' L'+x+' '+y.toFixed(1)}d+='<path d="'+p+'"/>'}
  svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('preserveAspectRatio','none');
  svg.innerHTML='<g fill="none" stroke="currentColor" stroke-width="1">'+d+'</g>';

  var header=btn.closest('header');
  function abrir(){
    if(header)nav.style.top=Math.max(0,header.getBoundingClientRect().bottom)+'px';
    nav.inert=false;nav.classList.add('open');btn.setAttribute('aria-expanded','true');
    var a=nav.querySelector('a');if(a)a.focus({preventScroll:true});
  }
  function fechar(){
    if(!nav.classList.contains('open'))return;
    nav.classList.remove('open');nav.inert=true;btn.setAttribute('aria-expanded','false');
  }
  btn.addEventListener('click',function(){nav.classList.contains('open')?fechar():abrir()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')fechar()});
  addEventListener('resize',function(){if(nav.classList.contains('open')&&header)nav.style.top=Math.max(0,header.getBoundingClientRect().bottom)+'px'});

  // troca de página com transição: a página atual sai deslizando para a direita e a próxima,
  // avisada por sessionStorage (ver o script no <head> de cada página), entra pela esquerda
  var semMovimento=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ir(href){
    if(semMovimento){location.href=href;return}
    try{sessionStorage.setItem('cx-entrada','1')}catch(e){}
    document.documentElement.classList.add('cx-saindo');
    setTimeout(function(){location.href=href},320);
  }
  // remove a marca de entrada quando a animação termina
  if(document.documentElement.classList.contains('cx-entrando'))setTimeout(function(){document.documentElement.classList.remove('cx-entrando')},700);
  // a logo do cabeçalho também troca de página com a transição
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.brand[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    if(a.href.split('#')[0]===location.href.split('#')[0])return;
    e.preventDefault();ir(a.href);
  });
  addEventListener('pageshow',function(){document.documentElement.classList.remove('cx-saindo');fechar()});

  // o item da página atual volta ao começo dela, sem recarregar
  nav.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    e.preventDefault();e.stopPropagation();
    if(a.getAttribute('data-pagina')===atual){
      fechar();
      if(typeof window.cantinexInicioDaPagina==='function')window.cantinexInicioDaPagina();
      else window.scrollTo({top:0,behavior:'smooth'});
    }else ir(a.href);
  });

  window.CantinexMenu={abrir:abrir,fechar:fechar,ir:ir};
})();
