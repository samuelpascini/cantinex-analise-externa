// Entrada animada da Análise de Mercado.
// 1) Numera os cards (--i) para que surjam em sequência, inclusive quando a grade é redesenhada pelos filtros.
// 2) Mostra cada logo só depois de carregada, para não aparecer a imagem "pela metade".
(function(){
  var marcar=function(img){img.classList.add('ok')};
  document.addEventListener('load',function(e){var t=e.target;if(t.tagName==='IMG')marcar(t)},true);
  document.addEventListener('error',function(e){var t=e.target;if(t.tagName==='IMG')marcar(t)},true);
  function numerar(box){
    if(!box)return;
    var cards=box.querySelectorAll(':scope > .card');
    for(var i=0;i<cards.length;i++)cards[i].style.setProperty('--i',Math.min(i,10));
    box.querySelectorAll('img').forEach(function(img){if(img.complete&&img.naturalWidth)marcar(img)});
  }
  function iniciar(){
    ['rec','grid'].forEach(function(id){
      var box=document.getElementById(id);if(!box)return;
      numerar(box);
      new MutationObserver(function(){numerar(box)}).observe(box,{childList:true});
    });
    // segurança: se alguma imagem não disparar o evento, aparece mesmo assim
    setTimeout(function(){document.querySelectorAll('.source-logo img').forEach(marcar)},2500);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
