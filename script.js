// ============================================================
// NAVBAR — Menu hamburguer
// ============================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Fechar menu ao clicar em um link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Fechar menu ao clicar fora
document.addEventListener("click", (e) => {
  if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ============================================================
// HERO — Contador animado (2 → 80.000 → exibe "80 K+")
// ============================================================
(function () {
  const el = document.getElementById("heroCounterNumber");
  const start = 2;
  const end = 80000;
  const duration = 2200; // ms
  let startTime = null;

  // Easing: ease-out cubic
  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function formatNumber(n) {
    if (n >= 80000) return "80 K<span>+</span>";
    if (n >= 1000) return Math.floor(n / 1000) + " K<span>+</span>";
    return n.toString();
  }

  function animate(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(start + easeOut(progress) * (end - start));

    el.innerHTML = formatNumber(value);

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      el.innerHTML = "80 K<span>+</span>";
    }
  }

  // Inicia quando a página carrega
  window.addEventListener("load", () => {
    requestAnimationFrame(animate);
  });
})();

// ============================================================
// AOS — Inicialização
// ============================================================
AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" });

// ============================================================
// ANTES E DEPOIS — Swiper
// ============================================================
const antdepImages = [
  "img/antdep1.webp",
  "img/antdep2.webp",
  "img/antdep3.webp",
  "img/antdep4.webp",
];

const wrapperAntdep = document.getElementById("antdep-wrapper");
antdepImages.forEach((src, i) => {
  const slide = document.createElement("div");
  slide.className = "swiper-slide";
  slide.innerHTML = `<img src="${src}" alt="Antes e Depois ${i + 1} — Cia Sorria" loading="lazy" />`;
  wrapperAntdep.appendChild(slide);
});

const swiperAntdep = new Swiper("#swiper-antdep", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  navigation: {
    prevEl: "#antdepPrev",
    nextEl: "#antdepNext",
  },
  pagination: {
    el: "#swiper-antdep .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 16 },
    640: { slidesPerView: 2, spaceBetween: 16 },
    900: { slidesPerView: 3, spaceBetween: 20 },
  },
});

// ============================================================
// ESTRUTURA DE PONTA — Grade de fotos
// ============================================================
const estruturaImages = [
  "img/estrutura1.webp",
  "img/estrutura2.webp",
  "img/estrutura3.webp",
  "img/estrutura4.webp",
  "img/estrutura5.webp",
  "img/estrutura6.webp",
  "img/estrutura7.webp",
  "img/estrutura8.webp",
  "img/estrutura9.webp",
];

const gridEstrutura = document.getElementById("estrutura-grid");
estruturaImages.forEach((src, i) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Estrutura Cia Sorria ${i + 1}`;
  img.loading = "lazy";
  img.setAttribute("data-aos", "zoom-in");
  img.setAttribute("data-aos-delay", String((i % 3) * 100));
  img.setAttribute("data-aos-duration", "600");
  gridEstrutura.appendChild(img);
});

// ============================================================
// LIGHTBOX
// ============================================================
let antdepGallery = [];
let estruturaGallery = [];
let currentGallery = [];
let currentIndex = 0;

function initLightbox() {
  antdepGallery = [];
  estruturaGallery = [];

  document.querySelectorAll('#antdep-wrapper img').forEach((img) => {
    if (img.src) antdepGallery.push(img.src);
  });

  document.querySelectorAll('#estrutura-grid img').forEach((img) => {
    if (img.src) estruturaGallery.push(img.src);
  });

  document.querySelectorAll('#antdep-wrapper img').forEach((img) => {
    img.style.cursor = 'pointer';
    img.onclick = function() {
      openLightbox(antdepGallery, antdepGallery.indexOf(this.src));
    };
  });

  document.querySelectorAll('#estrutura-grid img').forEach((img) => {
    img.style.cursor = 'pointer';
    img.onclick = function() {
      openLightbox(estruturaGallery, estruturaGallery.indexOf(this.src));
    };
  });
}

function openLightbox(gallery, index) {
  currentGallery = gallery;
  currentIndex = index;
  document.getElementById('lightbox').querySelector('.lightbox-img').src = currentGallery[currentIndex];
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
  document.getElementById('lightbox').querySelector('.lightbox-img').src = currentGallery[currentIndex];
}

function showNext() {
  currentIndex = (currentIndex + 1) % currentGallery.length;
  document.getElementById('lightbox').querySelector('.lightbox-img').src = currentGallery[currentIndex];
}

document.getElementById('lightbox').querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox').querySelector('.lightbox-prev').addEventListener('click', showPrev);
document.getElementById('lightbox').querySelector('.lightbox-next').addEventListener('click', showNext);

document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target.id === 'lightbox') closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!document.getElementById('lightbox').classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Inicializar lightbox após criar imagens
setTimeout(initLightbox, 100);

// ============================================================
// DEPOIMENTOS — Swiper
// ============================================================
const depoimentos = [
  { nome: "Lukas", estrelas: 5, texto: "Muito obrigado Dr. Matheus Porto pelo excelente atendimento e profissionalismo. Estrutura de ponta em Varginha!" },
  { nome: "João Marcos", estrelas: 5, texto: "Agradeço ao Dr. Matheus Porto pelo ótimo atendimento. Resolveu meu problema com muita tecnologia e atenção." },
  { nome: "Maria Silva", estrelas: 4, texto: "Ambiente acolhedor e tratamento totalmente indolor. Recomendo a Cia Sorria para todos na região de Minas." },
  { nome: "Carlos Eduardo", estrelas: 5, texto: "Equipe muito atenciosa e competente. Meuimplante ficou perfeito!" },
  { nome: "Ana Paula", estrelas: 5, texto: "Clínica excelente com equipamentos modernos. Recomendo para todos!" }
];

const wrapperDepoimentos = document.getElementById("depoimentos-wrapper");
depoimentos.forEach((depoimento) => {
  const slide = document.createElement("div");
  slide.className = "swiper-slide";
  let estrelas = "";
  for (let i = 0; i < 5; i++) {
    estrelas += i < depoimento.estrelas ? "★" : "☆";
  }
  slide.innerHTML = `
    <div class="depoimento-card">
      <div class="depoimento-nome">${depoimento.nome}</div>
      <div class="depoimento-estrelas">${estrelas}</div>
      <p class="depoimento-texto">${depoimento.texto}</p>
    </div>
  `;
  wrapperDepoimentos.appendChild(slide);
});

const swiperDepoimentos = new Swiper("#swiper-depoimentos", {
  slidesPerView: 3,
  spaceBetween: 24,
  loop: true,
  navigation: {
    prevEl: ".depoimentos-btn-prev",
    nextEl: ".depoimentos-btn-next",
  },
  pagination: {
    el: "#swiper-depoimentos .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 16 },
    640: { slidesPerView: 2, spaceBetween: 16 },
    900: { slidesPerView: 3, spaceBetween: 24 },
  },
});