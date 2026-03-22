import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";

// ─── PLANT CONFIGS ────────────────────────────────────────────────────────────
const PLANT_CONFIGS = {
  Travel:      { emoji: "🌴", color: 0x2d8a4e, trunkColor: 0x8B4513, buildFn: "buildPalmTree",   label: "Travel" },
  Family:      { emoji: "🌳", color: 0x1a6b3a, trunkColor: 0x6B3A2A, buildFn: "buildOakTree",    label: "Family" },
  Achievement: { emoji: "🌸", color: 0xff69b4, trunkColor: 0x8B5E3C, buildFn: "buildFlowerTree", label: "Achievement" },
  Friends:     { emoji: "🌿", color: 0x4caf50, trunkColor: 0x5D4037, buildFn: "buildBushPlant",  label: "Friends" },
  Self:        { emoji: "🌻", color: 0xFFC107, trunkColor: 0x388E3C, buildFn: "buildSunflower",  label: "Self Growth" },
};

// ─── PLANT BUILDERS ──────────────────────────────────────────────────────────
function buildPalmTree(scene, x, z, size) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05 * size, 0.1 * size, 1.4 * size, 8),
    new THREE.MeshLambertMaterial({ color: 0x8B4513 })
  );
  trunk.position.y = 0.7 * size;
  trunk.castShadow = true;
  group.add(trunk);
  const fc = [0x2d8a4e, 0x3aaf5c, 0x1f6b38];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const frond = new THREE.Mesh(
      new THREE.ConeGeometry(0.15 * size, 0.7 * size, 6),
      new THREE.MeshLambertMaterial({ color: fc[i % 3] })
    );
    frond.position.set(Math.cos(a) * 0.35 * size, 1.55 * size, Math.sin(a) * 0.35 * size);
    frond.rotation.z = Math.cos(a) * 0.7;
    frond.rotation.x = Math.sin(a) * 0.7;
    frond.castShadow = true;
    group.add(frond);
  }
  group.position.set(x, 0, z);
  group.scale.set(0.01, 0.01, 0.01);
  scene.add(group);
  return group;
}

function buildOakTree(scene, x, z, size) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * size, 0.14 * size, 1.0 * size, 8),
    new THREE.MeshLambertMaterial({ color: 0x6B3A2A })
  );
  trunk.position.y = 0.5 * size;
  trunk.castShadow = true;
  group.add(trunk);
  const cc = [0x1a6b3a, 0x2e8b57, 0x145a32];
  [{ r: 0.55, y: 1.15 }, { r: 0.45, y: 1.5 }, { r: 0.3, y: 1.8 }].forEach((l, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(l.r * size, 10, 8),
      new THREE.MeshLambertMaterial({ color: cc[i] })
    );
    m.position.y = l.y * size;
    m.scale.y = 0.85;
    m.castShadow = true;
    group.add(m);
  });
  group.position.set(x, 0, z);
  group.scale.set(0.01, 0.01, 0.01);
  scene.add(group);
  return group;
}

function buildFlowerTree(scene, x, z, size) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06 * size, 0.1 * size, 0.9 * size, 8),
    new THREE.MeshLambertMaterial({ color: 0x8B5E3C })
  );
  trunk.position.y = 0.45 * size;
  trunk.castShadow = true;
  group.add(trunk);
  const bc = [0xff69b4, 0xff1493, 0xffb6c1, 0xff85c2];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = (0.2 + Math.random() * 0.25) * size;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.18 * size, 8, 6),
      new THREE.MeshLambertMaterial({ color: bc[i % 4] })
    );
    m.position.set(Math.cos(a) * r, (0.9 + Math.random() * 0.5) * size, Math.sin(a) * r);
    m.castShadow = true;
    group.add(m);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.28 * size, 10, 8),
    new THREE.MeshLambertMaterial({ color: 0xff69b4 })
  );
  center.position.y = 1.1 * size;
  group.add(center);
  group.position.set(x, 0, z);
  group.scale.set(0.01, 0.01, 0.01);
  scene.add(group);
  return group;
}

function buildBushPlant(scene, x, z, size) {
  const group = new THREE.Group();
  const bushColors = [0x4caf50, 0x388e3c, 0x66bb6a, 0x2e7d32];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = 0.2 * size + Math.random() * 0.2 * size;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry((0.2 + Math.random() * 0.15) * size, 8, 6),
      new THREE.MeshLambertMaterial({ color: bushColors[i % 4] })
    );
    m.position.set(Math.cos(a) * r, (0.15 + Math.random() * 0.2) * size, Math.sin(a) * r);
    m.castShadow = true;
    group.add(m);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.28 * size, 10, 8),
    new THREE.MeshLambertMaterial({ color: 0x4caf50 })
  );
  center.position.y = 0.25 * size;
  group.add(center);
  group.position.set(x, 0, z);
  group.scale.set(0.01, 0.01, 0.01);
  scene.add(group);
  return group;
}

function buildSunflower(scene, x, z, size) {
  const group = new THREE.Group();
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04 * size, 0.05 * size, 1.0 * size, 6),
    new THREE.MeshLambertMaterial({ color: 0x388E3C })
  );
  stem.position.y = 0.5 * size;
  group.add(stem);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(0.12 * size, 6, 5),
      new THREE.MeshLambertMaterial({ color: 0xFFC107 })
    );
    petal.scale.set(0.6, 1.2, 0.4);
    petal.position.set(Math.cos(a) * 0.28 * size, 1.02 * size, Math.sin(a) * 0.28 * size);
    group.add(petal);
  }
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18 * size, 0.18 * size, 0.08 * size, 12),
    new THREE.MeshLambertMaterial({ color: 0x4E342E })
  );
  disc.position.y = 1.04 * size;
  group.add(disc);
  group.position.set(x, 0, z);
  group.scale.set(0.01, 0.01, 0.01);
  scene.add(group);
  return group;
}

const BUILDERS = { buildPalmTree, buildOakTree, buildFlowerTree, buildBushPlant, buildSunflower };

// ─── EASING ──────────────────────────────────────────────────────────────────
function easeOutElastic(x) {
  const c4 = (2 * Math.PI) / 3;
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
}

// ─── BUTTERFLY ───────────────────────────────────────────────────────────────
function createButterfly(scene) {
  const group = new THREE.Group();
  const wingColors = [0xff69b4, 0xffa500, 0x9b59b6, 0x3498db, 0xff6b6b, 0x2ecc71];
  const col = wingColors[Math.floor(Math.random() * wingColors.length)];
  const wingMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  const lowerMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72, side: THREE.DoubleSide });

  for (let side = -1; side <= 1; side += 2) {
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), wingMat.clone());
    w.scale.set(1.0, 0.42, 0.1);
    w.position.set(side * 0.19, 0, 0);
    group.add(w);
    const lw = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), lowerMat.clone());
    lw.scale.set(0.88, 0.32, 0.09);
    lw.position.set(side * 0.17, -0.11, 0);
    group.add(lw);
  }
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.018, 0.26, 5),
    new THREE.MeshBasicMaterial({ color: 0x2c1810 })
  );
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const startX = (Math.random() - 0.5) * 12;
  const startZ = (Math.random() - 0.5) * 12;
  group.position.set(startX, 1.8 + Math.random() * 2, startZ);
  group.scale.setScalar(0.5);
  scene.add(group);

  return {
    group,
    phase: Math.random() * Math.PI * 2,
    speed: 0.007 + Math.random() * 0.006,
    orbitRadius: 1.2 + Math.random() * 2.5,
    orbitCenter: new THREE.Vector3(startX, 0, startZ),
    orbitAngle: Math.random() * Math.PI * 2,
    targetHeight: 1.5 + Math.random() * 2.5,
    wingPhase: Math.random() * Math.PI * 2,
    wanderTimer: 0,
    wanderInterval: 90 + Math.random() * 140,
  };
}

// ─── PETAL ───────────────────────────────────────────────────────────────────
function createPetal(scene) {
  const colors = [0xff69b4, 0xffb6c1, 0xff85c2, 0xffc0cb, 0xffa0b4, 0xffe0f0];
  const geo = new THREE.SphereGeometry(0.055 + Math.random() * 0.045, 5, 4);
  const mat = new THREE.MeshBasicMaterial({
    color: colors[Math.floor(Math.random() * colors.length)],
    transparent: true, opacity: 0.82
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.set(1, 0.38, 0.48);
  const x = (Math.random() - 0.5) * 14;
  const z = (Math.random() - 0.5) * 14;
  mesh.position.set(x, 5 + Math.random() * 3, z);
  mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
  scene.add(mesh);
  return {
    mesh,
    vx: (Math.random() - 0.5) * 0.011,
    vz: (Math.random() - 0.5) * 0.011,
    vy: -(0.007 + Math.random() * 0.007),
    spin: (Math.random() - 0.5) * 0.07,
    spinY: (Math.random() - 0.5) * 0.05,
    alive: true,
  };
}

// ─── CHARACTER ───────────────────────────────────────────────────────────────
function createCharacter(scene) {
  const group = new THREE.Group();

  // Body
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.16, 0.44, 8),
    new THREE.MeshLambertMaterial({ color: 0x4a90d9 })
  );
  body.position.y = 0.5;
  body.castShadow = true;
  group.add(body);

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 10, 8),
    new THREE.MeshLambertMaterial({ color: 0xffd5a0 })
  );
  head.position.y = 0.86;
  head.castShadow = true;
  group.add(head);

  // Hat brim + top
  const hatBrim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.23, 0.04, 10),
    new THREE.MeshLambertMaterial({ color: 0xd4a017 })
  );
  hatBrim.position.y = 1.0;
  group.add(hatBrim);
  const hatTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.17, 0.21, 10),
    new THREE.MeshLambertMaterial({ color: 0xd4a017 })
  );
  hatTop.position.y = 1.14;
  group.add(hatTop);

  // Arms
  const armMat = new THREE.MeshLambertMaterial({ color: 0x4a90d9 });
  for (let side = -1; side <= 1; side += 2) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.3, 6), armMat);
    arm.position.set(side * 0.21, 0.55, 0);
    arm.rotation.z = side * 0.48;
    group.add(arm);
  }

  // Legs
  const legMat = new THREE.MeshLambertMaterial({ color: 0x2c5282 });
  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.31, 6), legMat);
  legL.position.set(-0.09, 0.16, 0);
  legL.castShadow = true;
  group.add(legL);
  const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.31, 6), legMat);
  legR.position.set(0.09, 0.16, 0);
  legR.castShadow = true;
  group.add(legR);

  // Watering can
  const canBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.065, 0.17, 8),
    new THREE.MeshLambertMaterial({ color: 0xe8a020 })
  );
  canBody.position.set(0.33, 0.54, 0.1);
  canBody.rotation.z = -0.5;
  group.add(canBody);
  const spout = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.032, 0.2, 6),
    new THREE.MeshLambertMaterial({ color: 0xc8901a })
  );
  spout.position.set(0.46, 0.43, 0.1);
  spout.rotation.z = -1.1;
  group.add(spout);

  group.scale.setScalar(0.72);
  group.position.set(0, 0, 5);
  scene.add(group);

  return { group, legL, legR, pathAngle: 0, pathRadius: 5, speed: 0.007, legPhase: 0, direction: 1 };
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
const GardenScene3D = ({ memories = [], selectedMemory, onSelectMemory }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const plantsRef = useRef([]);
  const butterfliesRef = useRef([]);
  const petalsRef = useRef([]);
  const characterRef = useRef(null);
  const frameRef = useRef(null);
  const mouseRef = useRef(new THREE.Vector2());
  const raycasterRef = useRef(new THREE.Raycaster());
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const cameraAngleRef = useRef({ theta: 0.4, phi: 1.1, radius: 12 });
  const growthRef = useRef([]);
  const lightingRef = useRef({});
  const skyRef = useRef(null);
  const sunMeshRef = useRef(null);
  const moonMeshRef = useRef(null);
  const starsRef = useRef([]);
  const cloudGroupRef = useRef(null);

  const [tooltip, setTooltip] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [timeOfDay, setTimeOfDay] = useState("day");

  const getGridPosition = useCallback((index) => {
    const cols = 6, spacing = 2.2;
    const col = index % cols, row = Math.floor(index / cols);
    const offsetX = ((cols - 1) / 2) * spacing;
    const seed = (index * 9301 + 49297) % 233280;
    const jx = ((seed / 233280) - 0.5) * 0.35;
    const jz = (((seed * 7 + 1) % 233280) / 233280 - 0.5) * 0.35;
    return { x: col * spacing - offsetX + jx, z: row * spacing - 1.5 + jz };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    const W = mount.clientWidth, H = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);
    scene.fog = new THREE.FogExp2(0x87CEEB, 0.018);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 200);
    const { theta, phi, radius } = cameraAngleRef.current;
    camera.position.set(radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(0, 1, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambient = new THREE.AmbientLight(0xfff8dc, 0.7);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffe0a0, 1.4);
    sun.position.set(8, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = sun.shadow.camera.bottom = -18;
    sun.shadow.camera.right = sun.shadow.camera.top = 18;
    scene.add(sun);
    const moonLight = new THREE.DirectionalLight(0x8899cc, 0.0);
    moonLight.position.set(-8, 12, -6);
    scene.add(moonLight);
    const fill = new THREE.DirectionalLight(0xb0e0ff, 0.35);
    fill.position.set(-6, 5, -8);
    scene.add(fill);
    lightingRef.current = { ambient, sun, moon: moonLight, fill };

    // Sky sphere
    const skyGeo = new THREE.SphereGeometry(80, 20, 14);
    const skyMat = new THREE.MeshBasicMaterial({ color: 0x87ceeb, side: THREE.BackSide });
    const sky = new THREE.Mesh(skyGeo, skyMat);
    scene.add(sky);
    skyRef.current = sky;

    // Sun mesh
    const sunSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd700 })
    );
    sunSphere.position.set(18, 22, -12);
    scene.add(sunSphere);
    sunMeshRef.current = sunSphere;

    // Moon mesh
    const moonSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.0, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xddeeff, transparent: true, opacity: 0 })
    );
    moonSphere.position.set(-18, -10, 12);
    scene.add(moonSphere);
    moonMeshRef.current = moonSphere;

    // Stars
    const stars = [];
    for (let i = 0; i < 220; i++) {
      const star = new THREE.Mesh(
        new THREE.SphereGeometry(0.1 + Math.random() * 0.08, 4, 3),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })
      );
      const phi2 = Math.acos(2 * Math.random() - 1) * 0.5; // upper hemisphere
      const theta2 = Math.random() * Math.PI * 2;
      const r2 = 72;
      star.position.set(r2 * Math.sin(phi2) * Math.cos(theta2), r2 * Math.cos(phi2) * 0.6 + 8, r2 * Math.sin(phi2) * Math.sin(theta2));
      scene.add(star);
      stars.push(star);
    }
    starsRef.current = stars;

    // Ground
    const groundGeo = new THREE.PlaneGeometry(40, 40, 50, 50);
    const posArr = groundGeo.attributes.position.array;
    for (let i = 0; i < posArr.length; i += 3) posArr[i + 2] += (Math.random() - 0.5) * 0.08;
    groundGeo.computeVertexNormals();
    const groundMesh = new THREE.Mesh(groundGeo, new THREE.MeshLambertMaterial({ color: 0x5a9e3a }));
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Grass tufts
    for (let i = 0; i < 80; i++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 11;
      const gx = Math.cos(a) * r, gz = Math.sin(a) * r;
      for (let j = 0; j < 3; j++) {
        const blade = new THREE.Mesh(
          new THREE.ConeGeometry(0.04, 0.22 + Math.random() * 0.14, 4),
          new THREE.MeshLambertMaterial({ color: [0x4caf50, 0x388e3c, 0x66bb6a][j % 3] })
        );
        blade.position.set(gx + (Math.random() - 0.5) * 0.3, 0.12, gz + (Math.random() - 0.5) * 0.3);
        blade.rotation.z = (Math.random() - 0.5) * 0.3;
        scene.add(blade);
      }
    }

    // Clouds
    const cloudGroup = new THREE.Group();
    scene.add(cloudGroup);
    cloudGroupRef.current = cloudGroup;
    for (let i = 0; i < 8; i++) {
      const cx = (Math.random() - 0.5) * 30, cz = (Math.random() - 0.5) * 30, cy = 10 + Math.random() * 7;
      for (let j = 0; j < 6; j++) {
        const cloud = new THREE.Mesh(
          new THREE.SphereGeometry(0.8 + Math.random() * 0.9, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 })
        );
        cloud.position.set(cx + (Math.random() - 0.5) * 3, cy + (Math.random() - 0.5) * 0.8, cz + (Math.random() - 0.5) * 2);
        cloudGroup.add(cloud);
      }
    }

    // Fence
    const fencePostMat = new THREE.MeshLambertMaterial({ color: 0xd4a96a });
    for (let side = 0; side < 4; side++) {
      for (let p = -8; p <= 8; p += 1.3) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 6), fencePostMat);
        if (side === 0) post.position.set(p, 0.55, -9);
        else if (side === 1) post.position.set(9, 0.55, p);
        else if (side === 2) post.position.set(p, 0.55, 9);
        else post.position.set(-9, 0.55, p);
        post.castShadow = true;
        scene.add(post);
      }
    }

    // Plants
    const dirtGeo = new THREE.CircleGeometry(0.5, 12);
    const dirtMat = new THREE.MeshLambertMaterial({ color: 0x8B6914 });
    plantsRef.current = [];
    growthRef.current = [];
    memories.forEach((memory, index) => {
      const { x, z } = getGridPosition(index);
      const config = PLANT_CONFIGS[memory.category] || PLANT_CONFIGS.Self;
      const days = (Date.now() - new Date(memory.createdAt || Date.now())) / 86400000;
      const targetScale = 0.7 + Math.min(0.6, days / 60 * 0.6);
      const dirt = new THREE.Mesh(dirtGeo.clone(), dirtMat.clone());
      dirt.rotation.x = -Math.PI / 2;
      dirt.position.set(x, 0.01, z);
      scene.add(dirt);
      const builder = BUILDERS[config.buildFn];
      const group = builder(scene, x, z, targetScale);
      group.userData = { memory, index, targetScale };
      group.traverse(child => {
        if (child.isMesh) { child.castShadow = true; child.receiveShadow = true; child.userData = { memory, index }; }
      });
      plantsRef.current.push(group);
      growthRef.current.push({ group, targetScale, currentScale: 0.01, delay: index * 100 + 300, elapsed: 0 });
    });

    // Butterflies
    butterfliesRef.current = [];
    const bfCount = Math.min(8, 3 + Math.floor(memories.length / 2));
    for (let i = 0; i < bfCount; i++) butterfliesRef.current.push(createButterfly(scene));

    // Petals
    petalsRef.current = [];

    // Character
    characterRef.current = createCharacter(scene);

    // ── Animation Loop ──
    let t = 0;
    let petalTimer = 0;
    const DAY_LENGTH = 2000;

    const dayColor = new THREE.Color(0x7ec8e3);
    const sunsetColor = new THREE.Color(0xff8c42);
    const nightColor = new THREE.Color(0x080820);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      t++;

      // Day/Night cycle
      const cyclePos = (t % DAY_LENGTH) / DAY_LENGTH;
      const sunAngle = cyclePos * Math.PI * 2 - Math.PI / 2;
      const sunY = Math.sin(sunAngle) * 26;
      const sunX = Math.cos(sunAngle) * 26;
      sunMeshRef.current.position.set(sunX, sunY, -10);
      moonMeshRef.current.position.set(-sunX, -sunY * 0.85, 10);
      lightingRef.current.sun.position.set(sunX, Math.max(0.1, sunY), -10);
      lightingRef.current.moon.position.set(-sunX, Math.max(0.1, -sunY), 10);

      const sunHeight = Math.max(0, Math.min(1, (sunY + 3) / 29));
      const nightness = 1 - sunHeight;
      const isDaytime = sunY > -3;

      // Sky color
      let skyCol;
      if (sunHeight > 0.18) {
        skyCol = dayColor;
      } else if (sunHeight > 0) {
        skyCol = dayColor.clone().lerp(sunsetColor, 1 - sunHeight / 0.18);
      } else {
        skyCol = sunsetColor.clone().lerp(nightColor, Math.min(1, nightness * 2.5));
      }
      scene.background = skyCol.clone();
      skyRef.current.material.color.copy(skyCol);
      scene.fog.color.copy(isDaytime ? dayColor : nightColor);

      lightingRef.current.ambient.intensity = 0.15 + sunHeight * 0.6;
      lightingRef.current.ambient.color.set(isDaytime ? 0xfff8dc : 0x1a2a6c);
      lightingRef.current.sun.intensity = Math.max(0, sunHeight * 1.5);
      lightingRef.current.moon.intensity = Math.max(0, nightness * 0.5);
      lightingRef.current.fill.intensity = Math.max(0, sunHeight * 0.35);

      const starOpacity = Math.max(0, (nightness - 0.25) * 1.8);
      starsRef.current.forEach(s => { s.material.opacity = Math.min(1, starOpacity); });
      sunMeshRef.current.material.opacity = sunHeight;
      moonMeshRef.current.material.opacity = Math.max(0, nightness - 0.08);

      if (t % 60 === 0) setTimeOfDay(isDaytime ? (sunHeight < 0.22 ? "sunset" : "day") : "night");

      // Plant growth animation (elastic pop-in)
      growthRef.current.forEach(g => {
        g.elapsed++;
        if (g.elapsed < g.delay) return;
        if (g.currentScale < g.targetScale) {
          g.currentScale = Math.min(g.targetScale, g.currentScale + 0.014);
          const progress = g.currentScale / g.targetScale;
          g.group.scale.setScalar(easeOutElastic(progress) * g.targetScale);
        }
      });

      // Plant sway
      plantsRef.current.forEach((group, i) => {
        group.rotation.z = Math.sin(t * 0.007 + i * 1.3) * 0.018;
        group.rotation.x = Math.cos(t * 0.005 + i * 0.9) * 0.012;
      });

      // Butterflies
      butterfliesRef.current.forEach((bf) => {
        bf.wanderTimer++;
        if (bf.wanderTimer >= bf.wanderInterval) {
          bf.wanderTimer = 0;
          bf.wanderInterval = 80 + Math.random() * 130;
          if (plantsRef.current.length > 0) {
            const plant = plantsRef.current[Math.floor(Math.random() * plantsRef.current.length)];
            bf.orbitCenter.set(plant.position.x, 0, plant.position.z);
          } else {
            bf.orbitCenter.set((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10);
          }
          bf.targetHeight = 1.0 + Math.random() * 2.5;
          bf.orbitRadius = 0.6 + Math.random() * 2;
        }
        bf.orbitAngle += bf.speed;
        const tx = bf.orbitCenter.x + Math.cos(bf.orbitAngle) * bf.orbitRadius;
        const tz = bf.orbitCenter.z + Math.sin(bf.orbitAngle) * bf.orbitRadius;
        bf.group.position.x += (tx - bf.group.position.x) * 0.045;
        bf.group.position.z += (tz - bf.group.position.z) * 0.045;
        bf.group.position.y += (bf.targetHeight - bf.group.position.y) * 0.03;
        bf.group.position.y += Math.sin(t * 0.09 + bf.phase) * 0.007;

        bf.wingPhase += 0.2;
        const flapAngle = Math.sin(bf.wingPhase) * 0.58;
        bf.group.children.forEach((child, ci) => {
          if (ci === 0) child.rotation.y = flapAngle;
          if (ci === 1) child.rotation.y = -flapAngle;
          if (ci === 2) child.rotation.y = flapAngle * 0.8;
          if (ci === 3) child.rotation.y = -flapAngle * 0.8;
        });

        const dx = tx - bf.group.position.x;
        const dz = tz - bf.group.position.z;
        if (Math.abs(dx) + Math.abs(dz) > 0.001) bf.group.rotation.y = Math.atan2(dx, dz) + Math.PI;
        bf.group.visible = isDaytime;
      });

      // Falling petals
      petalTimer++;
      if (petalTimer > 20 && petalsRef.current.length < 30) {
        petalsRef.current.push(createPetal(scene));
        petalTimer = 0;
      }
      petalsRef.current.forEach((p) => {
        if (!p.alive) return;
        p.mesh.position.x += p.vx + Math.sin(t * 0.038 + p.mesh.id) * 0.003;
        p.mesh.position.y += p.vy;
        p.mesh.position.z += p.vz;
        p.mesh.rotation.x += p.spin;
        p.mesh.rotation.z += p.spinY;
        if (p.mesh.position.y < 0.04) {
          scene.remove(p.mesh);
          p.alive = false;
        }
      });
      petalsRef.current = petalsRef.current.filter(p => p.alive);

      // Walking character
      const ch = characterRef.current;
      if (ch) {
        ch.legPhase += 0.13;
        ch.pathAngle += ch.speed * ch.direction;
        const chX = Math.cos(ch.pathAngle) * ch.pathRadius;
        const chZ = Math.sin(ch.pathAngle) * ch.pathRadius;
        const nextAngle = ch.pathAngle + 0.05 * ch.direction;
        const nX = Math.cos(nextAngle) * ch.pathRadius;
        const nZ = Math.sin(nextAngle) * ch.pathRadius;
        ch.group.position.set(chX, Math.abs(Math.sin(ch.legPhase)) * 0.04, chZ);
        ch.group.rotation.y = Math.atan2(nX - chX, nZ - chZ);
        ch.legL.rotation.x = Math.sin(ch.legPhase) * 0.42;
        ch.legR.rotation.x = -Math.sin(ch.legPhase) * 0.42;
        if (Math.random() < 0.0008) ch.direction *= -1;
      }

      // Cloud drift
      if (cloudGroupRef.current) cloudGroupRef.current.position.x = Math.sin(t * 0.00025) * 3;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frameRef.current);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [memories, getGridPosition]);

  // Camera orbit controls
  useEffect(() => {
    const mount = mountRef.current;
    let mouseMoved = false;

    const updateCamera = () => {
      const { theta, phi, radius } = cameraAngleRef.current;
      cameraRef.current.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
      cameraRef.current.lookAt(0, 1, 0);
    };

    const onMouseDown = (e) => {
      isDraggingRef.current = true;
      mouseMoved = false;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e) => {
      if (isDraggingRef.current) {
        const dx = e.clientX - lastMouseRef.current.x;
        const dy = e.clientY - lastMouseRef.current.y;
        if (Math.abs(dx) + Math.abs(dy) > 2) mouseMoved = true;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
        cameraAngleRef.current.theta -= dx * 0.008;
        cameraAngleRef.current.phi = Math.max(0.28, Math.min(1.42, cameraAngleRef.current.phi + dy * 0.008));
        updateCamera();
        return;
      }
      const rect = mount.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const objs = [];
      plantsRef.current.forEach(g => g.traverse(c => { if (c.isMesh) objs.push(c); }));
      const hits = raycasterRef.current.intersectObjects(objs);
      if (hits.length > 0 && hits[0].object.userData.memory) {
        setTooltip(hits[0].object.userData.memory);
        setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      } else {
        setTooltip(null);
      }
    };
    const onMouseUp = () => { isDraggingRef.current = false; };
    const onClick = (e) => {
      if (mouseMoved) return;
      const rect = mount.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const objs = [];
      plantsRef.current.forEach(g => g.traverse(c => { if (c.isMesh) objs.push(c); }));
      const hits = raycasterRef.current.intersectObjects(objs);
      if (hits.length > 0 && hits[0].object.userData.memory) onSelectMemory(hits[0].object.userData.memory);
    };
    const onWheel = (e) => {
      cameraAngleRef.current.radius = Math.max(5, Math.min(22, cameraAngleRef.current.radius + e.deltaY * 0.02));
      updateCamera();
    };

    mount.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    mount.addEventListener("click", onClick);
    mount.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      mount.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      mount.removeEventListener("click", onClick);
      mount.removeEventListener("wheel", onWheel);
    };
  }, [onSelectMemory]);

  const timeIcon = { day: "☀️", sunset: "🌅", night: "🌙" }[timeOfDay];

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-green-300">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute top-4 left-4 bg-black/40 text-white text-xs px-3 py-2 rounded-xl backdrop-blur-sm pointer-events-none">
        🖱️ Drag to rotate · Scroll to zoom · Click plants
      </div>
      <div className="absolute top-4 right-4 bg-black/40 text-white text-xs px-3 py-2 rounded-xl backdrop-blur-sm pointer-events-none flex items-center gap-1.5">
        <span>{timeIcon}</span>
        <span className="capitalize">{timeOfDay}</span>
      </div>
      {tooltip && (
        <div
          className="absolute bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-2xl border-2 border-green-200 pointer-events-none z-30 max-w-[200px]"
          style={{ left: tooltipPos.x + 14, top: tooltipPos.y - 70 }}
        >
          <div className="text-sm font-bold text-gray-800">{tooltip.title}</div>
          <div className="text-xs text-green-600 font-medium mt-0.5">{PLANT_CONFIGS[tooltip.category]?.emoji} {tooltip.category}</div>
        </div>
      )}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg text-xs space-y-1">
        {Object.entries(PLANT_CONFIGS).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span>{v.emoji}</span><span className="text-gray-600">{v.label}</span>
          </div>
        ))}
      </div>
      {!memories.length && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 bg-black/20 backdrop-blur-sm">
          <div className="text-6xl mb-4 animate-bounce">🌱</div>
          <h3 className="text-2xl font-bold mb-2">Your garden awaits</h3>
          <p className="text-white/80">Plant your first memory using the form!</p>
        </div>
      )}
    </div>
  );
};

export default GardenScene3D;