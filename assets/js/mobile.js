/* WEB3HUB · mobile helpers (phones only; nothing here runs visibly on desktop).
   "Read more": long paragraphs listed in CLAMP are clamped to a few lines by
   mobile.css (.m-clamp) and get a toggle. Both labels are real text nodes, so
   the i18n engine translates them like any other string. */
(function(){
  var CLAMP=[['.soul-desc',4],['.proj-intro-copy .lede',5],['.eco-cta-body',4]];
  var uid=0;
  function arm(el,lines){
    if(el.dataset.mClamp)return;
    el.dataset.mClamp='1';
    el.classList.add('m-clamp');
    el.style.setProperty('--lines',lines);
    if(!el.id)el.id='m-clamp-'+(++uid);
    var b=document.createElement('button');
    b.type='button';b.className='m-more';
    b.setAttribute('aria-expanded','false');
    b.setAttribute('aria-controls',el.id);
    b.innerHTML='<span class="m-more__open">Read more</span><span class="m-more__close">Show less</span>';
    b.addEventListener('click',function(){
      var open=el.classList.toggle('is-open');
      b.setAttribute('aria-expanded',String(open));
    });
    el.insertAdjacentElement('afterend',b);
  }
  function init(){
    CLAMP.forEach(function(c){
      document.querySelectorAll(c[0]).forEach(function(el){arm(el,c[1]);});
    });
    refresh();
  }
  /* hide the toggle where the text already fits */
  function fitSeg(){
    document.querySelectorAll('.res-seg').forEach(function(seg){
      seg.classList.add('is-fit');
      seg.classList.toggle('is-fit',seg.scrollWidth<=seg.clientWidth+1);
    });
  }
  function refresh(){
    fitSeg();
    document.querySelectorAll('.m-clamp').forEach(function(el){
      var b=el.nextElementSibling;if(!b||!b.classList.contains('m-more'))return;
      if(el.classList.contains('is-open')){b.hidden=false;return;}
      b.hidden=!(el.scrollHeight>el.clientHeight+2);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  /* a clamp inside a hidden view measures 0: re-check whenever it gets a size */
  if('ResizeObserver' in window){
    var ro=new ResizeObserver(refresh);
    var obs=function(){document.querySelectorAll('.m-clamp, .res-seg').forEach(function(el){ro.observe(el);});};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',obs);else obs();
  }
  window.addEventListener('resize',refresh,{passive:true});
  window.addEventListener('load',refresh);
  document.addEventListener('click',function(e){if(e.target.closest('#langToggle'))setTimeout(refresh,50);});
  window.addEventListener('hashchange',function(){setTimeout(refresh,60);});
})();
