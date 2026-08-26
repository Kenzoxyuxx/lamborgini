window.LamboNav = (function() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionNum = document.querySelector('.section-num');
  const sections = document.querySelectorAll('.section');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  let currentSection = 0;

  function init() {
    setupSmoothScroll();
    setupActiveTracking();
    setupLanguageToggle();
    setupHamburger();
  }

  function setupSmoothScroll() {
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (navMenu) navMenu.classList.remove('open');
        if (hamburger) hamburger.classList.remove('active');
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
          if (typeof ScrollToPlugin !== 'undefined') {
            gsap.to(window, {
              duration: 1.2,
              scrollTo: { y: target, offsetY: 0 },
              ease: 'power3.inOut'
            });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }

  function setupActiveTracking() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.dataset.index);
          setActiveSection(index);
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(section => observer.observe(section));
  }

  function setActiveSection(index) {
    currentSection = index;
    const num = String(index + 1).padStart(2, '0');
    if (sectionNum) sectionNum.textContent = num;

    navLinks.forEach((link, i) => {
      link.classList.toggle('active', parseInt(link.dataset.section) === index);
    });
  }

  function setupLanguageToggle() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  function setupHamburger() {
    if (!hamburger || !navMenu) return;
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });
  }

  function getCurrentSection() {
    return currentSection;
  }

  return { init, getCurrentSection, setActiveSection };
})();
