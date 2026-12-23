const $ = (s) => document.querySelector(s);
const abas = $("#abas"), lista = $("#lista"), form = $("#form"), escolha = $("#escolha");

function el(tag, texto, cls) {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (cls) e.className = cls;
  return e;
}
const TODAS = [];

Object.entries(CONSULTAS).forEach(([cat, itens]) => {
  const g = document.createElement("optgroup");
  g.label = cat;
  itens.forEach((c) => g.append(new Option(c.valor === "Valor" ? c.nome : `${c.nome} (${c.valor})`, TODAS.push({ ...c, cat }) - 1)));
  escolha.append(g);
});

function mensagem() {
  const nome = form.elements.nome.value.trim() || "[seu nome]", c = TODAS[escolha.value || -1], obs = form.elements.obs.value.trim();
  let m = `Oi, sou ${nome} e queria agendar uma consulta.`;
  if (c) m += `
Quero esta: ${c.nome} (${c.cat})${c.valor === "Valor" ? "" : ", " + c.valor}.`;
  return obs ? `${m}
${obs}` : m;
}

function atualizar() {
  $("#previa").textContent = mensagem();
  $("#aviso").textContent = "";
}

function mostrar(cat) {
  [...abas.children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
  $("#categoria").textContent = cat;
  lista.replaceChildren(...CONSULTAS[cat].map((c) => {
    const li = el("li", ""), b = el("button", "Quero este", "btn");
    b.type = "button";
    b.onclick = () => {
      escolha.value = TODAS.findIndex((x) => x.cat === cat && x.nome === c.nome);
      atualizar();
      $("#contato").scrollIntoView();
      form.elements.nome.focus({ preventScroll: true });
    };
    li.append(el("h4", c.nome), el("strong", c.valor), ...(c.descricao ? [el("p", c.descricao)] : []), b);
    return li;
  }));
}

Object.keys(CONSULTAS).forEach((cat, i) => {
  const b = el("button", ""), im = new Image();
  b.type = "button";
  b.dataset.cat = cat;
  im.src = `img/web/carta${i + 1}.jpg`;
  im.alt = "";
  b.append(im, el("span", cat));
  b.onclick = () => {
    mostrar(cat);
    if (innerWidth <= 800) $(".painel").scrollIntoView();
  };
  abas.append(b);
});

mostrar(Object.keys(CONSULTAS)[0]);
form.oninput = atualizar;
atualizar();
form.onsubmit = (e) => {
  e.preventDefault();
  if (!WHATSAPP) {
    $("#aviso").textContent = "O número de WhatsApp da taróloga ainda não foi configurado.";
    return;
  }
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem())}`, "_blank", "noopener");
};
const hamb = document.querySelector("#hamb"), menu = document.querySelector("#menu");

function abrirMenu(v) {
  hamb.setAttribute("aria-expanded", v);
  hamb.setAttribute("aria-label", v ? "Fechar menu" : "Abrir menu");
  menu.classList.toggle("aberto", v);
  document.documentElement.style.overflow = v ? "hidden" : "";
  document.querySelectorAll("main,footer").forEach((e) => e.inert = v);
}

hamb.onclick = () => abrirMenu(hamb.getAttribute("aria-expanded") !== "true");

menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => abrirMenu(false)));

document.querySelector(".marca").addEventListener("click", () => abrirMenu(false));

addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) {
    abrirMenu(false);
    hamb.focus();
  }
});

matchMedia("(min-width:801px)").addEventListener("change", () => abrirMenu(false));
const links = [...menu.querySelectorAll("a")];
const observador = new IntersectionObserver((entradas) => {
  entradas.filter((e) => e.isIntersecting).forEach((e) => {
    links.forEach((a) => a.hash === `#${e.target.id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section").forEach((s) => observador.observe(s));

// Animações ao rolar a página (sem JavaScript, tudo continua visível)
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("anima");
  const itens = document.querySelectorAll("ol li, .depos figure, main section > h2, #form");
  itens.forEach((e) => e.classList.add("surgir"));
  const revelar = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add("visto");
      revelar.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  [...itens, ...document.querySelectorAll("main section")].forEach((e) => revelar.observe(e));
}
