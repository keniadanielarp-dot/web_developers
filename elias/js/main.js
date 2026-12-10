(function(){
 var links={};
 document.querySelectorAll('nav a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
 if(!('IntersectionObserver' in window))return;
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;
  Object.keys(links).forEach(function(k){links[k].removeAttribute('aria-current')});
  var a=links[e.target.id];if(a)a.setAttribute('aria-current','true');
 })},{rootMargin:'-40% 0px -55% 0px'});
 document.querySelectorAll('main section[id]').forEach(function(s){spy.observe(s)});
})();
