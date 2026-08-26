window.LamboSpecs = (function() {
  let initialized = false;
  let scene, camera, renderer, engineGroup;
  const container = document.getElementById('specs-canvas-container');

  function init() {
    if (!container) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !initialized) {
          initThreeJS();
          initCountAnimations();
          initialized = true;
          observer.disconnect();
        }
      });
    }, { rootMargin: '300px' });

    observer.observe(container);
  }

  function initThreeJS() {
    const width = container.clientWidth;
    const height = container.clientWidth;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(3, 2, 4);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const yellowLight = new THREE.PointLight(0xf5c518, 0.4, 15);
    yellowLight.position.set(-3, 2, 0);
    scene.add(yellowLight);

    buildEngineModel();
    animate();
  }

  function buildEngineModel() {
    engineGroup = new THREE.Group();

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x888888,
      metalness: 0.9,
      roughness: 0.2,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x333333,
      metalness: 0.7,
      roughness: 0.4,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      metalness: 0.6,
      roughness: 0.3,
    });

    const blockGeo = new THREE.BoxGeometry(2, 0.8, 1.2);
    const block = new THREE.Mesh(blockGeo, metalMat);
    engineGroup.add(block);

    for (let i = 0; i < 6; i++) {
      const cylGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.6, 16);
      const cyl = new THREE.Mesh(cylGeo, darkMat);
      cyl.position.set(-0.7 + i * 0.28, 0.7, 0);
      cyl.userData.originalY = 0.7;
      cyl.userData.explodeY = 1.1 + (i % 2) * 0.15;
      engineGroup.add(cyl);
    }

    const intakeGeo = new THREE.BoxGeometry(2.2, 0.15, 0.3);
    const intake = new THREE.Mesh(intakeGeo, accentMat);
    intake.position.set(0, 1.15, 0);
    intake.userData.originalY = 1.15;
    intake.userData.explodeY = 1.6;
    engineGroup.add(intake);

    for (let i = 0; i < 2; i++) {
      const pipeGeo = new THREE.CylinderGeometry(0.08, 0.08, 1, 12);
      const pipe = new THREE.Mesh(pipeGeo, metalMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(-0.5 + i * 1, -0.5, 0.7);
      pipe.userData.originalZ = 0.7;
      pipe.userData.explodeZ = 1.1;
      engineGroup.add(pipe);
    }

    const crankGeo = new THREE.CylinderGeometry(0.2, 0.2, 2.4, 16);
    const crank = new THREE.Mesh(crankGeo, darkMat);
    crank.rotation.z = Math.PI / 2;
    crank.position.set(0, -0.7, 0);
    engineGroup.add(crank);

    engineGroup.rotation.x = 0.3;
    engineGroup.rotation.y = -0.5;
    scene.add(engineGroup);
  }

  function animate() {
    requestAnimationFrame(animate);

    if (engineGroup) {
      engineGroup.rotation.y += 0.003;

      const time = Date.now() * 0.001;
      engineGroup.children.forEach((child, i) => {
        if (child.userData.explodeY !== undefined) {
          const explodeAmount = Math.sin(time * 0.5 + i * 0.5) * 0.5 + 0.5;
          child.position.y = THREE.MathUtils.lerp(
            child.userData.originalY,
            child.userData.explodeY,
            explodeAmount * 0.3
          );
        }
        if (child.userData.explodeZ !== undefined) {
          const explodeAmount = Math.sin(time * 0.4 + i * 0.7) * 0.5 + 0.5;
          child.position.z = THREE.MathUtils.lerp(
            child.userData.originalZ,
            child.userData.explodeZ,
            explodeAmount * 0.3
          );
        }
      });
    }

    renderer.render(scene, camera);
  }

  function initCountAnimations() {
    const specValues = document.querySelectorAll('.spec-value[data-count]');
    specValues.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimal = parseInt(el.dataset.decimal) || 0;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate: function() {
              const raw = this.targets()[0].val;
              const formatted = decimal > 0
                ? raw.toFixed(decimal)
                : Math.round(raw).toLocaleString('en-US');
              el.textContent = formatted + suffix;
            }
          });
        }
      });
    });

    document.querySelectorAll('.spec-category').forEach((cat, i) => {
      gsap.from(cat, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cat,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

  return { init };
})();
