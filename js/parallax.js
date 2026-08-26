window.LamboParallax = (function() {
  function init() {
    const slashShapes = document.querySelectorAll('.slash-shape');

    slashShapes.forEach((shape) => {
      gsap.to(shape, {
        yPercent: -30,
        rotation: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: shape.closest('.section'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });
    });

    document.querySelectorAll('.section-title').forEach(title => {
      gsap.from(title, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    document.querySelectorAll('.section-subtitle').forEach(sub => {
      gsap.from(sub, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sub,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    document.querySelectorAll('.exterior-details .detail-item').forEach((item, i) => {
      gsap.from(item, {
        x: -20,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    document.querySelectorAll('.feature-item').forEach((item, i) => {
      gsap.from(item, {
        x: -30,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    document.querySelectorAll('.footer-col').forEach((col, i) => {
      gsap.from(col, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: col,
          start: 'top 95%',
          toggleActions: 'play none none reverse',
        }
      });
    });

    const contactTitle = document.querySelector('.contact-title');
    if (contactTitle) {
      gsap.from(contactTitle, {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactTitle,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });
    }
  }

  return { init };
})();
