/* ==================================================
   BLOQUE: MENÚ MÓVIL
   ================================================== */
const nav_toggle = document.getElementById("nav_toggle");
const nav_menu = document.getElementById("nav_menu");

function toggle_menu() {
  const is_open = nav_menu.classList.toggle("is_open");
  nav_toggle.setAttribute("aria-expanded", is_open);
}

function close_menu() {
  nav_menu.classList.remove("is_open");
  nav_toggle.setAttribute("aria-expanded", "false");
}

nav_toggle.addEventListener("click", toggle_menu);
nav_menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", close_menu));

/* ==================================================
   BLOQUE: MODAL DE PROYECTO
   ================================================== */
function open_modal(modal_id) {
  const modal = document.getElementById(modal_id);
  if (modal) modal.showModal();
}

document.querySelectorAll("[data-modal]").forEach((button) => {
  button.addEventListener("click", () => open_modal(button.dataset.modal));
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.querySelector(".modal_close").addEventListener("click", () => modal.close());
  // Cerrar al hacer clic fuera del contenido
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

/* ==================================================
   BLOQUE: VALIDACIÓN DEL FORMULARIO DE CONTACTO
   ================================================== */
const contact_form = document.getElementById("contact_form");
const form_status = document.getElementById("form_status");
const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function show_error(field, error_id, message) {
  document.getElementById(error_id).textContent = message;
  field.classList.toggle("is_invalid", message !== "");
}

function validate_name(field) {
  const value = field.value.trim();
  if (value === "") return "Escribe tu nombre.";
  if (value.length < 3) return "El nombre debe tener al menos 3 caracteres.";
  return "";
}

function validate_email(field) {
  const value = field.value.trim();
  if (value === "") return "Escribe tu correo.";
  if (!email_pattern.test(value)) return "El correo no tiene un formato válido.";
  return "";
}

function validate_message(field) {
  const value = field.value.trim();
  if (value === "") return "Escribe un mensaje.";
  if (value.length < 10) return "El mensaje debe tener al menos 10 caracteres.";
  return "";
}

const form_rules = [
  { field: document.getElementById("contact_name"), error_id: "error_name", validator: validate_name },
  { field: document.getElementById("contact_email"), error_id: "error_email", validator: validate_email },
  { field: document.getElementById("contact_message"), error_id: "error_message", validator: validate_message },
];

function validate_form() {
  let is_valid = true;
  form_rules.forEach(({ field, error_id, validator }) => {
    const message = validator(field);
    show_error(field, error_id, message);
    if (message !== "") is_valid = false;
  });
  return is_valid;
}

// Validar cada campo al salir de él
form_rules.forEach(({ field, error_id, validator }) => {
  field.addEventListener("blur", () => show_error(field, error_id, validator(field)));
});

function handle_submit(event) {
  event.preventDefault();
  form_status.classList.remove("is_ok");

  if (!validate_form()) {
    form_status.textContent = "Revisa los campos marcados.";
    return;
  }

  // Abre el cliente de correo con los datos (no requiere backend)
  const name = document.getElementById("contact_name").value.trim();
  const email = document.getElementById("contact_email").value.trim();
  const message = document.getElementById("contact_message").value.trim();
  const subject = encodeURIComponent(`Contacto desde portafolio: ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
  window.location.href = `mailto:keniadanielarp@gmail.com?subject=${subject}&body=${body}`;

  form_status.textContent = "¡Gracias! Se abrirá tu correo para enviar el mensaje.";
  form_status.classList.add("is_ok");
  contact_form.reset();
}

contact_form.addEventListener("submit", handle_submit);

/* ==================================================
   BLOQUE: AÑO ACTUAL EN EL PIE
   ================================================== */
document.getElementById("current_year").textContent = new Date().getFullYear();

/* Cinematic forge: responsive canvas, scroll reveal and interactive demos. */
(()=>{
 const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)'), toggle=document.querySelector('#motion');
 let paused=reduced.matches; if(!paused)root.classList.add('effects');
 function update(){root.classList.toggle('paused',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Activar efectos':'Pausar efectos';} update();
 toggle.addEventListener('click',()=>{paused=!paused;update()});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.section').forEach(e=>{e.classList.add('reveal');observer.observe(e)});
 const progress=document.querySelector('#progress'); function scroll(){progress.style.width=100*window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'} addEventListener('scroll',scroll,{passive:true});scroll();
 const canvas=document.querySelector('#forge'),ctx=canvas.getContext('2d');let w,h,particles=[],pointer={x:-999,y:-999};
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);particles=Array.from({length:Math.min(90,Math.floor(w/13))},()=>({x:Math.random()*w,y:Math.random()*h,v:.3+Math.random()*1.3,r:.5+Math.random()*1.8,a:.15+Math.random()*.6}))}resize();addEventListener('resize',resize);
 addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY},{passive:true});
 function frame(){if(!paused&&!document.hidden){ctx.clearRect(0,0,w,h);const glow=ctx.createRadialGradient(pointer.x,pointer.y,0,pointer.x,pointer.y,220);glow.addColorStop(0,'rgba(170,15,35,.15)');glow.addColorStop(1,'transparent');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);for(const p of particles){p.y-=p.v;p.x+=Math.sin(p.y*.015)*.45;if(p.y<0){p.y=h;p.x=Math.random()*w}ctx.fillStyle=`rgba(255,55,78,${p.a})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}}requestAnimationFrame(frame)}frame();
 document.querySelectorAll('.project_card').forEach(card=>{card.addEventListener('pointermove',e=>{if(paused||e.pointerType!=='mouse')return;const r=card.getBoundingClientRect();card.style.setProperty('--rx',`${(0.5-(e.clientY-r.top)/r.height)*4}deg`);card.style.setProperty('--ry',`${((e.clientX-r.left)/r.width-.5)*4}deg`)});card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')})});
 for(const [id,format] of [['inspection',v=>'Estado: '+v],['ticket',v=>'Prioridad: '+v],['network',v=>(2**(32-Number(v.slice(1)))-2)+' hosts utilizables']]){const input=document.getElementById(id);input.addEventListener('change',()=>document.getElementById(id+'_out').textContent=format(input.value))}
})();
