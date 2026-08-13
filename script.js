// ===== Rolagem suave para os botões e links que apontam para uma seção (#id) =====
document.querySelectorAll('a[href^="#"], button[data-scroll]').forEach(el => {
  el.addEventListener('click', (e) => {
    const targetId = el.getAttribute('href') || el.getAttribute('data-scroll');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Galeria: abrir foto em tamanho grande (lightbox) =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item[data-full]').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.getAttribute('data-full');
    lightbox.classList.add('show');
    // tenta abrir em tela cheia de verdade (navegador/dispositivo)
    if (lightbox.requestFullscreen) {
      lightbox.requestFullscreen().catch(() => {});
    }
  });
});

function closeLightbox() {
  lightbox.classList.remove('show');
  lightboxImg.src = '';
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && lightbox.classList.contains('show')) {
    lightbox.classList.remove('show');
    lightboxImg.src = '';
  }
});

// ===== Botão "voltar ao topo" =====
const backToTop = document.getElementById('back-to-top');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
