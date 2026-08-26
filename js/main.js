(function() {
  try {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof ScrollToPlugin !== 'undefined') {
      gsap.registerPlugin(ScrollToPlugin);
    }
  } catch(e) {
    console.warn('GSAP plugin error:', e);
  }

  const loader = document.getElementById('loader');
  const loaderFill = document.querySelector('.loader-fill');

  let loadProgress = 0;

  function updateLoader(progress) {
    loadProgress = Math.max(loadProgress, progress);
    if (loaderFill) loaderFill.style.width = loadProgress + '%';
  }

  function hideLoader() {
    updateLoader(100);
    setTimeout(function() {
      if (loader) loader.classList.add('hidden');
      initModules();
    }, 500);
  }

  function initModules() {
    try { if (window.LamboNav) window.LamboNav.init(); } catch(e) { console.warn('Nav error:', e); }
    try { if (window.LamboParallax) window.LamboParallax.init(); } catch(e) { console.warn('Parallax error:', e); }
    try { if (window.LamboHero) window.LamboHero.init(); } catch(e) { console.warn('Hero error:', e); }
    try { if (window.LamboGallery) window.LamboGallery.init(); } catch(e) { console.warn('Gallery error:', e); }
    try { if (window.LamboExterior) window.LamboExterior.init(); } catch(e) { console.warn('Exterior error:', e); }
    try { if (window.LamboSpecs) window.LamboSpecs.init(); } catch(e) { console.warn('Specs error:', e); }
    try { if (window.LamboFeatures) window.LamboFeatures.init(); } catch(e) { console.warn('Features error:', e); }
    try { if (window.LamboContact) window.LamboContact.init(); } catch(e) { console.warn('Contact error:', e); }
  }

  updateLoader(20);

  window.addEventListener('load', function() {
    updateLoader(80);
    hideLoader();
  });

  setTimeout(function() {
    if (loadProgress < 100) hideLoader();
  }, 3000);

  var scrollLeft = document.querySelector('.scroll-indicator-left');
  var socialIcons = document.querySelector('.social-icons');

  var contactSection = document.getElementById('contact');
  if (contactSection && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: contactSection,
      start: 'top center',
      onEnter: function() {
        if (scrollLeft) gsap.to(scrollLeft, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
        if (socialIcons) gsap.to(socialIcons, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      },
      onLeaveBack: function() {
        if (scrollLeft) gsap.to(scrollLeft, { opacity: 1, duration: 0.5, pointerEvents: 'all' });
        if (socialIcons) gsap.to(socialIcons, { opacity: 1, duration: 0.5, pointerEvents: 'all' });
      }
    });
  }

  var nav = document.getElementById('main-nav');
  window.addEventListener('scroll', function() {
    if (nav) {
      nav.style.background = window.pageYOffset > 100
        ? 'rgba(10, 10, 10, 0.95)'
        : 'rgba(10, 10, 10, 0.85)';
    }
  }, { passive: true });

})();
