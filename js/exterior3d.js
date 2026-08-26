window.LamboExterior = (function() {
  let scene, camera, renderer, car, controls;
  let isDragging = false;
  let previousMouse = { x: 0, y: 0 };
  let targetRotation = { x: 0, y: 0 };
  let currentRotation = { x: 0, y: 0 };
  let velocity = { x: 0, y: 0 };
  let animFrame;
  let initialized = false;

  const container = document.getElementById('exterior-canvas-container');

  function init() {
    if (!container || initialized) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !initialized) {
          initThreeJS();
          initialized = true;
          observer.disconnect();
        }
      });
    }, { rootMargin: '300px' });

    observer.observe(container);
  }

  function initThreeJS() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(3, 1.5, 5);
    camera.lookAt(0, 0.3, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 8, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xf5c518, 0.3);
    fillLight.position.set(-3, 2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xf5c518, 0.5, 20);
    rimLight.position.set(0, 3, -5);
    scene.add(rimLight);

    const groundGeo = new THREE.CircleGeometry(8, 64);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      metalness: 0.8,
      roughness: 0.4,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.01;
    scene.add(ground);

    loadCar();

    setupDragControls();
    setupResizeHandler();
    animate();
  }

  async function loadCar() {
    try {
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      const { DRACOLoader } = await import('three/addons/loaders/DRACOLoader.js');

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/');

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      loader.load(
        'https://threejs.org/examples/models/gltf/ferrari.glb',
        (gltf) => {
          car = gltf.scene;
          car.scale.set(0.8, 0.8, 0.8);
          car.position.y = 0.05;
          scene.add(car);

          const hint = container.querySelector('.rotate-hint');
          if (hint) {
            gsap.to(hint, { opacity: 0, delay: 4, duration: 1 });
          }
        },
        undefined,
        (error) => {
          console.warn('Could not load car model, using placeholder:', error);
          createPlaceholderCar();
        }
      );
    } catch (e) {
      console.warn('Module import failed, using placeholder:', e);
      createPlaceholderCar();
    }
  }

  function createPlaceholderCar() {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf5c518,
      metalness: 0.7,
      roughness: 0.3,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.5,
      roughness: 0.6,
    });

    const bodyGeo = new THREE.BoxGeometry(3.8, 0.5, 1.6);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.45;
    group.add(body);

    const cabinGeo = new THREE.BoxGeometry(1.8, 0.45, 1.35);
    const cabin = new THREE.Mesh(cabinGeo, bodyMat);
    cabin.position.set(-0.15, 0.92, 0);
    group.add(cabin);

    const frontGeo = new THREE.BoxGeometry(0.8, 0.35, 1.5);
    const front = new THREE.Mesh(frontGeo, bodyMat);
    front.position.set(1.5, 0.38, 0);
    group.add(front);

    const rearGeo = new THREE.BoxGeometry(0.5, 0.4, 1.5);
    const rear = new THREE.Mesh(rearGeo, bodyMat);
    rear.position.set(-1.6, 0.42, 0);
    group.add(rear);

    const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 24);
    const wheelPositions = [
      [-1.2, 0.28, 0.85],
      [-1.2, 0.28, -0.85],
      [1.2, 0.28, 0.85],
      [1.2, 0.28, -0.85],
    ];

    wheelPositions.forEach(pos => {
      const wheel = new THREE.Mesh(wheelGeo, darkMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(...pos);
      group.add(wheel);
    });

    group.position.y = 0.05;
    car = group;
    scene.add(car);
  }

  function setupDragControls() {
    const canvas = renderer.domElement;

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      previousMouse.x = e.clientX;
      previousMouse.y = e.clientY;
      velocity = { x: 0, y: 0 };
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - previousMouse.x;
      const dy = e.clientY - previousMouse.y;

      velocity.x = dx * 0.008;
      velocity.y = dy * 0.003;

      targetRotation.y += velocity.x;
      targetRotation.x = Math.max(-0.3, Math.min(0.3, targetRotation.x + velocity.y));

      previousMouse.x = e.clientX;
      previousMouse.y = e.clientY;
    });

    window.addEventListener('pointerup', () => { isDragging = false; });

    canvas.addEventListener('touchstart', (e) => {
      isDragging = true;
      previousMouse.x = e.touches[0].clientX;
      previousMouse.y = e.touches[0].clientY;
      velocity = { x: 0, y: 0 };
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const dx = e.touches[0].clientX - previousMouse.x;
      const dy = e.touches[0].clientY - previousMouse.y;

      velocity.x = dx * 0.008;
      velocity.y = dy * 0.003;

      targetRotation.y += velocity.x;
      targetRotation.x = Math.max(-0.3, Math.min(0.3, targetRotation.x + velocity.y));

      previousMouse.x = e.touches[0].clientX;
      previousMouse.y = e.touches[0].clientY;
    }, { passive: true });

    canvas.addEventListener('touchend', () => { isDragging = false; }, { passive: true });
  }

  function animate() {
    animFrame = requestAnimationFrame(animate);

    if (!isDragging) {
      targetRotation.y += 0.003;
      velocity.x *= 0.95;
      velocity.y *= 0.95;
    }

    currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
    currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;

    if (car) {
      car.rotation.y = currentRotation.y;
    }

    const radius = 5.5;
    camera.position.x = Math.sin(currentRotation.y) * radius;
    camera.position.z = Math.cos(currentRotation.y) * radius;
    camera.position.y = 1.5 + currentRotation.x * 2;
    camera.lookAt(0, 0.3, 0);

    renderer.render(scene, camera);
  }

  function setupResizeHandler() {
    window.addEventListener('resize', () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
  }

  function dispose() {
    if (animFrame) cancelAnimationFrame(animFrame);
    if (renderer) {
      renderer.dispose();
      renderer.domElement.remove();
    }
  }

  return { init, dispose };
})();
