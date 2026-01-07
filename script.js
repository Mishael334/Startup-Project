document.addEventListener('DOMContentLoaded', () => {
  const navMenu = document.getElementById('navMenu');
  const menuToggle = document.querySelector('.menu-toggle');
  const priceToggle = document.getElementById('priceToggle');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      menuToggle.classList.toggle('open');
    });

    navMenu.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('open');
      });
    });
  }

  function setPrices(isYearly) {
    const prices = isYearly
      ? { starter: 190, pro: 490, enterprise: 990 }
      : { starter: 19, pro: 49, enterprise: 99 };

    const s = document.getElementById('starter');
    const p = document.getElementById('pro');
    const e = document.getElementById('enterprise');

    if (s) s.textContent = `$${prices.starter}`;
    if (p) p.textContent = `$${prices.pro}`;
    if (e) e.textContent = `$${prices.enterprise}`;
  }

  if (priceToggle) {
    setPrices(priceToggle.checked);
    priceToggle.addEventListener('change', () => {
      setPrices(priceToggle.checked);
    });
  }

  document.querySelectorAll('.faq-item').forEach(item => {
    const p = item.querySelector('p');
    if (!p) return;

    p.style.maxHeight = '0px';
    p.style.opacity = '0';

    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          const op = openItem.querySelector('p');
          if (op) {
            op.style.maxHeight = '0px';
            op.style.opacity = '0';
          }
        }
      });

      item.classList.toggle('open', !isOpen);
      p.style.maxHeight = !isOpen ? p.scrollHeight + 'px' : '0px';
      p.style.opacity = !isOpen ? '1' : '0';
    });
  });

  const revealTargets = document.querySelectorAll('.section, .card, .pricing-card');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach(el => observer.observe(el));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow =
        window.scrollY > 20 ? '0 10px 30px rgba(0,0,0,0.4)' : 'none';
    });
  }
});
