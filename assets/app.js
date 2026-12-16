(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('nav');
  if(b)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.ddb').forEach(function(x){x.addEventListener('click',function(e){e.stopPropagation();var d=x.parentNode,o=!d.classList.contains('open');document.querySelectorAll('.dd.open').forEach(function(k){k.classList.remove('open');k.firstChild.setAttribute('aria-expanded','false')});if(o){d.classList.add('open');x.setAttribute('aria-expanded','true')}})});
  document.addEventListener('click',function(){document.querySelectorAll('.dd.open').forEach(function(k){k.classList.remove('open');k.firstChild.setAttribute('aria-expanded','false')})});
  window.$=function(i){return document.getElementById(i)};
  window.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  window.fmt=function(n){return Number(n).toLocaleString('en-IN')};
  window.pager=function(el,total,page,size,go){
    var pages=Math.ceil(total/size);el.innerHTML='';if(pages<=1)return;
    var set=[];for(var i=1;i<=pages;i++)if(i==1||i==pages||Math.abs(i-page)<=2)set.push(i);
    var last=0;set.forEach(function(p){
      if(p-last>1){var s=document.createElement('span');s.textContent='…';el.appendChild(s)}
      var x=document.createElement('button');x.type='button';x.textContent=p;if(p==page)x.setAttribute('aria-current','page');
      x.addEventListener('click',function(){go(p)});el.appendChild(x);last=p});
  };
})();
/* theme, header, reveal, back-to-top, counters */
(function(){
  var root=document.documentElement,tb=document.getElementById('tbtn');
  if(tb)tb.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('avmc-theme',n)}catch(e){}});
  var top=document.querySelector('.top'),tt=document.getElementById('totop');
  function sc(){var y=window.scrollY||0;if(top)top.classList.toggle('scrolled',y>8);if(tt)tt.classList.toggle('show',y>600)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  if(tt)tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}
  else els.forEach(function(e){e.classList.add('in')});
  window.countUp=function(el,to,suffix){
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=fmt(to)+(suffix||'');return}
    var t0=null,d=900;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(to*e))+(suffix||'');if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)};
})();
