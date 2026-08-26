window.LamboGallery = (function() {
  let currentSet = 0;
  const totalSets = 3;
  const gallerySets = [
    [
      "url('assets/images/gallery-set1.png') center/cover no-repeat",
      "url('assets/images/gallery-set2.jpg') center/cover no-repeat",
      "url('assets/images/gallery-set3.jpg') center/cover no-repeat",
      "url('assets/images/hero.jpg') center/cover no-repeat",
      "url('assets/images/exterior.jpg') center/cover no-repeat"
    ],
    [
      "url('assets/images/contact-rear.jpg') center/cover no-repeat",
      "url('assets/images/engine.jpg') center/cover no-repeat",
      "url('assets/images/features-topdown.jpg') center/cover no-repeat",
      "url('assets/images/gallery-set1.png') center/cover no-repeat",
      "url('assets/images/gallery-set2.jpg') center/cover no-repeat"
    ],
    [
      "url('assets/images/gallery-set3.jpg') center/cover no-repeat",
      "url('assets/images/hero.jpg') center/cover no-repeat",
      "url('assets/images/exterior.jpg') center/cover no-repeat",
      "url('assets/images/contact-rear.jpg') center/cover no-repeat",
      "url('assets/images/engine.jpg') center/cover no-repeat"
    ]
  ];

  let hexItems = [];

  function init() {
    hexItems = Array.from(document.querySelectorAll('.hex-item'));
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');

    if (prevBtn) prevBtn.addEventListener('click', function() { navigate(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function() { navigate(1); });

    hexItems.forEach(function(item) {
      item.addEventListener('click', function() { expandHex(item); });
    });

    updateDisplay();
  }

  function navigate(dir) {
    currentSet = (currentSet + dir + totalSets) % totalSets;
    animateTransition();
  }

  function animateTransition() {
    hexItems.forEach(function(item, i) {
      gsap.to(item, {
        scale: 0.85,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        delay: i * 0.04,
        onComplete: function() {
          updateDisplay();
          gsap.to(item, {
            scale: 1,
            opacity: i === 2 ? 1 : 0.75,
            duration: 0.5,
            ease: 'power3.out',
            delay: i * 0.04
          });
        }
      });
    });
  }

  function updateDisplay() {
    var counter = document.querySelector('.gallery-current');
    if (counter) {
      counter.textContent = String(currentSet + 1).padStart(2, '0');
    }

    var set = gallerySets[currentSet];
    hexItems.forEach(function(item, i) {
      if (set[i]) {
        var inner = item.querySelector('.hex-inner');
        if (inner) {
          inner.style.background = set[i];
        }
      }
    });
  }

  function expandHex(item) {
    var isCenter = item.classList.contains('hex-center');
    if (isCenter) return;

    var clickedIdx = hexItems.indexOf(item);

    hexItems.forEach(function(h, i) {
      h.classList.remove('hex-center');
      var targetOpacity = i === clickedIdx ? 1 : 0.6;
      var targetScale = i === clickedIdx ? 1.15 : 0.9;
      gsap.to(h, {
        scale: targetScale,
        opacity: targetOpacity,
        duration: 0.5,
        ease: 'power3.out',
        delay: Math.abs(i - clickedIdx) * 0.05
      });
    });

    item.classList.add('hex-center');
    gsap.to(item, {
      scale: 1.2,
      opacity: 1,
      duration: 0.6,
      ease: 'back.out(1.2)'
    });
  }

  return { init: init };
})();
