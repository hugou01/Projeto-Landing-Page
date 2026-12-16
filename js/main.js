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
