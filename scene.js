import * as THREE from "three";

/* =====================================================
   SAHEB AI — PREMIUM CINEMATIC 3D EXPERIENCE
   Lusion Inspired + Apple Premium Design
===================================================== */

export function initCinematicScene(container) {

  if (!container) {
    console.error("SAHEB AI: Globe container not found.");
    return null;
  }

  container.innerHTML = "";

  /* =====================================================
     SCENE
  ===================================================== */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.set(0, 0, 7.5);

  /* =====================================================
     RENDERER
  ===================================================== */

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.7)
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  container.appendChild(renderer.domElement);

  /* =====================================================
     LIGHTING
  ===================================================== */

  scene.add(
    new THREE.AmbientLight(0x9bbcff, 1.2)
  );

  const sunlight = new THREE.DirectionalLight(
    0xffffff,
    3
  );

  sunlight.position.set(-4, 3, 5);
  scene.add(sunlight);

  const blueLight = new THREE.PointLight(
    0x168bff,
    35,
    12
  );

  blueLight.position.set(3, 1, 3);
  scene.add(blueLight);

  const goldLight = new THREE.PointLight(
    0xffc76b,
    18,
    10
  );

  goldLight.position.set(-3, -2, 2);
  scene.add(goldLight);

  /* =====================================================
     GLOBE GROUP
  ===================================================== */

  const globeGroup = new THREE.Group();

  globeGroup.position.set(1.35, 0.05, 0);

  scene.add(globeGroup);

  /* =====================================================
     EARTH TEXTURE
  ===================================================== */

  const textureLoader = new THREE.TextureLoader();

  const earthTexture = textureLoader.load(
    new URL("./earth.jpg", import.meta.url).href,
    () => console.log("SAHEB AI: Earth texture loaded."),
    undefined,
    (error) => console.error("Earth texture error:", error)
  );

  earthTexture.colorSpace = THREE.SRGBColorSpace;

  /* =====================================================
     EARTH
  ===================================================== */

  const earthGeometry = new THREE.SphereGeometry(
    1.48,
    128,
    128
  );

  const earthMaterial = new THREE.MeshPhysicalMaterial({
    map: earthTexture,
    color: 0xffffff,
    metalness: 0.15,
    roughness: 0.72,
    clearcoat: 0.5,
    clearcoatRoughness: 0.35
  });

  const earth = new THREE.Mesh(
    earthGeometry,
    earthMaterial
  );

  globeGroup.add(earth);

  /* =====================================================
     WIRE GLOBE
  ===================================================== */

  const wireGlobe = new THREE.Mesh(
    new THREE.SphereGeometry(1.495, 48, 48),

    new THREE.MeshBasicMaterial({
      color: 0x69caff,
      wireframe: true,
      transparent: true,
      opacity: 0.065
    })
  );

  globeGroup.add(wireGlobe);

  /* =====================================================
     ATMOSPHERE
  ===================================================== */

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.58, 96, 96),

    new THREE.ShaderMaterial({

      uniforms: {
        glowColor: {
          value: new THREE.Color(0x258fff)
        }
      },

      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPositionNormal;

        void main() {

          vNormal = normalize(
            normalMatrix * normal
          );

          vPositionNormal = normalize(
            (modelViewMatrix * vec4(position, 1.0)).xyz
          );

          gl_Position =
            projectionMatrix *
            modelViewMatrix *
            vec4(position, 1.0);
        }
      `,

      fragmentShader: `
        uniform vec3 glowColor;

        varying vec3 vNormal;
        varying vec3 vPositionNormal;

        void main() {

          float intensity = pow(
            0.72 - dot(vNormal, vPositionNormal),
            3.0
          );

          gl_FragColor = vec4(
            glowColor,
            intensity * 0.72
          );
        }
      `,

      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    })
  );

  globeGroup.add(atmosphere);

  /* =====================================================
     OUTER GLOW
  ===================================================== */

  const outerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1.68, 64, 64),

    new THREE.MeshBasicMaterial({
      color: 0x1769c4,
      transparent: true,
      opacity: 0.045,
      side: THREE.BackSide,
      depthWrite: false
    })
  );

  globeGroup.add(outerGlow);

  /* =====================================================
     ORBIT SYSTEM
  ===================================================== */

  const orbitGroup = new THREE.Group();

  globeGroup.add(orbitGroup);

  function createOrbit(
    radius,
    color,
    opacity,
    rotation
  ) {

    const ring = new THREE.Mesh(

      new THREE.TorusGeometry(
        radius,
        0.006,
        8,
        180
      ),

      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity
      })
    );

    ring.rotation.set(
      rotation.x,
      rotation.y,
      rotation.z
    );

    orbitGroup.add(ring);

    return ring;
  }

  const orbitOne = createOrbit(
    1.9,
    0x65d9ff,
    0.45,
    { x: 1.1, y: 0.2, z: 0.3 }
  );

  const orbitTwo = createOrbit(
    2.05,
    0xffd37a,
    0.3,
    { x: 0.4, y: 1.1, z: 0.7 }
  );

  const orbitThree = createOrbit(
    2.22,
    0x348fff,
    0.18,
    { x: 1.6, y: 0.3, z: 0.1 }
  );

  /* =====================================================
     PREMIUM DOT RING
  ===================================================== */

  const dotRing = new THREE.Group();

  orbitOne.add(dotRing);

  const dotCount = 36;

  for (let i = 0; i < dotCount; i++) {

    const angle =
      (i / dotCount) * Math.PI * 2;

    const dot = new THREE.Mesh(

      new THREE.SphereGeometry(
        i % 4 === 0 ? 0.042 : 0.023,
        12,
        12
      ),

      new THREE.MeshBasicMaterial({
        color: i % 4 === 0
          ? 0xffd37a
          : 0x65d9ff
      })
    );

    dot.position.set(
      Math.cos(angle) * 1.9,
      Math.sin(angle) * 1.9,
      0
    );

    dotRing.add(dot);
  }

  /* =====================================================
     CINEMATIC STAR FIELD
  ===================================================== */

  const starCount = 2500;

  const starPositions = new Float32Array(
    starCount * 3
  );

  for (let i = 0; i < starCount; i++) {

    const index = i * 3;

    starPositions[index] =
      (Math.random() - 0.5) * 20;

    starPositions[index + 1] =
      (Math.random() - 0.5) * 13;

    starPositions[index + 2] =
      (Math.random() - 0.5) * 12 - 2;
  }

  const starGeometry = new THREE.BufferGeometry();

  starGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(starPositions, 3)
  );

  const stars = new THREE.Points(

    starGeometry,

    new THREE.PointsMaterial({
      color: 0xa9dfff,
      size: 0.018,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    })
  );

  scene.add(stars);

  /* =====================================================
     FLOATING LEARNING TYPOGRAPHY
  ===================================================== */

  const floatingGroup = new THREE.Group();

  scene.add(floatingGroup);

  const symbols = [
    "SAHEB AI",
    "શિક્ષણ",
    "વિદ્યા",
    "ज्ञान",
    "LEARNING",
    "SUCCESS",
    "DREAM",
    "∞",
    "AI",
    "π",
    "ज्ञानम्",
    "FUTURE",
    "CREATE",
    "શાળાથી સફળતા સુધી",
    "DISCOVER",
    "INNOVATION"
  ];

  function createTextSprite(text, color) {

    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 256;

    const context = canvas.getContext("2d");

    context.clearRect(0, 0, 1024, 256);

    context.font = "bold 54px Arial";

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.shadowColor = color;
    context.shadowBlur = 24;

    context.fillStyle = color;

    context.fillText(text, 512, 128);

    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });

    const sprite = new THREE.Sprite(material);

    sprite.scale.set(1.8, 0.45, 1);

    return sprite;
  }

  const floatingSprites = [];

  symbols.forEach((symbol, index) => {

    const color = index % 3 === 0
      ? "#ffd37a"
      : "#75dfff";

    const sprite = createTextSprite(
      symbol,
      color
    );

    const angle =
      (index / symbols.length) * Math.PI * 2;

    const radius = 2.8 + Math.random() * 1.7;

    sprite.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * 2.1,
      (Math.random() - 0.5) * 3
    );

    floatingGroup.add(sprite);

    floatingSprites.push({
      sprite,
      baseX: sprite.position.x,
      baseY: sprite.position.y,
      speed: 0.35 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2
    });
  });

  /* =====================================================
     GOLDEN + BLUE PARTICLES
  ===================================================== */

  function createParticleField(
    count,
    color,
    size,
    opacity,
    spread
  ) {

    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {

      const index = i * 3;

      positions[index] =
        (Math.random() - 0.5) * spread.x;

      positions[index + 1] =
        (Math.random() - 0.5) * spread.y;

      positions[index + 2] =
        (Math.random() - 0.5) * spread.z;
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      color,
      size,
      transparent: true,
      opacity,
      sizeAttenuation: true,
      depthWrite: false
    });

    const field = new THREE.Points(
      geometry,
      material
    );

    scene.add(field);

    return field;
  }

  const goldenParticles = createParticleField(
    350,
    0xffd37a,
    0.025,
    0.65,
    { x: 12, y: 8, z: 6 }
  );

  const blueParticles = createParticleField(
    450,
    0x55caff,
    0.022,
    0.55,
    { x: 14, y: 9, z: 7 }
  );

  /* =====================================================
     CINEMATIC LIGHT TRAILS
  ===================================================== */

  const trailGroup = new THREE.Group();

  scene.add(trailGroup);

  function createLightTrail(
    radius,
    color,
    opacity,
    startAngle
  ) {

    const points = [];

    for (let i = 0; i <= 100; i++) {

      const angle =
        startAngle + (i / 100) * Math.PI * 1.5;

      const x = Math.cos(angle) * radius;

      const y = Math.sin(angle) * radius * 0.5;

      const z = Math.sin(angle * 1.4) * 0.45;

      points.push(
        new THREE.Vector3(x, y, z)
      );
    }

    const curve = new THREE.CatmullRomCurve3(points);

    const geometry = new THREE.BufferGeometry()
      .setFromPoints(curve.getPoints(150));

    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity
    });

    const line = new THREE.Line(
      geometry,
      material
    );

    trailGroup.add(line);

    return line;
  }

  createLightTrail(
    3.1,
    0x338dff,
    0.24,
    0
  );

  createLightTrail(
    3.5,
    0xffd37a,
    0.17,
    2
  );

  createLightTrail(
    4.0,
    0x55caff,
    0.12,
    4
  );

  /* =====================================================
     MOUSE INTERACTION
  ===================================================== */

  let mouseX = 0;
  let mouseY = 0;

  let targetMouseX = 0;
  let targetMouseY = 0;

  function onPointerMove(event) {

    const rect = container.getBoundingClientRect();

    targetMouseX =
      ((event.clientX - rect.left) / rect.width) * 2 - 1;

    targetMouseY =
      -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  container.addEventListener(
    "pointermove",
    onPointerMove
  );

  /* =====================================================
     ANIMATION
  ===================================================== */

  const clock = new THREE.Clock();

  let animationFrameId = null;

  let isDisposed = false;

  function animate() {

    if (isDisposed) return;

    animationFrameId = requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    const elapsed = clock.elapsedTime;

    /* EARTH ROTATION */

    earth.rotation.y += delta * 0.075;

    wireGlobe.rotation.y = earth.rotation.y;

    /* MOUSE SMOOTH MOVEMENT */

    mouseX = THREE.MathUtils.lerp(
      mouseX,
      targetMouseX,
      0.035
    );

    mouseY = THREE.MathUtils.lerp(
      mouseY,
      targetMouseY,
      0.035
    );

    globeGroup.rotation.y =
      mouseX * 0.12;

    globeGroup.rotation.x =
      mouseY * 0.07;

    /* ORBIT ANIMATION */

    orbitGroup.rotation.y = elapsed * 0.045;

    orbitOne.rotation.z =
      Math.sin(elapsed * 0.2) * 0.08;

    orbitTwo.rotation.x =
      1.1 + Math.sin(elapsed * 0.15) * 0.08;

    orbitThree.rotation.y =
      0.3 + Math.sin(elapsed * 0.18) * 0.1;

    /* DOT RING */

    dotRing.rotation.z = elapsed * 0.12;

    /* FLOATING TEXT */

    floatingSprites.forEach((item) => {

      item.sprite.position.y =
        item.baseY +
        Math.sin(
          elapsed * item.speed + item.phase
        ) * 0.16;

      item.sprite.position.x =
        item.baseX +
        Math.sin(
          elapsed * 0.25 + item.phase
        ) * 0.08;
    });

    /* STAR MOVEMENT */

    stars.rotation.y = elapsed * 0.008;

    stars.rotation.x = Math.sin(elapsed * 0.1) * 0.015;

    /* PARTICLE MOVEMENT */

    goldenParticles.rotation.y = elapsed * 0.009;

    blueParticles.rotation.y = -elapsed * 0.012;

    goldenParticles.rotation.x =
      Math.sin(elapsed * 0.2) * 0.025;

    /* LIGHT TRAILS */

    trailGroup.rotation.y = elapsed * 0.025;

    /* BREATHING LIGHT */

    blueLight.intensity =
      30 + Math.sin(elapsed * 1.2) * 5;

    goldLight.intensity =
      18 + Math.sin(elapsed * 0.8) * 3;

    renderer.render(scene, camera);
  }

  animate();

  /* =====================================================
     RESPONSIVE RESIZE
  ===================================================== */

  function resizeScene() {

    if (isDisposed) return;

    const width = container.clientWidth;

    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.7)
    );
  }

  window.addEventListener("resize", resizeScene);

  const resizeObserver = new ResizeObserver(
    resizeScene
  );

  resizeObserver.observe(container);

  /* =====================================================
     CLEANUP
  ===================================================== */

  function dispose() {

    if (isDisposed) return;

    isDisposed = true;

    cancelAnimationFrame(animationFrameId);

    window.removeEventListener(
      "resize",
      resizeScene
    );

    container.removeEventListener(
      "pointermove",
      onPointerMove
    );

    resizeObserver.disconnect();

    scene.traverse((object) => {

      if (object.geometry) {
        object.geometry.dispose();
      }

      if (object.material) {

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => {

          if (material.map) {
            material.map.dispose();
          }

          material.dispose();
        });
      }
    });

    earthTexture.dispose();

    renderer.dispose();

    renderer.domElement.remove();

    console.log("SAHEB AI: Cinematic scene disposed.");
  }

  console.log(
    "SAHEB AI: Premium Cinematic 3D initialized."
  );

  return { dispose };
}