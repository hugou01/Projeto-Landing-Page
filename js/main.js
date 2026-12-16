// Número do WhatsApp do Monograma (DDI + DDD + número, só dígitos)
const WHATSAPP = "5547992221242";

// Todos os elementos .js-wa abrem o WhatsApp com a mensagem do data-msg
document.querySelectorAll(".js-wa").forEach((el) => {
  const msg = el.dataset.msg || "Olá! Vim pelo site do Monograma.";
  el.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  el.target = "_blank";
  el.rel = "noopener";
});

// Animação de entrada ao rolar a página
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Menu lateral do celular
const toggle = document.querySelector(".nav__toggle");
const drawer = document.getElementById("menu-lateral");
if (toggle && drawer) {
  const abrir = (sim) => {
    document.body.classList.toggle("menu-aberto", sim);
    toggle.setAttribute("aria-expanded", String(sim));
    drawer.setAttribute("aria-hidden", String(!sim));
  };
  toggle.addEventListener("click", () => abrir(true));
  document.querySelectorAll("[data-fechar-menu], .drawer a").forEach((el) => el.addEventListener("click", () => abrir(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrir(false); });
}
