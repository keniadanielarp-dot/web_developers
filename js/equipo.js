/* ==================================================
   BLOQUE: RESALTAR INTEGRANTE DESDE EL DIAGRAMA
   ================================================== */
const topology_nodes = document.querySelectorAll(".node");

function highlight_member(member_id, is_on) {
  const member_card = document.getElementById(member_id);
  const node = document.querySelector(`.node[data-member="${member_id}"]`);
  if (member_card) member_card.classList.toggle("is_active", is_on);
  if (node) node.classList.toggle("is_active", is_on);
}

topology_nodes.forEach((node) => {
  const member_id = node.dataset.member;
  node.addEventListener("mouseenter", () => highlight_member(member_id, true));
  node.addEventListener("mouseleave", () => highlight_member(member_id, false));
  node.addEventListener("focus", () => highlight_member(member_id, true));
  node.addEventListener("blur", () => highlight_member(member_id, false));
});

// Al pasar sobre una tarjeta, también se ilumina su nodo
document.querySelectorAll(".member").forEach((member_card) => {
  member_card.addEventListener("mouseenter", () => highlight_member(member_card.id, true));
  member_card.addEventListener("mouseleave", () => highlight_member(member_card.id, false));
});

/* ==================================================
   BLOQUE: PAUSAR PAQUETES SI SE PIDE MENOS MOVIMIENTO
   ================================================== */
const reduce_motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const topology_svg = document.querySelector(".topology svg");

function apply_motion_preference() {
  if (!topology_svg || !topology_svg.pauseAnimations) return;
  if (reduce_motion.matches) {
    topology_svg.pauseAnimations();
  } else {
    topology_svg.unpauseAnimations();
  }
}

apply_motion_preference();
reduce_motion.addEventListener("change", apply_motion_preference);

/* ==================================================
   BLOQUE: AÑO ACTUAL EN EL PIE
   ================================================== */
document.getElementById("current_year").textContent = new Date().getFullYear();
