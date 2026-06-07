/* ================================================
   EMBER & ASH — JavaScript Interactions
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR SCROLL EFFECT ---- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
  });

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });

  navLinksList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });

  /* ---- PARTICLES ---- */
  const particlesContainer = document.getElementById('particles');
  const particleCount = 18;

  for (let i = 0; i < particleCount; i++) {
    createParticle();
  }

  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const left = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = Math.random() * 10 + 8;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    particlesContainer.appendChild(p);
  }

  /* ---- MENU TABS ---- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-' + target).classList.add('active');
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll(
    '.about-image-side, .about-text-side, .menu-card, .menu-list-items, ' +
    '.exp-card, .testimonial-card, .reserve-text, .reserve-form, ' +
    '.footer-brand, .footer-links-col, .drinks-grid, .drink-category, ' +
    '.hero-stats'
  );

  // Add reveal classes
  document.querySelectorAll('.about-image-side').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.about-text-side').forEach(el => el.classList.add('reveal-right'));
  document.querySelectorAll('.reserve-text').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.reserve-form').forEach(el => el.classList.add('reveal-right'));
  document.querySelectorAll(
    '.menu-card, .menu-list-items, .exp-card, .testimonial-card, ' +
    '.footer-brand, .footer-links-col, .drink-category'
  ).forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });

  /* ---- RESERVATION FORM ---- */
  const form = document.getElementById('reserve-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  // Set minimum date to today
  const dateInput = document.getElementById('reserve-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    // Simulate submission
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-submit-text').textContent = 'Processing...';
    setTimeout(() => {
      form.querySelectorAll('input, select, textarea, button').forEach(el => {
        el.style.display = 'none';
      });
      form.querySelector('h3').style.display = 'none';
      form.querySelectorAll('.form-row, .form-group, .form-note').forEach(el => {
        el.style.display = 'none';
      });
      formSuccess.classList.add('show');
    }, 1200);
  });

  /* ---- SMOOTH PARALLAX ON HERO IMAGE ---- */
  const heroImg = document.querySelector('.hero-image');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrollY * 0.06}px)`;
      }
    });
  }

  /* ---- CURSOR GLOW EFFECT ---- */
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    pointer-events: none;
    z-index: 9999;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201, 168, 76, 0.04) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(cursorGlow);

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  /* ---- MENU LIST ITEM HOVER LINES ---- */
  document.querySelectorAll('.menu-list-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.borderBottomColor = 'rgba(201, 168, 76, 0.2)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.borderBottomColor = '';
    });
  });

  /* ---- STATS COUNTER ANIMATION ---- */
  function animateCounter(el, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 30);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNums = entry.target.querySelectorAll('.stat-num');
        statNums.forEach(num => {
          const text = num.textContent;
          if (text === '12+') animateCounter(num, 12, '+');
          else if (text === '98%') animateCounter(num, 98, '%');
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  /* ---- ACTIVE NAV ON LOAD ---- */
  updateActiveNav();
});
