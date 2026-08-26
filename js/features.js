window.LamboFeatures = (function() {
  var activeFeature = 'steering';
  var featureItems = document.querySelectorAll('.feature-item');
  var carImg = document.querySelector('.features-car-img');

  var featureAnimations = {
    steering: function() { highlightWheels(); },
    suspension: function() { highlightSuspension(); },
    brakes: function() { highlightBrakes(); },
    ldvi: function() { highlightSystem(); },
    aero: function() { highlightAero(); }
  };

  function init() {
    featureItems.forEach(function(item) {
      item.addEventListener('click', function() {
        setActiveFeature(item.dataset.feature);
      });
    });
    setActiveFeature('steering');
  }

  function setActiveFeature(feature) {
    activeFeature = feature;
    featureItems.forEach(function(item) {
      item.classList.toggle('active', item.dataset.feature === feature);
    });
    if (carImg) {
      gsap.to(carImg, { filter: 'drop-shadow(0 0 0px transparent)', duration: 0.3 });
      if (featureAnimations[feature]) {
        featureAnimations[feature]();
      }
    }
  }

  function highlightWheels() {
    gsap.to(carImg, {
      filter: 'drop-shadow(0 0 20px rgba(245,197,24,0.4)) hue-rotate(0deg)',
      duration: 0.6, ease: 'power2.out'
    });
  }

  function highlightSuspension() {
    gsap.to(carImg, {
      filter: 'drop-shadow(0 15px 25px rgba(245,197,24,0.35))',
      duration: 0.6, ease: 'power2.out'
    });
    gsap.to(carImg, {
      y: -5, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  }

  function highlightBrakes() {
    gsap.to(carImg, {
      filter: 'drop-shadow(0 0 30px rgba(255,50,0,0.3))',
      duration: 0.4, ease: 'power2.out'
    });
    gsap.to(carImg, {
      filter: 'drop-shadow(0 0 15px rgba(255,50,0,0.15))',
      duration: 0.4, delay: 0.4, repeat: -1, yoyo: true, ease: 'power2.inOut'
    });
  }

  function highlightSystem() {
    gsap.to(carImg, {
      filter: 'drop-shadow(0 0 25px rgba(245,197,24,0.5)) brightness(1.1)',
      duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  }

  function highlightAero() {
    gsap.to(carImg, {
      filter: 'drop-shadow(0 -10px 20px rgba(245,197,24,0.3))',
      duration: 0.6, ease: 'power2.out'
    });
  }

  return { init: init, setActiveFeature: setActiveFeature };
})();
