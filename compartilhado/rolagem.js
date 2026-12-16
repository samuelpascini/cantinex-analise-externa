// Rolagem levemente desacelerada para a roda do mouse, quase imperceptível.
// - Vale só para a roda do mouse no computador: toque, trackpad, teclado e barra de rolagem continuam nativos.
// - Não interfere em áreas com rolagem própria (leitor de artigos, "Sobre a pesquisa", menu, tabelas).
// - Desligada para quem prefere menos movimento no sistema.
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!matchMedia('(hover: hover) and (pointer: fine)').matches)return;

  var VELOCIDADE=0.85;   // fração da distância de cada giro da roda (1 = igual ao normal)
  var SUAVIDADE=0.14;    // quanto do caminho restante percorre a cada quadro
  var alvo=window.scrollY,animando=false,ultimo=window.scrollY;

  function maximo(){return document.documentElement.scrollHeight-window.innerHeight}
  function rolaSozinho(el,dy){
    // procura um elemento com rolagem própria entre o alvo do evento e a página
    for(;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
      var st=getComputedStyle(el),oy=st.overflowY;
      if((oy==='auto'||oy==='scroll')&&el.scrollHeight>el.clientHeight+1){
        if(dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;
        if(dy<0&&el.scrollTop>0)return true;
      }
      if(st.position==='fixed')return true; // camadas sobrepostas cuidam da própria rolagem
    }
    return false;
  }
  function passo(){
    var atual=window.scrollY;
    if(Math.abs(atual-ultimo)>2){alvo=atual;animando=false;return} // outra rolagem assumiu (link, teclado, script)
    var d=alvo-atual;
    if(Math.abs(d)<0.5){window.scrollTo(0,alvo);ultimo=alvo;animando=false;return}
    var novo=atual+d*SUAVIDADE;
    window.scrollTo(0,novo);ultimo=window.scrollY;
    requestAnimationFrame(passo);
  }
  addEventListener('wheel',function(e){
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    var dy=e.deltaMode===1?e.deltaY*40:e.deltaMode===2?e.deltaY*window.innerHeight:e.deltaY;
    if(Math.abs(dy)<40)return; // trackpad: deixa o movimento nativo
    var h=document.documentElement;
    if(getComputedStyle(h).overflowY==='hidden'||getComputedStyle(document.body).overflowY==='hidden')return;
    if(rolaSozinho(e.target,dy))return;
    e.preventDefault();
    if(!animando){alvo=window.scrollY;ultimo=window.scrollY}
    alvo=Math.max(0,Math.min(maximo(),alvo+dy*VELOCIDADE));
    if(!animando){animando=true;requestAnimationFrame(passo)}
  },{passive:false});
})();
