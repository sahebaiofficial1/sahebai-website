import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* =====================================================
   SAHEB AI — CINEMATIC FX
   1) વહેતા પ્રકાશના પટ્ટા (light ribbons) આખા page પર
   2) Scroll સાથે ફરતો ચમકતો "S" cube
   3) Heading નું scramble + blur reveal
===================================================== */

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = window.innerWidth < 760;

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}

/* ---------- 1 + 2 : ribbons + cube ---------- */
function initRibbons() {
  if (!webglOK()) return;

  const canvas = document.createElement("canvas");
  canvas.id = "fx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !mobile,
    powerPreference: mobile ? "low-power" : "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 0.8 : 1.4));
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  /* ribbons : full-screen shader */
  const ribScene = new THREE.Scene();
  const ribCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uPower: { value: 0.0 }
  };
  const FIL = mobile ? 3 : 9;
  const ribMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime,uScroll,uPower;
      uniform vec2 uRes,uMouse;
      const vec3 GOLD=vec3(1.0,.83,.48);
      const vec3 CYAN=vec3(.43,.88,1.0);
      const vec3 BLUE=vec3(.22,.35,1.0);
      float curve(float x,float i,float t,float sc){
        float p=i*2.1+sc*5.0;
        float y=.5+.20*sin(x*2.2+t*.35+p)+.09*sin(x*5.1-t*.5+p*1.7)+.035*sin(x*11.0+t*.9+p);
        y+=.16*sin(sc*6.2831+i*1.9);
        return y;
      }
      void main(){
        vec2 uv=vUv;float asp=uRes.x/uRes.y;
        float x=uv.x*asp;
        vec3 col=vec3(0.);float a=0.;
        for(int r=0;r<3;r++){
          float fr=float(r);
          float c0=curve(x,fr,uTime,uScroll);
          float w=.020+.030*(.5+.5*sin(x*1.3+fr*2.0+uTime*.3));
          vec3 base=r==0?GOLD:(r==1?CYAN:BLUE);
          for(int k=0;k<${FIL};k++){
            float fk=float(k)/float(${FIL}-1)-.5;
            float yy=curve(x+fk*.12,fr,uTime+fk*1.5,uScroll)+fk*w*2.6;
            float d=abs(uv.y-yy);
            float line=exp(-d*d/(.00006+.00002*float(k%3)));
            float env=.55+.45*sin(x*3.0+fr*1.7+fk*4.0+uTime*.6);
            float s=line*env*.55;
            col+=base*s;a+=s;
          }
          float d0=abs(uv.y-c0);
          float glow=exp(-d0*d0/(w*w*5.0))*.20;
          col+=base*glow;a+=glow;
        }
        float m=distance(uv*vec2(asp,1.),uMouse*vec2(asp,1.));
        col+=GOLD*exp(-m*m*18.)*.10;a+=exp(-m*m*18.)*.10;
        a=clamp(a,0.,1.)*uPower;
        gl_FragColor=vec4(col*uPower,a);
      }`
  });
  ribScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ribMat));

  /* cube */
  const cubeScene = new THREE.Scene();
  const cubeCam = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  cubeCam.position.set(0, 0, 7);

  const tex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(128, 110, 10, 128, 128, 190);
    grd.addColorStop(0, "#ffe7a6");
    grd.addColorStop(0.5, "#f2b84a");
    grd.addColorStop(1, "#a8661a");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#061126";
    g.font = '900 150px Orbitron, Inter, Arial';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("S", 128, 138);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  })();

  /* ---------- SAHEB robot ---------- */
  const white = new THREE.MeshPhysicalMaterial({ color: 0xf1f5ff, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 });
  const goldM = new THREE.MeshPhysicalMaterial({ color: 0xf2b84a, roughness: 0.25, metalness: 0.7, clearcoat: 1, emissive: 0x6b3d00, emissiveIntensity: 0.4 });
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x050b1a, roughness: 0.08, metalness: 0.4, clearcoat: 1 });
  const eyeM = new THREE.MeshBasicMaterial({ color: 0x7fe9ff });
  const cube = new THREE.Group(); // (નામ જૂનું જ રાખ્યું છે: આખો robot)
  const bodyG = new THREE.Group();
  cube.add(bodyG);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.5, 8, 20), white);
  body.position.y = -0.55;
  bodyG.add(body);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.035, 12, 40), goldM);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = -0.38;
  bodyG.add(belt);
  const chest = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), new THREE.MeshBasicMaterial({ map: tex }));
  chest.position.set(0, -0.62, 0.465);
  bodyG.add(chest);
  const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.022, 10, 36), goldM);
  chestRing.position.copy(chest.position);
  bodyG.add(chestRing);
  // head
  const head = new THREE.Group();
  head.position.y = 0.3;
  bodyG.add(head);
  head.add(new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.9, 0.9, 6, 0.32), white));
  const visor = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.52, 0.12, 5, 0.2), dark);
  visor.position.set(0, 0.0, 0.42);
  head.add(visor);
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.0, 0.5);
  head.add(eyes);
  const eyeL = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.14, 4, 10), eyeM);
  const eyeR = eyeL.clone();
  eyeL.position.x = -0.22;
  eyeR.position.x = 0.22;
  eyes.add(eyeL, eyeR);
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.14, 24), goldM);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(sx * 0.62, 0, 0);
    head.add(ear);
  }
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 10), white);
  ant.position.y = 0.6;
  head.add(ant);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffd37a }));
  bulb.position.y = 0.78;
  head.add(bulb);
  // arms
  const mkArm = (sx) => {
    const g = new THREE.Group();
    g.position.set(sx * 0.6, -0.35, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.4, 6, 12), white);
    arm.position.y = -0.25;
    g.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), goldM);
    hand.position.y = -0.55;
    g.add(hand);
    bodyG.add(g);
    return g;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  armL.rotation.z = 0.25;
  armR.rotation.z = -0.25;
  // jet glow
  const jet = new THREE.Mesh(
    new THREE.ConeGeometry(0.3, 0.6, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x6de1ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  jet.rotation.x = Math.PI;
  jet.position.y = -1.45;
  bodyG.add(jet);
  cubeScene.add(cube);
  cubeScene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const l1 = new THREE.PointLight(0x6de1ff, 60, 20);
  l1.position.set(-3, 2, 4);
  const l2 = new THREE.PointLight(0xffd37a, 80, 20);
  l2.position.set(3, -2, 4);
  cubeScene.add(l1, l2);

  const halo = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,211,122,.45)");
    gr.addColorStop(0.4, "rgba(255,211,122,.25)");
    gr.addColorStop(1, "rgba(255,211,122,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(c),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true
      })
    );
    s.scale.set(5, 5, 1);
    return s;
  })();
  cubeScene.add(halo);

  function resize() {
    const w = window.innerWidth,
      h = window.innerHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
    cubeCam.aspect = w / h;
    cubeCam.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    },
    { passive: true }
  );

  let scrollP = 0,
    scrollT = 0,
    lastY = window.scrollY,
    vel = 0,
    spin = 0.4;
  const clock = new THREE.Clock();
  let running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) loop();
  });

  let lastFrame = 0, frameId = 0;
  function loop(now = 0) {
    if (!running) return;
    cancelAnimationFrame(frameId); // never keep two loops running
    frameId = requestAnimationFrame(loop);
    if (mobile && now && now - lastFrame < 32) return; // about 30 frames a second on phones
    lastFrame = now;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollT = window.scrollY / max;
    scrollP += (scrollT - scrollP) * Math.min(1, dt * 4);
    vel += ((window.scrollY - lastY) - vel) * Math.min(1, dt * 6);
    lastY = window.scrollY;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;

    // ribbons : hero માં હળવા, નીચે જતાં વધુ તેજસ્વી
    const inHero = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
    uniforms.uPower.value += ((0.35 + 0.65 * inHero) - uniforms.uPower.value) * 0.05;
    uniforms.uTime.value = t;
    uniforms.uScroll.value = scrollP;
    uniforms.uMouse.value.set(mouse.x, mouse.y);

    // cube : hero પછી દેખાય, scroll સાથે જમણે-ડાબે સરકે
    const show = Math.max(0, Math.min(1, (window.scrollY - window.innerHeight * 0.55) / (window.innerHeight * 0.5)));
    const sway = Math.sin(scrollP * Math.PI * 5);
    const spread = mobile ? 0.85 : 3.15;
    cube.position.x += (sway * spread - cube.position.x) * Math.min(1, dt * 2.5);
    cube.position.y = Math.sin(t * 1.1) * 0.12 + Math.cos(scrollP * 9) * 0.55;
    const sc = (mobile ? 0.36 : 0.56) * (0.4 + 0.6 * show);
    cube.scale.setScalar(sc);
    const dir = Math.sign(sway) || 1;
    cube.rotation.y += ((-dir * 0.45 + (mouse.x - 0.5) * 0.5) - cube.rotation.y) * Math.min(1, dt * 3);
    cube.rotation.z += ((-Math.max(-1, Math.min(1, vel * 0.01)) * 0.25) - cube.rotation.z) * Math.min(1, dt * 4);
    head.rotation.y = (mouse.x - 0.5) * 0.9 - cube.rotation.y * 0.4;
    head.rotation.x = -(mouse.y - 0.5) * 0.5;
    const blink = (t % 3.4) > 3.28 ? 0.1 : 1;
    eyes.scale.y += (blink - eyes.scale.y) * 0.5;
    armR.rotation.z = -0.25 - (0.9 + Math.sin(t * 7) * 0.35) * (0.5 + 0.5 * Math.sin(t * 0.8 - 1));
    armL.rotation.z = 0.25 + Math.sin(t * 1.3) * 0.08;
    bodyG.position.y = Math.sin(t * 2) * 0.06;
    bulb.scale.setScalar(1 + 0.25 * Math.sin(t * 5));
    jet.scale.y = 1 + 0.25 * Math.sin(t * 9);
    spin = 0;
    halo.position.copy(cube.position);
    halo.material.opacity = show;
    cube.visible = show > 0.01;
    halo.visible = cube.visible;

    renderer.clear();
    renderer.render(ribScene, ribCam);
    if (cube.visible) {
      renderer.clearDepth();
      renderer.render(cubeScene, cubeCam);
    }
  }
  if (document.fonts && document.fonts.load) {
    document.fonts.load('900 40px Orbitron').finally(() => {
      tex.needsUpdate = true;
    });
  }
  loop();
}

/* ---------- 3 : heading scramble + blur reveal ---------- */
const POOL = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%&*+";
function scrambleEl(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.nodeValue.trim()) nodes.push({ n, txt: n.nodeValue });
  }
  const total = nodes.reduce((s, o) => s + o.txt.length, 0);
  const dur = Math.min(1400, 500 + total * 22);
  const t0 = performance.now();
  el.style.willChange = "filter, opacity";
  function frame(now) {
    const p = Math.min(1, (now - t0) / dur);
    let idx = 0;
    for (const o of nodes) {
      let out = "";
      for (let i = 0; i < o.txt.length; i++, idx++) {
        const ch = o.txt[i];
        const at = (idx / Math.max(1, total)) * 0.75;
        if (p >= at + 0.25 || ch === " " || ch.charCodeAt(0) > 127) out += ch;
        else out += POOL[(Math.random() * POOL.length) | 0];
      }
      o.n.nodeValue = out;
    }
    el.style.filter = `blur(${((1 - p) * 8).toFixed(1)}px)`;
    el.style.opacity = String(0.25 + 0.75 * Math.min(1, p * 1.6));
    if (p < 1) requestAnimationFrame(frame);
    else {
      nodes.forEach((o) => (o.n.nodeValue = o.txt));
      el.style.filter = "";
      el.style.opacity = "";
      el.style.willChange = "";
    }
  }
  requestAnimationFrame(frame);
}

function initScramble() {
  const els = document.querySelectorAll("h1, h2, .section-eyebrow");
  if (!els.length) return;
  els.forEach((el) => {
    el.style.opacity = "0";
  });
  const run = (el) => scrambleEl(el);
  if (!("IntersectionObserver" in window)) {
    els.forEach(run);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          run(e.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  els.forEach((el) => io.observe(el));
}

function start() {
  if (!reduce) {
    initRibbons();
    initScramble();
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
