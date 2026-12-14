import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function createFramedPrism(width, height, depth, bodyColor, edgeColor, opacity = 0.9) {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(width, height, depth);
  const mat = new THREE.MeshPhysicalMaterial({
    color: bodyColor,
    metalness: 0.65,
    roughness: 0.22,
    clearcoat: 0.7,
    clearcoatRoughness: 0.15,
    transparent: opacity < 1,
    opacity,
  });
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  const edges = new THREE.EdgesGeometry(geo);
  const lineMat = new THREE.LineBasicMaterial({
    color: edgeColor,
    transparent: true,
    opacity: 0.85,
  });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  wireframe.scale.setScalar(1.005);
  group.add(wireframe);

  return { group, geo, mat, edges, lineMat };
}

export default function MonolithScene({ scrollTriggerRef, onProgressChange, onReady, onWebGLError }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    const triggerEl = scrollTriggerRef?.current;
    if (!container || !triggerEl) return;

    let renderer;
    let scene;
    let camera;
    let rafId = null;
    let timeline = null;
    const disposables = [];

    try {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x060911);
      scene.fog = new THREE.FogExp2(0x060911, 0.052);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const isMobileInit = width < 768;

      camera = new THREE.PerspectiveCamera(isMobileInit ? 50 : 42, width / height, 0.1, 60);
      camera.position.set(0, 0.35, isMobileInit ? 8.6 : 7.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      // --- CINEMATIC LIGHTING ---
      const ambient = new THREE.AmbientLight(0x94a3b8, 0.45);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
      keyLight.position.set(-4, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.6);
      rimLight.position.set(5, 2.5, -4);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0x818cf8, 0.9);
      fillLight.position.set(0, -5, 3);
      scene.add(fillLight);

      const corePointLight = new THREE.PointLight(0x38bdf8, 2.4, 9);
      corePointLight.position.set(0, 0, 0);
      scene.add(corePointLight);

      // --- DEPTH BACKGROUND: PARTICLE CLOUD ---
      const particleCount = 340;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 26;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        particlePositions[i * 3 + 2] = -3 - Math.random() * 16;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x64748b,
        size: 0.055,
        transparent: true,
        opacity: 0.65,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);
      disposables.push(particleGeo, particleMat);

      // --- DEPTH FOREGROUND: PERIPHERAL SHARDS ---
      const foregroundGroup = new THREE.Group();
      const fgGeo = new THREE.OctahedronGeometry(0.14, 0);
      const fgMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.85,
        roughness: 0.25,
      });
      disposables.push(fgGeo, fgMat);

      const fgPositions = [
        [-4.2, 2.1, 3.3],
        [4.1, -1.9, 3.6],
        [-3.9, -2.3, 3.1],
        [4.5, 2.2, 3.0],
        [-5.1, 0.2, 2.6],
        [5.0, 0.4, 2.8],
      ];
      fgPositions.forEach(([x, y, z], idx) => {
        const shard = new THREE.Mesh(fgGeo, fgMat);
        shard.position.set(x, y, z);
        shard.rotation.set(idx, idx * 0.7, 0);
        foregroundGroup.add(shard);
      });
      scene.add(foregroundGroup);

      // --- SUBJECT: MONOLITHE PRISMATIQUE ---
      const monolith = new THREE.Group();
      scene.add(monolith);

      // Subtle architectural base floor ring
      const baseRingGeo = new THREE.RingGeometry(2.6, 2.64, 64);
      const baseRingMat = new THREE.MeshBasicMaterial({
        color: 0x1e293b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = -2.1;
      monolith.add(baseRing);
      disposables.push(baseRingGeo, baseRingMat);

      // 1. Core Group
      const coreGroup = new THREE.Group();
      monolith.add(coreGroup);

      const shellGeo = new THREE.IcosahedronGeometry(0.9, 0);
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: 0x0d1424,
        metalness: 0.7,
        roughness: 0.16,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.86,
      });
      const coreShell = new THREE.Mesh(shellGeo, shellMat);
      coreGroup.add(coreShell);

      const shellEdges = new THREE.EdgesGeometry(shellGeo);
      const shellLineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.85,
      });
      const coreWire = new THREE.LineSegments(shellEdges, shellLineMat);
      coreWire.scale.setScalar(1.06);
      coreGroup.add(coreWire);

      const heartGeo = new THREE.OctahedronGeometry(0.42, 0);
      const heartMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.5,
        metalness: 0.3,
        roughness: 0.2,
      });
      const heartMesh = new THREE.Mesh(heartGeo, heartMat);
      coreGroup.add(heartMesh);
      disposables.push(shellGeo, shellMat, shellEdges, shellLineMat, heartGeo, heartMat);

      // 2. Three Architectural Rings (Frontend, Edge/Backend, Data/Security)
      const ringsGroup = new THREE.Group();
      monolith.add(ringsGroup);

      const ringConfigs = [
        { r: 1.48, tube: 0.036, color: 0x38bdf8, rotX: 1.1, rotZ: 0.35 },
        { r: 1.78, tube: 0.032, color: 0x818cf8, rotX: 0.72, rotZ: -0.55 },
        { r: 2.08, tube: 0.028, color: 0x10b981, rotX: 1.35, rotZ: 0.85 },
      ];

      const ringMeshes = ringConfigs.map((cfg) => {
        const ringHolder = new THREE.Group();
        const tGeo = new THREE.TorusGeometry(cfg.r, cfg.tube, 8, 56);
        const tMat = new THREE.MeshStandardMaterial({
          color: 0x151e32,
          metalness: 0.85,
          roughness: 0.25,
          emissive: cfg.color,
          emissiveIntensity: 0.16,
        });
        const torus = new THREE.Mesh(tGeo, tMat);
        ringHolder.add(torus);

        // Architectural node markers on each ring
        const nodeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
        const nodeMat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.9,
        });
        [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((angle) => {
          const node = new THREE.Mesh(nodeGeo, nodeMat);
          node.position.set(Math.cos(angle) * cfg.r, Math.sin(angle) * cfg.r, 0);
          ringHolder.add(node);
        });

        ringHolder.rotation.set(cfg.rotX, 0, cfg.rotZ);
        ringsGroup.add(ringHolder);
        disposables.push(tGeo, tMat, nodeGeo, nodeMat);
        return { holder: ringHolder, baseRotX: cfg.rotX, baseRotZ: cfg.rotZ };
      });

      // 3. Three Detachable Project Modules
      // Module 1: Cap Budget Madagascar (Emerald Split Dual-Leaf Prism)
      const mod1Group = new THREE.Group();
      const leafA = createFramedPrism(0.72, 1.38, 0.12, 0x0b1a17, 0x10b981, 0.94);
      const leafB = createFramedPrism(0.72, 1.38, 0.12, 0x102420, 0x34d399, 0.9);
      const mod1BeaconGeo = new THREE.OctahedronGeometry(0.15, 0);
      const mod1BeaconMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 1.5,
      });
      const mod1Beacon = new THREE.Mesh(mod1BeaconGeo, mod1BeaconMat);
      mod1Group.add(leafA.group, leafB.group, mod1Beacon);
      monolith.add(mod1Group);
      disposables.push(
        leafA.geo, leafA.mat, leafA.edges, leafA.lineMat,
        leafB.geo, leafB.mat, leafB.edges, leafB.lineMat,
        mod1BeaconGeo, mod1BeaconMat
      );

      // Module 2: Famatsiana.mg (Amber Civic Web+Mobile Prism)
      const mod2Group = new THREE.Group();
      const mod2Base = createFramedPrism(0.85, 1.25, 0.16, 0x1d160d, 0xf59e0b, 0.92);
      const mod2Mobile = createFramedPrism(0.36, 0.72, 0.08, 0x261c0f, 0xfbbf24, 0.95);
      mod2Mobile.group.position.set(0.28, -0.1, 0.18);
      mod2Group.add(mod2Base.group, mod2Mobile.group);
      monolith.add(mod2Group);
      disposables.push(
        mod2Base.geo, mod2Base.mat, mod2Base.edges, mod2Base.lineMat,
        mod2Mobile.geo, mod2Mobile.mat, mod2Mobile.edges, mod2Mobile.lineMat
      );

      // Module 3: Sales Tracker Pro (Indigo Stepped Analytics Prism)
      const mod3Group = new THREE.Group();
      const mod3Base = createFramedPrism(0.92, 1.22, 0.16, 0x12152a, 0x818cf8, 0.92);
      mod3Group.add(mod3Base.group);
      monolith.add(mod3Group);
      disposables.push(mod3Base.geo, mod3Base.mat, mod3Base.edges, mod3Base.lineMat);

      const barHeights = [0.35, 0.58, 0.82];
      barHeights.forEach((bh, i) => {
        const b = createFramedPrism(0.14, bh, 0.1, 0x1e2447, 0xa5b4fc, 0.96);
        b.group.position.set((i - 1) * 0.22, -0.35 + bh / 2, 0.16);
        mod3Group.add(b.group);
        disposables.push(b.geo, b.mat, b.edges, b.lineMat);
      });

      // --- SCROLL-SCRUBBED ANIMATION STATE (0.00 -> 1.00) ---
      const animState = {
        camX: 0,
        camY: 0.35,
        camZ: 7.2,
        lookX: 0,
        lookY: 0,
        lookZ: 0,
        monolithRotY: 0,
        monolithScale: 1,
        ringSpread: 0,      // 0 = tight around core, 1 = concentric vertical explosion
        ringTilt: 0,
        orbitExpand: 0,     // 0 = tucked into monolith, 1 = deployed
        mod1Focus: 0,       // 0 = in orbit, 1 = front & center split open
        duoFocus: 0,        // 0 = in orbit, 1 = mod2 & mod3 stepped forward
        rimR: 0.22,
        rimG: 0.74,
        rimB: 0.97,
        coreIntensity: 2.2,
      };

      const lookAtVec = new THREE.Vector3();
      const rimColorTarget = new THREE.Color();

      timeline = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          onUpdate: (self) => {
            if (onProgressChange) {
              onProgressChange(self.progress);
            }
          },
        },
      });

      // Normalized 0 -> 1 storyboard timeline
      // Ch1 (0.00 -> 0.18): Awakening
      timeline.to(
        animState,
        {
          monolithRotY: 0.55,
          orbitExpand: 0.18,
          ringSpread: 0.12,
          camY: 0.45,
          camZ: 6.7,
          duration: 0.18,
        },
        0
      );

      // Ch2 (0.18 -> 0.38): Architecture Explosion (object right, text left)
      timeline.to(
        animState,
        {
          camX: -1.55,
          camY: 0.75,
          camZ: 5.8,
          lookX: 0.85,
          lookY: 0,
          monolithRotY: 1.85,
          ringSpread: 1.0,
          ringTilt: 0.62,
          orbitExpand: 0.85,
          rimR: 0.51,
          rimG: 0.55,
          rimB: 0.97,
          coreIntensity: 3.1,
          duration: 0.2,
        },
        0.18
      );

      // Ch3 (0.38 -> 0.62): Cap Budget Madagascar (Module 1 zoomed left, split open)
      timeline.to(
        animState,
        {
          camX: 1.6,
          camY: 0.22,
          camZ: 4.55,
          lookX: -0.78,
          lookY: 0.04,
          monolithRotY: 3.05,
          ringSpread: 0.48,
          ringTilt: 0.28,
          orbitExpand: 0.72,
          mod1Focus: 1.0,
          duoFocus: 0,
          rimR: 0.06,
          rimG: 0.73,
          rimB: 0.51,
          coreIntensity: 2.7,
          duration: 0.24,
        },
        0.38
      );

      // Ch4 (0.62 -> 0.84): Famatsiana.mg & Sales Tracker Pro (duo on right, text left)
      timeline.to(
        animState,
        {
          camX: -1.45,
          camY: -0.15,
          camZ: 5.35,
          lookX: 0.85,
          lookY: -0.05,
          monolithRotY: 4.45,
          ringSpread: 0.35,
          ringTilt: 0.22,
          orbitExpand: 0.95,
          mod1Focus: 0,
          duoFocus: 1.0,
          rimR: 0.96,
          rimG: 0.62,
          rimB: 0.04,
          coreIntensity: 2.8,
          duration: 0.22,
        },
        0.62
      );

      // Ch5 (0.84 -> 1.00): Magnetic Reassembly & Contact
      timeline.to(
        animState,
        {
          camX: 0,
          camY: 0.4,
          camZ: 6.9,
          lookX: 0,
          lookY: -0.45,
          monolithRotY: 6.28,
          ringSpread: 0,
          ringTilt: 0,
          orbitExpand: 0.08,
          mod1Focus: 0,
          duoFocus: 0,
          rimR: 0.22,
          rimG: 0.74,
          rimB: 0.97,
          coreIntensity: 2.3,
          duration: 0.16,
        },
        0.84
      );

      // --- POINTER PARALLAX ---
      const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
      const handlePointerMove = (e) => {
        pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      // --- RESPONSIVE RESIZE ---
      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        const mobile = w < 768;
        camera.fov = mobile ? 50 : 42;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', handleResize);

      // --- RENDER LOOP ---
      const clock = new THREE.Clock();
      let readyFired = false;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const mobile = window.innerWidth < 768;

        // Smooth pointer parallax
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05;

        // Responsive camera adaptation (keeps 3D monolith visible above text on mobile)
        const targetCamX = (mobile ? animState.camX * 0.2 : animState.camX) + pointer.smoothX * 0.28;
        const targetCamY = (mobile ? animState.camY - 0.25 : animState.camY) - pointer.smoothY * 0.2;
        const targetCamZ = animState.camZ + (mobile ? 1.55 : 0);

        camera.position.set(targetCamX, targetCamY, targetCamZ);

        lookAtVec.set(
          mobile ? animState.lookX * 0.12 : animState.lookX,
          mobile ? animState.lookY - 0.58 : animState.lookY,
          animState.lookZ
        );
        camera.lookAt(lookAtVec);

        // Lighting color interpolation
        rimColorTarget.setRGB(animState.rimR, animState.rimG, animState.rimB);
        rimLight.color.copy(rimColorTarget);
        corePointLight.color.copy(rimColorTarget);
        corePointLight.intensity = animState.coreIntensity + Math.sin(t * 2.2) * 0.25;
        heartMat.emissive.copy(rimColorTarget);
        heartMat.color.copy(rimColorTarget);
        shellLineMat.color.copy(rimColorTarget);

        // Monolith subtle idle breathing + scroll rotation
        monolith.rotation.y = animState.monolithRotY + t * 0.09;
        monolith.position.y = Math.sin(t * 0.9) * 0.08;

        // Core pulse
        coreGroup.rotation.y = -t * 0.22;
        coreGroup.rotation.x = Math.sin(t * 0.5) * 0.18;
        const pulse = 1 + Math.sin(t * 2.0) * 0.04;
        heartMesh.scale.setScalar(pulse);

        // Rings concentric vertical separation & tilt
        ringMeshes.forEach((rm, idx) => {
          const offsetIndex = idx - 1; // -1, 0, 1
          rm.holder.position.y = offsetIndex * animState.ringSpread * 0.82;
          rm.holder.rotation.x = rm.baseRotX + animState.ringTilt * (idx % 2 === 0 ? 1 : -1);
          rm.holder.rotation.z = rm.baseRotZ + t * (0.14 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
        });

        // Orbit radius base for modules
        const orbitR = 1.08 + animState.orbitExpand * 0.95;

        // Module 1: Cap Budget Madagascar
        const m1OrbitX = Math.cos(0.3) * orbitR;
        const m1OrbitY = 0.22 * animState.orbitExpand;
        const m1OrbitZ = Math.sin(0.3) * orbitR;

        const m1FocusX = mobile ? 0 : -0.85;
        const m1FocusY = mobile ? 0.12 : 0.05;
        const m1FocusZ = 2.45;

        mod1Group.position.set(
          THREE.MathUtils.lerp(m1OrbitX, m1FocusX, animState.mod1Focus),
          THREE.MathUtils.lerp(m1OrbitY, m1FocusY, animState.mod1Focus),
          THREE.MathUtils.lerp(m1OrbitZ, m1FocusZ, animState.mod1Focus)
        );

        // Counter-rotate to face camera cleanly during Chapter 3 focus
        const m1TargetRotY = -monolith.rotation.y + 0.55;
        mod1Group.rotation.y = THREE.MathUtils.lerp(0.25, m1TargetRotY, animState.mod1Focus);
        mod1Group.rotation.x = THREE.MathUtils.lerp(0, 0.12, animState.mod1Focus);
        mod1Group.rotation.z = THREE.MathUtils.lerp(0.1, -0.06, animState.mod1Focus);

        // Split Module 1 into twin leaves on focus
        const leafSpread = animState.mod1Focus * 0.52;
        leafA.group.position.set(-leafSpread, 0, leafSpread * 0.28);
        leafA.group.rotation.y = animState.mod1Focus * 0.24;
        leafB.group.position.set(leafSpread, 0, -leafSpread * 0.28);
        leafB.group.rotation.y = -animState.mod1Focus * 0.24;
        mod1Beacon.scale.setScalar(0.5 + animState.mod1Focus * 0.85);
        mod1Beacon.rotation.y = t * 1.4;

        // Module 2: Famatsiana.mg
        const m2OrbitX = Math.cos(2.4) * orbitR;
        const m2OrbitY = -0.25 * animState.orbitExpand;
        const m2OrbitZ = Math.sin(2.4) * orbitR;

        const m2FocusX = mobile ? -0.68 : 0.35;
        const m2FocusY = 0.25;
        const m2FocusZ = 2.15;

        mod2Group.position.set(
          THREE.MathUtils.lerp(m2OrbitX, m2FocusX, animState.duoFocus),
          THREE.MathUtils.lerp(m2OrbitY, m2FocusY, animState.duoFocus),
          THREE.MathUtils.lerp(m2OrbitZ, m2FocusZ, animState.duoFocus)
        );
        mod2Group.rotation.y = THREE.MathUtils.lerp(2.2, -monolith.rotation.y - 0.35, animState.duoFocus);
        mod2Group.rotation.z = THREE.MathUtils.lerp(-0.14, 0.06, animState.duoFocus);

        // Module 3: Sales Tracker Pro
        const m3OrbitX = Math.cos(4.4) * orbitR;
        const m3OrbitY = 0.18 * animState.orbitExpand;
        const m3OrbitZ = Math.sin(4.4) * orbitR;

        const m3FocusX = mobile ? 0.68 : 1.55;
        const m3FocusY = -0.22;
        const m3FocusZ = 1.95;

        mod3Group.position.set(
          THREE.MathUtils.lerp(m3OrbitX, m3FocusX, animState.duoFocus),
          THREE.MathUtils.lerp(m3OrbitY, m3FocusY, animState.duoFocus),
          THREE.MathUtils.lerp(m3OrbitZ, m3FocusZ, animState.duoFocus)
        );
        mod3Group.rotation.y = THREE.MathUtils.lerp(4.2, -monolith.rotation.y + 0.35, animState.duoFocus);
        mod3Group.rotation.z = THREE.MathUtils.lerp(0.12, -0.05, animState.duoFocus);

        // Gentle particle & foreground depth drift
        particles.rotation.y = t * 0.015;
        foregroundGroup.rotation.y = pointer.smoothX * -0.06;
        foregroundGroup.rotation.x = pointer.smoothY * 0.04;

        renderer.render(scene, camera);

        if (!readyFired) {
          readyFired = true;
          if (onReady) onReady();
        }
      };

      animate();

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        if (rafId) cancelAnimationFrame(rafId);
        if (timeline) {
          if (timeline.scrollTrigger) timeline.scrollTrigger.kill();
          timeline.kill();
        }
        disposables.forEach((d) => d.dispose && d.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch (err) {
      console.error('WebGL initialization failed, switching to editorial fallback:', err);
      if (onWebGLError) onWebGLError();
    }
  }, [scrollTriggerRef, onProgressChange, onReady, onWebGLError]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}
