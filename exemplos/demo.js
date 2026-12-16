// Script compartilhado pelos sites de exemplo da Monograma.
// Em um site real, WHATSAPP seria o número do cliente.
(() => {
  const WHATSAPP = "5547992221242";
  const NEGOCIO = document.body.dataset.negocio || "Exemplo";
  const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  // Links de WhatsApp com mensagem pronta (data-msg)
  document.querySelectorAll("[data-msg]").forEach((el) => {
    el.href = wa(el.dataset.msg);
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Formulários que montam a mensagem e abrem o WhatsApp
  document.querySelectorAll("form[data-wa]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const linhas = [...form.querySelectorAll("[name]")]
        .filter((f) => f.value.trim())
        .map((f) => `• ${f.dataset.label || f.name}: ${f.value.trim()}`);
      const msg = `${form.dataset.wa}\n\n${linhas.join("\n")}\n\n(Mensagem de teste do site de exemplo ${NEGOCIO}, criado pela Monograma)`;
      window.open(wa(msg), "_blank", "noopener");
    });
  });

  // "Aberto agora" a partir do horário em data-horario: "1-5 08:00-18:00; 6 08:00-12:00"
  const status = document.querySelectorAll("[data-horario]");
  status.forEach((el) => {
    const agora = new Date();
    const dia = agora.getDay(); // 0 = domingo
    const min = agora.getHours() * 60 + agora.getMinutes();
    const aberto = el.dataset.horario.split(";").some((regra) => {
      const [dias, horas] = regra.trim().split(" ");
      if (dias === "*") return horas === "24h" || dentro(horas);
      const [a, b] = dias.split("-").map(Number);
      const ok = b === undefined ? dia === a : dia >= a && dia <= b;
      return ok && (horas === "24h" || dentro(horas));
    });
    function dentro(h) {
      const [i, f] = h.split("-").map((t) => { const [hh, mm] = t.split(":").map(Number); return hh * 60 + mm; });
      return min >= i && min < f;
    }
    el.textContent = aberto ? "Aberto agora" : "Fechado agora";
    el.classList.add(aberto ? "is-open" : "is-closed");
  });

  // Animação de entrada
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));

  // Menu no celular
  const btn = document.querySelector(".menu-btn");
  if (btn) btn.addEventListener("click", () => document.body.classList.toggle("menu-open"));
  document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
})();

// Botão flutuante para voltar à Monograma, aparece depois de rolar a página
(() => {
  const bar = document.querySelector(".mono-back");
  if (!bar) return;
  const f = document.createElement("a");
  f.className = "mono-float";
  f.href = bar.getAttribute("href");
  f.innerHTML = "<span aria-hidden=\"true\">←</span> Voltar à página inicial";
  f.setAttribute("aria-label", "Voltar à página inicial da Monograma");
  document.body.appendChild(f);
  const ver = () => f.classList.toggle("show", window.scrollY > 500);
  window.addEventListener("scroll", ver, { passive: true });
  ver();
})();
