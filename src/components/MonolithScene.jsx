import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function createFramedPrism(width, height, depth, bodyColor, edgeColor, opacity = 0.92) {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(width, height, depth);
  const mat = new THREE.MeshPhysicalMaterial({
    color: bodyColor,
    metalness: 0.72,
    roughness: 0.2,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    transparent: opacity < 1,
    opacity,
  });
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  const edges = new THREE.EdgesGeometry(geo);
  const lineMat = new THREE.LineBasicMaterial({
    color: edgeColor,
    transparent: true,
    opacity: 0.72,
  });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  wireframe.scale.setScalar(1.004);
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
      // Hubtown deep midnight navy #020a19
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x020a19);
      scene.fog = new THREE.FogExp2(0x020a19, 0.048);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const isMobileInit = width < 768;

      camera = new THREE.PerspectiveCamera(isMobileInit ? 50 : 40, width / height, 0.1, 60);
      camera.position.set(0, 0.35, isMobileInit ? 8.6 : 7.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);

      // --- ARCHITECTURAL LIGHTING (#d5e0ff Ice & #052261 Cobalt) ---
      const ambient = new THREE.AmbientLight(0x93a8d9, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xd5e0ff, 2.1);
      keyLight.position.set(-4.5, 5.5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xd5e0ff, 2.5);
      rimLight.position.set(5, 2.5, -4);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0x1d4ed8, 1.35);
      fillLight.position.set(0, -5, 3);
      scene.add(fillLight);

      const corePointLight = new THREE.PointLight(0x93c5fd, 2.6, 10);
      corePointLight.position.set(0, 0, 0);
      scene.add(corePointLight);

      // --- DEPTH BACKGROUND: ARCHITECTURAL CONSTELLATION ---
      const particleCount = 300;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 26;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        particlePositions[i * 3 + 2] = -3 - Math.random() * 16;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xd5e0ff,
        size: 0.045,
        transparent: true,
        opacity: 0.32,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);
      disposables.push(particleGeo, particleMat);

      // --- DEPTH FOREGROUND: PERIPHERAL ARCHITECTURAL MARKERS ---
      const foregroundGroup = new THREE.Group();
      const fgGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
      const fgMat = new THREE.MeshStandardMaterial({
        color: 0x07132b,
        metalness: 0.85,
        roughness: 0.2,
      });
      const fgEdge = new THREE.EdgesGeometry(fgGeo);
      const fgLineMat = new THREE.LineBasicMaterial({ color: 0xd5e0ff, transparent: true, opacity: 0.22 });
      disposables.push(fgGeo, fgMat, fgEdge, fgLineMat);

      const fgPositions = [
        [-4.3, 2.1, 3.3],
        [4.2, -1.9, 3.5],
        [-3.9, -2.3, 3.1],
        [4.5, 2.2, 3.0],
        [-5.1, 0.2, 2.6],
        [5.0, 0.4, 2.8],
      ];
      fgPositions.forEach(([x, y, z], idx) => {
        const shard = new THREE.Group();
        shard.add(new THREE.Mesh(fgGeo, fgMat), new THREE.LineSegments(fgEdge, fgLineMat));
        shard.position.set(x, y, z);
        shard.rotation.set(idx, idx * 0.7, 0);
        foregroundGroup.add(shard);
      });
      scene.add(foregroundGroup);

      // --- SUBJECT: MONOLITHE ARCHITECTURAL (#07132b + #d5e0ff CAD edges) ---
      const monolith = new THREE.Group();
      scene.add(monolith);

      // Architectural floor reticle rings (Hubtown interactive map feel)
      const reticleGroup = new THREE.Group();
      reticleGroup.position.y = -2.1;
      [2.3, 2.95, 3.6].forEach((radius, idx) => {
        const rGeo = new THREE.RingGeometry(radius, radius + 0.015, 72);
        const rMat = new THREE.MeshBasicMaterial({
          color: 0xd5e0ff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.18 - idx * 0.04,
        });
        const rMesh = new THREE.Mesh(rGeo, rMat);
        rMesh.rotation.x = Math.PI / 2;
        reticleGroup.add(rMesh);
        disposables.push(rGeo, rMat);
      });

      // Crosshair axis hairlines on the floor
      const axisPoints = [
        new THREE.Vector3(-4, 0, 0), new THREE.Vector3(4, 0, 0),
        new THREE.Vector3(0, 0, -4), new THREE.Vector3(0, 0, 4),
      ];
      const axisGeo = new THREE.BufferGeometry().setFromPoints(axisPoints);
      const axisMat = new THREE.LineBasicMaterial({ color: 0xd5e0ff, transparent: true, opacity: 0.1 });
      reticleGroup.add(new THREE.LineSegments(axisGeo, axisMat));
      monolith.add(reticleGroup);
      disposables.push(axisGeo, axisMat);

      // 1. Core Group
      const coreGroup = new THREE.Group();
      monolith.add(coreGroup);

      const shellGeo = new THREE.IcosahedronGeometry(0.9, 0);
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: 0x061026,
        metalness: 0.75,
        roughness: 0.18,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.9,
      });
      coreGroup.add(new THREE.Mesh(shellGeo, shellMat));

      const shellEdges = new THREE.EdgesGeometry(shellGeo);
      const shellLineMat = new THREE.LineBasicMaterial({
        color: 0xd5e0ff,
        transparent: true,
        opacity: 0.72,
      });
      const coreWire = new THREE.LineSegments(shellEdges, shellLineMat);
      coreWire.scale.setScalar(1.06);
      coreGroup.add(coreWire);

      const heartGeo = new THREE.OctahedronGeometry(0.4, 0);
      const heartMat = new THREE.MeshStandardMaterial({
        color: 0xd5e0ff,
        emissive: 0x60a5fa,
        emissiveIntensity: 1.5,
        metalness: 0.3,
        roughness: 0.15,
      });
      const heartMesh = new THREE.Mesh(heartGeo, heartMat);
      coreGroup.add(heartMesh);
      disposables.push(shellGeo, shellMat, shellEdges, shellLineMat, heartGeo, heartMat);

      // 2. Three Architectural Rings
      const ringsGroup = new THREE.Group();
      monolith.add(ringsGroup);

      const ringConfigs = [
        { r: 1.48, tube: 0.026, color: 0xd5e0ff, rotX: 1.1, rotZ: 0.35 },
        { r: 1.78, tube: 0.024, color: 0x93c5fd, rotX: 0.72, rotZ: -0.55 },
        { r: 2.08, tube: 0.022, color: 0x60a5fa, rotX: 1.35, rotZ: 0.85 },
      ];

      const ringMeshes = ringConfigs.map((cfg) => {
        const ringHolder = new THREE.Group();
        const tGeo = new THREE.TorusGeometry(cfg.r, cfg.tube, 6, 64);
        const tMat = new THREE.MeshStandardMaterial({
          color: 0x091732,
          metalness: 0.85,
          roughness: 0.22,
          emissive: cfg.color,
          emissiveIntensity: 0.18,
        });
        ringHolder.add(new THREE.Mesh(tGeo, tMat));

        const nodeGeo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
        const nodeMat = new THREE.MeshStandardMaterial({
          color: 0xd5e0ff,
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

      // 3. Three Architectural Project Modules (#07132b obsidian + #d5e0ff / cobalt CAD wireframes)
      // Module 1: Cap Budget Madagascar (Split Dual-Leaf Architectural Prism)
      const mod1Group = new THREE.Group();
      const leafA = createFramedPrism(0.74, 1.42, 0.11, 0x061229, 0xd5e0ff, 0.94);
      const leafB = createFramedPrism(0.74, 1.42, 0.11, 0x091938, 0x93c5fd, 0.9);
      const mod1BeaconGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
      const mod1BeaconMat = new THREE.MeshStandardMaterial({
        color: 0xd5e0ff,
        emissive: 0x93c5fd,
        emissiveIntensity: 1.6,
      });
      const mod1Beacon = new THREE.Mesh(mod1BeaconGeo, mod1BeaconMat);
      mod1Group.add(leafA.group, leafB.group, mod1Beacon);
      monolith.add(mod1Group);
      disposables.push(
        leafA.geo, leafA.mat, leafA.edges, leafA.lineMat,
        leafB.geo, leafB.mat, leafB.edges, leafB.lineMat,
        mod1BeaconGeo, mod1BeaconMat
      );

      // Module 2: Famatsiana.mg (Twin Web + Mobile Slab)
      const mod2Group = new THREE.Group();
      const mod2Base = createFramedPrism(0.86, 1.28, 0.14, 0x061229, 0xd5e0ff, 0.92);
      const mod2Mobile = createFramedPrism(0.36, 0.72, 0.08, 0x0a1c3f, 0xbfdbfe, 0.95);
      mod2Mobile.group.position.set(0.28, -0.1, 0.17);
      mod2Group.add(mod2Base.group, mod2Mobile.group);
      monolith.add(mod2Group);
      disposables.push(
        mod2Base.geo, mod2Base.mat, mod2Base.edges, mod2Base.lineMat,
        mod2Mobile.geo, mod2Mobile.mat, mod2Mobile.edges, mod2Mobile.lineMat
      );

      // Module 3: Sales Tracker Pro (Stepped Architectural Bar Prism)
      const mod3Group = new THREE.Group();
      const mod3Base = createFramedPrism(0.92, 1.24, 0.14, 0x061229, 0x93c5fd, 0.92);
      mod3Group.add(mod3Base.group);
      monolith.add(mod3Group);
      disposables.push(mod3Base.geo, mod3Base.mat, mod3Base.edges, mod3Base.lineMat);

      [0.34, 0.56, 0.8].forEach((bh, i) => {
        const b = createFramedPrism(0.14, bh, 0.09, 0x0b1f45, 0xd5e0ff, 0.96);
        b.group.position.set((i - 1) * 0.22, -0.34 + bh / 2, 0.15);
        mod3Group.add(b.group);
        disposables.push(b.geo, b.mat, b.edges, b.lineMat);
      });

      // --- SCROLL-SCRUBBED TIMELINE (0.00 -> 1.00) ---
      const animState = {
        camX: 0,
        camY: 0.35,
        camZ: 7.2,
        lookX: 0,
        lookY: 0,
        lookZ: 0,
        monolithRotY: 0,
        ringSpread: 0,
        ringTilt: 0,
        orbitExpand: 0,
        mod1Focus: 0,
        duoFocus: 0,
        rimR: 0.84,
        rimG: 0.88,
        rimB: 1.0,
        coreIntensity: 2.3,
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
            if (onProgressChange) onProgressChange(self.progress);
          },
        },
      });

      // Ch1 (0.00 -> 0.18)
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

      // Ch2 (0.18 -> 0.38): Concentric Architectural Explosion
      timeline.to(
        animState,
        {
          camX: -1.55,
          camY: 0.75,
          camZ: 5.8,
          lookX: 0.88,
          lookY: 0,
          monolithRotY: 1.85,
          ringSpread: 1.0,
          ringTilt: 0.62,
          orbitExpand: 0.85,
          rimR: 0.58,
          rimG: 0.77,
          rimB: 0.99,
          coreIntensity: 3.0,
          duration: 0.2,
        },
        0.18
      );

      // Ch3 (0.38 -> 0.62): Cap Budget Madagascar (Dual-Leaf Split Focus)
      timeline.to(
        animState,
        {
          camX: 1.6,
          camY: 0.22,
          camZ: 4.55,
          lookX: -0.82,
          lookY: 0.04,
          monolithRotY: 3.05,
          ringSpread: 0.48,
          ringTilt: 0.28,
          orbitExpand: 0.72,
          mod1Focus: 1.0,
          duoFocus: 0,
          rimR: 0.75,
          rimG: 0.86,
          rimB: 1.0,
          coreIntensity: 2.8,
          duration: 0.24,
        },
        0.38
      );

      // Ch4 (0.62 -> 0.84): Famatsiana.mg & Sales Tracker Pro Duo
      timeline.to(
        animState,
        {
          camX: -1.45,
          camY: -0.15,
          camZ: 5.35,
          lookX: 0.88,
          lookY: -0.05,
          monolithRotY: 4.45,
          ringSpread: 0.35,
          ringTilt: 0.22,
          orbitExpand: 0.95,
          mod1Focus: 0,
          duoFocus: 1.0,
          rimR: 0.38,
          rimG: 0.65,
          rimB: 0.98,
          coreIntensity: 2.8,
          duration: 0.22,
        },
        0.62
      );

      // Ch5 (0.84 -> 1.00): Reassembly & Contact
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
          rimR: 0.84,
          rimG: 0.88,
          rimB: 1.0,
          coreIntensity: 2.4,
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

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        const mobile = w < 768;
        camera.fov = mobile ? 50 : 40;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      let readyFired = false;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const mobile = window.innerWidth < 768;

        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05;

        const targetCamX = (mobile ? animState.camX * 0.2 : animState.camX) + pointer.smoothX * 0.26;
        const targetCamY = (mobile ? animState.camY - 0.25 : animState.camY) - pointer.smoothY * 0.18;
        const targetCamZ = animState.camZ + (mobile ? 1.55 : 0);

        camera.position.set(targetCamX, targetCamY, targetCamZ);

        lookAtVec.set(
          mobile ? animState.lookX * 0.12 : animState.lookX,
          mobile ? animState.lookY - 0.58 : animState.lookY,
          animState.lookZ
        );
        camera.lookAt(lookAtVec);

        rimColorTarget.setRGB(animState.rimR, animState.rimG, animState.rimB);
        rimLight.color.copy(rimColorTarget);
        corePointLight.color.copy(rimColorTarget);
        corePointLight.intensity = animState.coreIntensity + Math.sin(t * 2.0) * 0.22;

        monolith.rotation.y = animState.monolithRotY + t * 0.08;
        monolith.position.y = Math.sin(t * 0.9) * 0.07;
        reticleGroup.rotation.y = -t * 0.04;

        coreGroup.rotation.y = -t * 0.2;
        coreGroup.rotation.x = Math.sin(t * 0.5) * 0.16;
        heartMesh.scale.setScalar(1 + Math.sin(t * 2.0) * 0.04);

        ringMeshes.forEach((rm, idx) => {
          const offsetIndex = idx - 1;
          rm.holder.position.y = offsetIndex * animState.ringSpread * 0.82;
          rm.holder.rotation.x = rm.baseRotX + animState.ringTilt * (idx % 2 === 0 ? 1 : -1);
          rm.holder.rotation.z = rm.baseRotZ + t * (0.12 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
        });

        const orbitR = 1.08 + animState.orbitExpand * 0.95;

        // Module 1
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
        mod1Group.rotation.y = THREE.MathUtils.lerp(0.25, -monolith.rotation.y + 0.55, animState.mod1Focus);
        mod1Group.rotation.x = THREE.MathUtils.lerp(0, 0.12, animState.mod1Focus);
        mod1Group.rotation.z = THREE.MathUtils.lerp(0.1, -0.06, animState.mod1Focus);

        const leafSpread = animState.mod1Focus * 0.52;
        leafA.group.position.set(-leafSpread, 0, leafSpread * 0.28);
        leafA.group.rotation.y = animState.mod1Focus * 0.24;
        leafB.group.position.set(leafSpread, 0, -leafSpread * 0.28);
        leafB.group.rotation.y = -animState.mod1Focus * 0.24;
        mod1Beacon.scale.setScalar(0.5 + animState.mod1Focus * 0.85);
        mod1Beacon.rotation.y = t * 1.4;

        // Module 2
        const m2OrbitX = Math.cos(2.4) * orbitR;
        const m2OrbitY = -0.25 * animState.orbitExpand;
        const m2OrbitZ = Math.sin(2.4) * orbitR;
        mod2Group.position.set(
          THREE.MathUtils.lerp(m2OrbitX, mobile ? -0.68 : 0.35, animState.duoFocus),
          THREE.MathUtils.lerp(m2OrbitY, 0.25, animState.duoFocus),
          THREE.MathUtils.lerp(m2OrbitZ, 2.15, animState.duoFocus)
        );
        mod2Group.rotation.y = THREE.MathUtils.lerp(2.2, -monolith.rotation.y - 0.35, animState.duoFocus);
        mod2Group.rotation.z = THREE.MathUtils.lerp(-0.14, 0.06, animState.duoFocus);

        // Module 3
        const m3OrbitX = Math.cos(4.4) * orbitR;
        const m3OrbitY = 0.18 * animState.orbitExpand;
        const m3OrbitZ = Math.sin(4.4) * orbitR;
        mod3Group.position.set(
          THREE.MathUtils.lerp(m3OrbitX, mobile ? 0.68 : 1.55, animState.duoFocus),
          THREE.MathUtils.lerp(m3OrbitY, -0.22, animState.duoFocus),
          THREE.MathUtils.lerp(m3OrbitZ, 1.95, animState.duoFocus)
        );
        mod3Group.rotation.y = THREE.MathUtils.lerp(4.2, -monolith.rotation.y + 0.35, animState.duoFocus);
        mod3Group.rotation.z = THREE.MathUtils.lerp(0.12, -0.05, animState.duoFocus);

        particles.rotation.y = t * 0.015;
        foregroundGroup.rotation.y = pointer.smoothX * -0.05;
        foregroundGroup.rotation.x = pointer.smoothY * 0.03;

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
