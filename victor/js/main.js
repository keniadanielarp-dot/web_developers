(function(){
 var d=document;d.documentElement.classList.add('js');
 var secs=d.querySelectorAll('main .panel:not(.hero)');
 secs.forEach(function(s){s.classList.add('reveal');
  s.querySelectorAll('.proj,.skills>div,.values>div').forEach(function(el,i){el.classList.add('item');el.style.setProperty('--i',i)});});
 if(!('IntersectionObserver' in window)){secs.forEach(function(s){s.classList.add('in')});return;}
 var show=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');show.unobserve(e.target)}})},{threshold:.12});
 secs.forEach(function(s){show.observe(s)});
 var links={};d.querySelectorAll('nav a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
 var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].removeAttribute('aria-current')});var a=links[e.target.id];if(a)a.setAttribute('aria-current','true')}})},{rootMargin:'-40% 0px -55% 0px'});
 d.querySelectorAll('main section[id]').forEach(function(s){spy.observe(s)});
})();

(function(){
 var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('.slider').forEach(function(s,idx){
  var imgs=s.querySelectorAll('.slide'),dots=s.querySelectorAll('.dots button'),i=0,t=null;
  function go(n){i=(n+imgs.length)%imgs.length;imgs.forEach(function(el,k){el.classList.toggle('on',k===i)});dots.forEach(function(el,k){el.classList.toggle('on',k===i)})}
  function stop(){if(t){clearInterval(t);t=null}}
  function start(){if(calm)return;stop();t=setInterval(function(){go(i+1)},4500+idx*700)}
  dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);start()})});
  s.addEventListener('mouseenter',stop);s.addEventListener('mouseleave',start);
  start();
 });
})();

(function(){
 document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){var m=document.getElementById(b.dataset.open);if(m&&m.showModal)m.showModal()})});
 document.querySelectorAll('dialog').forEach(function(m){
  m.addEventListener('click',function(e){if(e.target===m)m.close()});
  m.querySelectorAll('[data-close]').forEach(function(x){x.addEventListener('click',function(){m.close()})});
 });
 var f=document.getElementById('form-contacto');if(!f)return;
 var reglas={
  nombre:function(v){return v.trim().length>=3?'':'Escribe tu nombre (mínimo 3 caracteres).'},
  correo:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'':'Escribe un correo válido, por ejemplo nombre@correo.com.'},
  mensaje:function(v){return v.trim().length>=10?'':'El mensaje debe tener al menos 10 caracteres.'}
 };
 var campos=f.querySelectorAll('input,textarea');
 function revisar(el){var m=reglas[el.name](el.value);document.getElementById('e-'+el.name).textContent=m;el.setAttribute('aria-invalid',m?'true':'false');return !m}
 campos.forEach(function(el){
  el.addEventListener('blur',function(){revisar(el)});
  el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true')revisar(el)});
 });
 f.addEventListener('submit',function(ev){
  ev.preventDefault();
  var ok=true,primero=null,estado=document.getElementById('form-estado');
  campos.forEach(function(el){if(!revisar(el)){ok=false;if(!primero)primero=el}});
  if(!ok){estado.textContent='Revisa los campos marcados.';primero.focus();return}
  var asunto=encodeURIComponent('Mensaje desde tu portafolio: '+f.nombre.value.trim());
  var cuerpo=encodeURIComponent(f.mensaje.value.trim()+'\n\n'+f.nombre.value.trim()+'\n'+f.correo.value.trim());
  estado.textContent='Gracias. Se abrirá tu aplicación de correo para enviar el mensaje.';
  window.location.href='mailto:fabian_gomez2@live.com.mx?subject='+asunto+'&body='+cuerpo;
  f.reset();
 });
})();
