/* ══════════════════════════════════════════
   SCALOR — Landing Page Scripts
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Intersection Observer for Reveal Animations ───
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Mobile Menu ───
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuBtn.classList.toggle('active');
    });
  }

  // ─── Philosophy items: stagger on scroll ───
  const philosophyItems = document.querySelectorAll('.philosophy__item');
  philosophyItems.forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.15}s`;
  });

  // ─── Subtle parallax on hero headline ───
  const heroHeadline = document.querySelector('.hero__headline');
  if (heroHeadline && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.15;
      heroHeadline.style.transform = `translateY(${rate}px)`;
    }, { passive: true });
  }

  // ─── Service items hover state ───
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      serviceItems.forEach(other => {
        if (other !== item) {
          other.style.opacity = '0.4';
        }
      });
    });
    item.addEventListener('mouseleave', () => {
      serviceItems.forEach(other => {
        other.style.opacity = '1';
      });
    });
  });

});
