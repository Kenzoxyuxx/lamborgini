window.LamboHero = (function() {
  function init() {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const tl = gsap.timeline({ delay: 0.3 });

    tl.from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })
    .from('.title-line', {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.15
    }, '-=0.4')
    .from('.hero-description', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-btn', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.hero-car-silhouette', {
      x: 80,
      opacity: 0,
      scale: 0.95,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=1');

    gsap.to('.hero-car-silhouette', {
      y: -8,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  return { init };
})();
