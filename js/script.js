/* ==========================================================================
   Kuntzschi.de — Leichtgewichtiges, sauberes Skript (ohne jQuery-Ballast)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. 10x10 Punkt-Raster (.cube-classic) automatisch befüllen
  document.querySelectorAll('.cube-classic').forEach((cube) => {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 100; i++) {
      const dot = document.createElement('span');
      dot.className = 'cube-classic-item';
      dot.style.animationDelay = `${(i % 10) * 0.45}s`;
      fragment.appendChild(dot);
    }
    cube.appendChild(fragment);
  });

  // 2. Rechte Sidebar-Navigation (Menü öffnen / schließen)
  const menuToggle = document.getElementById('menuToggle');
  const sidebarDrawer = document.getElementById('sidebarDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !sidebarDrawer || !drawerBackdrop) return;
    menuToggle.classList.toggle('active', isOpen);
    sidebarDrawer.classList.toggle('active', isOpen);
    drawerBackdrop.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !sidebarDrawer.classList.contains('active');
      setDrawerOpen(isOpen);
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }

  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // 3. Linke Sektions-Navigation (01 - 05) beim Scrollen aktualisieren
  const sections = document.querySelectorAll('section[id], footer[id]');
  const quickNavItems = document.querySelectorAll('.section-QuickNav li');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute('id');

          quickNavItems.forEach((li) => {
            const link = li.querySelector('a');
            li.classList.toggle(
              'active',
              link && link.getAttribute('href') === `#${activeId}`
            );
          });

          drawerLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${activeId}`
            );
          });
        }
      });
    },
    { rootMargin: '-35% 0px -45% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // 4. Showcase-Slider in Sektion 03 (#works)
  const slides = document.querySelectorAll('.showcase-slide');
  const prevBtn = document.getElementById('showcasePrev');
  const nextBtn = document.getElementById('showcaseNext');
  const counterEl = document.getElementById('showcaseCounter');
  let currentSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlide);
    });
    if (counterEl) {
      counterEl.textContent = `0${currentSlide + 1} / 0${slides.length}`;
    }
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  }

  // 5. Scroll-Reveal Animationen einblenden
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 6. Aktuelles Jahr im Footer setzen
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
