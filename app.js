const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const contactForm = document.querySelector('.contact-form');
const progressBar = document.querySelector('.scroll-progress');
const ambientGlow = document.querySelector('.ambient-glow');
const filterChips = document.querySelectorAll('.filter-chip');
const beerCards = document.querySelectorAll('.beer-card');
const carouselTrack = document.getElementById('heroCarouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselDots = document.getElementById('carouselDots');
const carouselProgressBar = document.getElementById('carouselProgressBar');
const carouselRegionPrev = document.getElementById('carouselRegionPrev');
const carouselRegionNext = document.getElementById('carouselRegionNext');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));

if (progressBar) {
  const syncScrollProgress = () => {
    const top = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? (top / height) * 100 : 0;
    progressBar.style.width = `${ratio}%`;
  };

  syncScrollProgress();
  window.addEventListener('scroll', syncScrollProgress, { passive: true });
}

if (ambientGlow && window.matchMedia('(min-width: 761px)').matches) {
  window.addEventListener('pointermove', (event) => {
    ambientGlow.style.left = `${event.clientX}px`;
    ambientGlow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

if (filterChips.length && beerCards.length) {
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const selected = chip.dataset.filter || 'all';

      filterChips.forEach((item) => {
        const isActive = item === chip;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      beerCards.forEach((card) => {
        const type = card.dataset.type;
        const show = selected === 'all' || selected === type;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

if (carouselTrack) {
  const slideDelay = 6200;
  const slides = Array.from(carouselTrack.querySelectorAll('.carousel-slide'));
  let activeIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (activeIndex < 0) activeIndex = 0;

  const dotButtons = slides.map((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ir a slide ${index + 1}`);
    dot.addEventListener('click', () => {
      setSlide(index);
      restartAutoPlay();
    });
    if (carouselDots) carouselDots.appendChild(dot);
    return dot;
  });

  const setSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === activeIndex);
    });
    dotButtons.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeIndex);
    });

    if (carouselRegionPrev || carouselRegionNext) {
      const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
      const nextIndex = (activeIndex + 1) % slides.length;
      const prevLabel = slides[prevIndex].dataset.region || `Slide ${prevIndex + 1}`;
      const nextLabel = slides[nextIndex].dataset.region || `Slide ${nextIndex + 1}`;

      if (carouselRegionPrev) carouselRegionPrev.textContent = `← ${prevLabel}`;
      if (carouselRegionNext) carouselRegionNext.textContent = `${nextLabel} →`;
    }

    if (carouselProgressBar) {
      carouselProgressBar.style.transition = 'none';
      carouselProgressBar.style.transform = 'scaleX(0)';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          carouselProgressBar.style.transition = `transform ${slideDelay}ms linear`;
          carouselProgressBar.style.transform = 'scaleX(1)';
        });
      });
    }
  };

  setSlide(activeIndex);

  carouselPrev?.addEventListener('click', () => {
    setSlide(activeIndex - 1);
    restartAutoPlay();
  });

  carouselNext?.addEventListener('click', () => {
    setSlide(activeIndex + 1);
    restartAutoPlay();
  });

  let autoPlayId = null;

  const startAutoPlay = () => {
    autoPlayId = window.setInterval(() => {
      setSlide(activeIndex + 1);
    }, slideDelay);
  };

  const stopAutoPlay = () => {
    if (autoPlayId) {
      window.clearInterval(autoPlayId);
      autoPlayId = null;
    }
  };

  const restartAutoPlay = () => {
    stopAutoPlay();
    startAutoPlay();
  };

  const heroCarousel = carouselTrack.closest('.hero-carousel') || carouselTrack;

  heroCarousel.addEventListener('mouseenter', () => {
    stopAutoPlay();
    if (carouselProgressBar) {
      const computed = window.getComputedStyle(carouselProgressBar).transform;
      if (computed && computed !== 'none') {
        const values = computed.match(/matrix\(([^)]+)\)/);
        if (values) {
          const scaleX = Number(values[1].split(',')[0]);
          if (!Number.isNaN(scaleX)) {
            carouselProgressBar.style.transition = 'none';
            carouselProgressBar.style.transform = `scaleX(${scaleX})`;
          }
        }
      }
    }
  });

  heroCarousel.addEventListener('mouseleave', () => {
    restartAutoPlay();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoPlay();
      return;
    }
    restartAutoPlay();
  });

  startAutoPlay();
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    if (!button) return;

    button.textContent = 'Solicitud enviada';
    button.disabled = true;

    setTimeout(() => {
      button.textContent = 'Enviar solicitud';
      button.disabled = false;
      contactForm.reset();
    }, 1800);
  });
}
