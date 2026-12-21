import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function createCanvasTexture(w, h, drawFn, disposables) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  t.colorSpace = THREE.SRGBColorSpace;
  disposables.push(t);
  return t;
}

function drawRadialGlow(ctx, w, h, px, py, r, col) {
  const g = ctx.createRadialGradient(px, py, 0, px, py, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export default function Desk3DScene({
  storyRef,
  lampOn,
  paused,
  onToggleLamp,
  onEnterScreen,
  onProgress,
  onWebGLError,
}) {
  const canvasRef = useRef(null);
  const lampOnRef = useRef(lampOn);
  const pausedRef = useRef(paused);
  const toggleLampRef = useRef(onToggleLamp);
  const enterScreenRef = useRef(onEnterScreen);
  const onProgressRef = useRef(onProgress);

  const resumeRenderRef = useRef(null);

  useEffect(() => {
    lampOnRef.current = lampOn;
  }, [lampOn]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused && resumeRenderRef.current) {
      resumeRenderRef.current();
    }
  }, [paused]);

  useEffect(() => {
    toggleLampRef.current = onToggleLamp;
  }, [onToggleLamp]);

  useEffect(() => {
    enterScreenRef.current = onEnterScreen;
  }, [onEnterScreen]);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const storyEl = storyRef?.current;
    if (!canvas || !storyEl) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    let rafId = null;
    let scrollTween = null;
    const disposables = [];

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x0c0a14);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 110);

      const track = (item) => {
        disposables.push(item);
        return item;
      };

      const std = (color, roughness = 0.55, metalness = 0.15) =>
        track(new THREE.MeshStandardMaterial({ color, roughness, metalness }));

      const bas = (map) => track(new THREE.MeshBasicMaterial({ map }));

      const addBox = (w, h, d, mat, x, y, z, parent = scene) => {
        const geo = track(new THREE.BoxGeometry(w, h, d));
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
      };

      // --- 1. MUR DU FOND AVEC HALO AMBILIGHT VIOLET / MAGENTA + PANNEAUX ACOUSTIQUES ---
      const wallTex = createCanvasTexture(
        1024,
        512,
        (ctx, w, h) => {
          ctx.fillStyle = '#090714';
          ctx.fillRect(0, 0, w, h);
          drawRadialGlow(ctx, w, h, w * 0.56, h * 0.48, w * 0.42, 'rgba(168, 85, 247, 0.58)');
          drawRadialGlow(ctx, w, h, w * 0.56, h * 0.48, w * 0.28, 'rgba(217, 70, 239, 0.42)');
          drawRadialGlow(ctx, w, h, w * 0.24, h * 0.55, w * 0.34, 'rgba(67, 56, 202, 0.36)');
        },
        disposables
      );
      addBox(34, 16, 0.1, bas(wallTex), 0, 3.2, -1.35);

      const slatMat = std(0x1b1926, 0.7);
      for (let i = 0; i < 6; i++) {
        addBox(0.08, 12, 0.12, slatMat, 4.7 + i * 0.22, 3, -1.26);
      }

      // --- 2. BUREAU EN NOYER + PIEDS MÉTALLIQUES ---
      const walnut = std(0x6e432c, 0.48, 0.08);
      const darkMetal = std(0x16171f, 0.4, 0.5);
      addBox(6.4, 0.15, 2.5, walnut, 0.5, -0.075, 0.25);
      [-2.3, 3.3].forEach((px) => {
        addBox(0.14, 3.0, 0.14, darkMetal, px, -1.6, -0.75);
        addBox(0.14, 3.0, 0.14, darkMetal, px, -1.6, 1.25);
        addBox(0.14, 0.14, 2.1, darkMetal, px, -0.22, 0.25);
      });

      // Étagère surélevée en noyer
      addBox(5.1, 0.09, 0.95, walnut, 0.65, 0.65, -0.45);
      [-1.65, 2.95].forEach((sx) => addBox(0.16, 0.58, 0.82, darkMetal, sx, 0.32, -0.45));

      // Tapis de souris feutre
      addBox(3.4, 0.015, 1.15, std(0x23242e, 0.92, 0.02), 1.25, 0.008, 0.55);

      // --- 3. CLAVIER MÉCANIQUE 65% + SOURIS ---
      addBox(1.55, 0.08, 0.55, darkMetal, 0.85, 0.05, 0.52);
      const keyGeo = track(new THREE.BoxGeometry(0.085, 0.045, 0.085));
      const keyMat = std(0xffffff, 0.45);
      const km = new THREE.InstancedMesh(keyGeo, keyMat, 65);
      const dummy = new THREE.Object3D();
      const tempCol = new THREE.Color();
      let idx = 0;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 13; c++) {
          dummy.position.set(0.19 + c * 0.105, 0.105, 0.31 + r * 0.102);
          dummy.updateMatrix();
          km.setMatrixAt(idx, dummy.matrix);
          const hex =
            r === 0 || c === 0 || c === 12
              ? 0x9b8ce0
              : r === 4 && c > 3 && c < 9
              ? 0xc4b5fd
              : 0xe5e3f0;
          km.setColorAt(idx++, tempCol.setHex(hex));
        }
      }
      scene.add(km);

      const mouseGeo = track(new THREE.SphereGeometry(0.16, 24, 16));
      const mouseMesh = new THREE.Mesh(mouseGeo, std(0xdcdde6, 0.32, 0.1));
      mouseMesh.scale.set(0.85, 0.45, 1.35);
      mouseMesh.position.set(2.35, 0.06, 0.58);
      scene.add(mouseMesh);
      addBox(0.015, 0.02, 0.06, darkMetal, 2.35, 0.125, 0.49);

      // Boîtier "DISPONIBLE"
      addBox(0.95, 0.32, 0.38, darkMetal, 1.75, 0.26, -0.45);
      const availTex = createCanvasTexture(
        512,
        140,
        (ctx, w, h) => {
          ctx.fillStyle = '#090a10';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#f4f2ff';
          ctx.font = '700 54px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('DISPONIBLE', w / 2, h / 2 + 4);
        },
        disposables
      );
      const availPlane = new THREE.Mesh(track(new THREE.PlaneGeometry(0.86, 0.24)), bas(availTex));
      availPlane.position.set(1.75, 0.26, -0.258);
      scene.add(availPlane);

      // --- 4. ÉCRAN VERTICAL LATÉRAL ("MODE STUDIO / 01 TERMINAL") ---
      addBox(0.88, 1.48, 0.08, std(0x161822, 0.35, 0.6), -0.82, 1.48, -0.42);
      addBox(0.42, 0.06, 0.26, std(0x8c90a0, 0.3, 0.7), -0.82, 0.72, -0.42);
      const sideTex = createCanvasTexture(
        420,
        740,
        (ctx, w, h) => {
          const gr = ctx.createLinearGradient(0, 0, 0, h);
          gr.addColorStop(0, '#13162b');
          gr.addColorStop(1, '#090b17');
          ctx.fillStyle = gr;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#d8d4f2';
          ctx.font = '700 24px "JetBrains Mono", monospace';
          ctx.fillText('MODE STUDIO', 28, 56);
          ctx.fillStyle = '#7c82a6';
          ctx.font = '600 16px "JetBrains Mono", monospace';
          ctx.fillText('01 / TERMINAL', 28, 86);
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.beginPath();
          ctx.moveTo(28, 108);
          ctx.lineTo(w - 28, 108);
          ctx.stroke();
          const widths = [140, 210, 95, 180, 120, 240, 160, 110, 195, 130, 85, 170];
          widths.forEach((bw, k) => {
            ctx.fillStyle = k % 3 === 0 ? '#9b8ce0' : 'rgba(216, 212, 242, 0.35)';
            ctx.fillRect(28 + (k % 3) * 14, 145 + k * 28, bw, 7);
          });
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.beginPath();
          ctx.moveTo(28, h - 115);
          ctx.lineTo(w - 28, h - 115);
          ctx.stroke();
          ctx.fillStyle = '#a49eb8';
          ctx.font = '600 15px "JetBrains Mono", monospace';
          ctx.fillText('> PORTFOLIO PRÊT', 28, h - 76);
          ctx.fillStyle = '#6ee7b7';
          ctx.fillText('● EN LIGNE', 28, h - 44);
        },
        disposables
      );
      const sideScr = new THREE.Mesh(track(new THREE.PlaneGeometry(0.78, 1.38)), bas(sideTex));
      sideScr.position.set(-0.82, 1.48, -0.378);
      scene.add(sideScr);

      // --- 5. MONITEUR INCURVÉ 3D ULTRAWIDE (STYLE RÉFÉRENCE AMBILIGHT) ---
      const tvGroup = new THREE.Group();
      tvGroup.position.set(1.12, 1.72, -0.48);
      scene.add(tvGroup);

      // Courbure parabolique concave pour le châssis, le cadre, la barre LED et la dalle
      const curveGeometry = (geo, halfW, curveDepth = 0.22) => {
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const normX = Math.min(1, Math.abs(x) / halfW);
          pos.setZ(i, pos.getZ(i) + curveDepth * normX * normX);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
        return track(geo);
      };

      const addCurvedPart = (w, h, d, mat, x, y, z, halfW = 1.44, curveDepth = 0.22) => {
        const geo = curveGeometry(new THREE.BoxGeometry(w, h, d, 48, 4, 1), halfW, curveDepth);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        tvGroup.add(mesh);
        return mesh;
      };

      const screenBezelMat = std(0x13141c, 0.3, 0.8);
      const rearShellMat = std(0x0c0d14, 0.42, 0.55);
      const brushedStandMat = std(0x64748b, 0.24, 0.88);
      const darkStandMat = std(0x272936, 0.32, 0.78);

      // Coque arrière incurvée + cadre fin noir métallisé
      addCurvedPart(2.88, 1.59, 0.065, rearShellMat, 0, 0.015, -0.045, 1.44, 0.22);
      addCurvedPart(2.92, 1.62, 0.025, screenBezelMat, 0, 0.015, -0.004, 1.46, 0.22);

      // Menton inférieur incurvé + liseré LED rose/magenta lumineux (signature visuelle)
      addCurvedPart(2.90, 0.088, 0.048, std(0x161722, 0.28, 0.75), 0, -0.76, 0.005, 1.45, 0.22);
      addCurvedPart(
        2.86,
        0.016,
        0.018,
        track(new THREE.MeshBasicMaterial({ color: 0xf5c2ff })),
        0,
        -0.756,
        0.028,
        1.43,
        0.22
      );

      // Halos rétro-éclairés Ambilight derrière l'écran (bords supérieur & latéraux)
      addCurvedPart(
        2.82,
        1.54,
        0.012,
        track(new THREE.MeshBasicMaterial({ color: 0xc026d3 })),
        0,
        0.015,
        -0.082,
        1.41,
        0.21
      );

      // Colonne centrale arrière & pied en V en métal brossé posé sur l'étagère (y = -1.025 local -> y = 0.695 monde)
      addBox(0.24, 0.96, 0.11, darkStandMat, 0, -0.51, -0.17, tvGroup);
      addBox(0.14, 0.92, 0.04, brushedStandMat, 0, -0.51, -0.108, tvGroup);
      // Jonction centrale de la base en V
      addBox(0.32, 0.055, 0.24, brushedStandMat, 0, -0.998, -0.13, tvGroup);
      // Bras gauche et droit du pied en V inclinés vers l'avant
      [-1, 1].forEach((dir) => {
        const leg = new THREE.Mesh(track(new THREE.BoxGeometry(0.11, 0.036, 0.72)), brushedStandMat);
        leg.position.set(dir * 0.34, -1.007, 0.10);
        leg.rotation.y = dir * -0.82;
        tvGroup.add(leg);

        const tipCap = new THREE.Mesh(track(new THREE.BoxGeometry(0.115, 0.022, 0.09)), darkStandMat);
        tipCap.position.set(dir * 0.61, -1.014, 0.34);
        tipCap.rotation.y = dir * -0.82;
        tvGroup.add(tipCap);
      });

      // Aperçu wallpaper sur l'écran incurvé avant le zoom (évoque le visuel de référence + identité Fabio)
      const tvPreviewTex = createCanvasTexture(
        1440,
        768,
        (ctx, w, h) => {
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#0a071a');
          bg.addColorStop(0.45, '#191136');
          bg.addColorStop(0.82, '#1f163b');
          bg.addColorStop(1, '#090612');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Halo central magenta/violet derrière les sommets
          drawRadialGlow(ctx, w, h, w * 0.5, h * 0.38, 460, 'rgba(217, 70, 239, 0.48)');
          drawRadialGlow(ctx, w, h, w * 0.5, h * 0.36, 280, 'rgba(255, 255, 255, 0.35)');
          drawRadialGlow(ctx, w, h, w * 0.2, h * 0.72, 340, 'rgba(56, 189, 248, 0.28)');
          drawRadialGlow(ctx, w, h, w * 0.82, h * 0.7, 340, 'rgba(232, 121, 249, 0.32)');

          // Triangle lumineux central (clin d'œil exact au wallpaper du moniteur incurvé)
          ctx.save();
          ctx.shadowColor = '#f5d0fe';
          ctx.shadowBlur = 45;
          const triGrad = ctx.createLinearGradient(w * 0.5, h * 0.14, w * 0.5, h * 0.62);
          triGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          triGrad.addColorStop(0.65, 'rgba(245, 208, 254, 0.82)');
          triGrad.addColorStop(1, 'rgba(168, 85, 247, 0.08)');
          ctx.fillStyle = triGrad;
          ctx.beginPath();
          ctx.moveTo(w * 0.5, h * 0.14);
          ctx.lineTo(w * 0.64, h * 0.62);
          ctx.lineTo(w * 0.36, h * 0.62);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Chaînes de montagnes au crépuscule à gauche et à droite
          const drawPeak = (points, fill) => {
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(points[0][0], points[0][1]);
            for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
            ctx.closePath();
            ctx.fill();
          };
          drawPeak(
            [
              [0, h * 0.82],
              [0, h * 0.2],
              [w * 0.17, h * 0.38],
              [w * 0.38, h * 0.64],
              [w * 0.52, h * 0.78],
            ],
            '#0d0a1a'
          );
          drawPeak(
            [
              [w, h * 0.82],
              [w, h * 0.18],
              [w * 0.84, h * 0.36],
              [w * 0.69, h * 0.34],
              [w * 0.48, h * 0.78],
            ],
            '#100b20'
          );

          // Brume néon au sol
          drawRadialGlow(ctx, w, h, w * 0.5, h * 0.78, 520, 'rgba(168, 85, 247, 0.35)');
          drawRadialGlow(ctx, w, h, w * 0.32, h * 0.8, 260, 'rgba(56, 189, 248, 0.3)');

          // En-tête minimal & identité Fabio intégrée proprement
          ctx.fillStyle = 'rgba(248, 250, 252, 0.82)';
          ctx.font = '600 20px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText('FABIO.DEV // PORTFOLIO 3D', 68, 72);
          ctx.textAlign = 'right';
          ctx.fillStyle = '#f0abfc';
          ctx.fillText('● MODE IMMERSIF', w - 68, 72);

          // Titre principal centré dans la lumière
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(15, 10, 30, 0.85)';
          ctx.shadowBlur = 24;
          ctx.font = '800 84px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Fabio Rakotoharimanga', w * 0.5, h * 0.53);
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '500 26px "Inter", sans-serif';
          ctx.fillText('Développeur Full-Stack Web & Mobile', w * 0.5, h * 0.61);

          ctx.fillStyle = '#c4b5fd';
          ctx.font = '600 19px "JetBrains Mono", monospace';
          ctx.fillText('CAP · Budget Madagascar   •   Sales Tracker Pro   •   Famatsiana.mg', w * 0.5, h * 0.69);

          // Invitation de scroll en bas de l'écran
          ctx.fillStyle = 'rgba(15, 10, 30, 0.68)';
          ctx.strokeStyle = 'rgba(240, 171, 252, 0.5)';
          ctx.lineWidth = 2;
          const pillW = 540;
          const pillH = 50;
          const px = w * 0.5 - pillW * 0.5;
          const py = h - 98;
          ctx.beginPath();
          ctx.roundRect(px, py, pillW, pillH, 25);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#f5d0fe';
          ctx.font = '700 20px "JetBrains Mono", monospace';
          ctx.fillText('SCROLL ↓ POUR ENTRER DANS LE PORTFOLIO', w * 0.5, py + 32);
        },
        disposables
      );

      const scrGeo = curveGeometry(new THREE.PlaneGeometry(2.82, 1.50, 48, 12), 1.43, 0.22);
      const scrMesh = new THREE.Mesh(scrGeo, bas(tvPreviewTex));
      scrMesh.position.set(0, 0.02, 0.025);
      tvGroup.add(scrMesh);

      // --- 6. ENCEINTE STUDIO COMPACTE ---
      addBox(0.38, 0.56, 0.36, std(0x1b1d26, 0.4, 0.4), 2.82, 0.98, -0.42);
      const woofer = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 24)),
        std(0x0c0d12, 0.6)
      );
      woofer.rotation.x = Math.PI / 2;
      woofer.position.set(2.82, 0.92, -0.235);
      scene.add(woofer);
      const tweeter = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 20)),
        std(0x2c3040, 0.4)
      );
      tweeter.rotation.x = Math.PI / 2;
      tweeter.position.set(2.82, 1.12, -0.235);
      scene.add(tweeter);

      // --- 7. LAMPE CYLINDRIQUE CLIQUABLE ---
      const lamp = new THREE.Group();
      lamp.position.set(-1.55, 0.7, -0.35);
      scene.add(lamp);

      const lampBase = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.16, 0.17, 0.09, 32)),
        std(0x9ca0b0, 0.3, 0.7)
      );
      lampBase.position.y = 0.045;
      lamp.add(lampBase);

      const lampTop = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 32)),
        std(0x1e202b, 0.4, 0.6)
      );
      lampTop.position.y = 0.66;
      lamp.add(lampTop);

      const cageMat = std(0xc89d6c, 0.35, 0.8);
      const cageGeo = track(new THREE.CylinderGeometry(0.006, 0.006, 0.58, 8));
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const barMesh = new THREE.Mesh(cageGeo, cageMat);
        barMesh.position.set(Math.cos(ang) * 0.145, 0.36, Math.sin(ang) * 0.145);
        lamp.add(barMesh);
      }

      const rodMat = track(new THREE.MeshBasicMaterial({ color: 0xffb454 }));
      const rod = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 16)), rodMat);
      rod.position.y = 0.36;
      lamp.add(rod);

      const lampHit = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.38, 0.38, 0.95, 12)),
        track(new THREE.MeshBasicMaterial({ visible: false }))
      );
      lampHit.position.y = 0.42;
      lamp.add(lampHit);

      // --- 8. ÉCLAIRAGES & HALOS ---
      const lampLight = new THREE.PointLight(0xff9d3b, 2.4, 5.5);
      lampLight.position.set(-1.55, 1.15, -0.2);
      lampLight.castShadow = true;
      lampLight.shadow.mapSize.set(1024, 1024);
      lampLight.shadow.bias = -0.002;
      scene.add(lampLight);

      scene.add(new THREE.AmbientLight(0x3a2b60, 0.8));
      const rimPurple = new THREE.PointLight(0xd946ef, 2.0, 14);
      rimPurple.position.set(1.12, 2.35, -0.78);
      scene.add(rimPurple);

      const screenGlow = new THREE.PointLight(0xa855f7, 1.45, 8);
      screenGlow.position.set(1.12, 1.72, 0.45);
      scene.add(screenGlow);

      const underShelfGlow = new THREE.PointLight(0xc026d3, 1.15, 4.5);
      underShelfGlow.position.set(1.12, 0.78, -0.15);
      scene.add(underShelfGlow);

      const glowTex = createCanvasTexture(
        128,
        128,
        (ctx, w, h) => drawRadialGlow(ctx, w, h, 64, 64, 64, 'rgba(255,255,255,1)'),
        disposables
      );
      const addGlowSprite = (x, y, z, sx, sy, color, opacity) => {
        const spMat = track(
          new THREE.SpriteMaterial({
            map: glowTex,
            color,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false,
            opacity,
          })
        );
        const sp = new THREE.Sprite(spMat);
        sp.position.set(x, y, z);
        sp.scale.set(sx, sy, 1);
        scene.add(sp);
        return sp;
      };
      const lampGlow = addGlowSprite(-1.55, 1.06, -0.35, 1.7, 1.7, 0xff9d3b, 0.85);
      addGlowSprite(1.12, 1.82, -0.72, 5.4, 3.3, 0xc026d3, 0.62);
      addGlowSprite(1.12, 1.72, -0.68, 4.1, 2.4, 0x8b5cf6, 0.55);

      scene.traverse((o) => {
        if (o.isMesh && o.material.isMeshStandardMaterial) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });

      // --- 9. INTERACTIONS SOURIS (PARALLAXE + RAYCAST LAMPE) ---
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();
      let mxn = 0;
      let myn = 0;
      let sx = 0;
      let sy = 0;

      const hitTestTarget = (clientX, clientY) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.set(
          ((clientX - rect.left) / rect.width) * 2 - 1,
          -((clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(pointerNdc, camera);
        if (raycaster.intersectObject(lampHit).length > 0) return 'lamp';
        if (raycaster.intersectObject(scrMesh).length > 0) return 'screen';
        return null;
      };

      const onPointerMove = (e) => {
        mxn = e.clientX / window.innerWidth - 0.5;
        myn = e.clientY / window.innerHeight - 0.5;
        if (e.pointerType !== 'mouse' || pausedRef.current) {
          renderer.domElement.style.cursor = '';
          return;
        }
        renderer.domElement.style.cursor = hitTestTarget(e.clientX, e.clientY) ? 'pointer' : '';
      };

      const onPointerDown = (e) => {
        if (pausedRef.current) return;
        const target = hitTestTarget(e.clientX, e.clientY);
        if (target === 'lamp' && toggleLampRef.current) {
          toggleLampRef.current();
        } else if (target === 'screen' && enterScreenRef.current) {
          enterScreenRef.current();
        }
      };

      renderer.domElement.addEventListener('pointermove', onPointerMove);
      renderer.domElement.addEventListener('pointerdown', onPointerDown);

      // --- 10. GSAP SCROLLTRIGGER SCRUBBING ---
      const scrollState = { p: 0 };
      const updateRawScrollFallback = () => {
        const max = storyEl.offsetHeight - window.innerHeight;
        if (max <= 0) return 0;
        return Math.min(1, Math.max(0, -storyEl.getBoundingClientRect().top / max));
      };

      let lastReportedP = -1;
      const reportProgress = (val) => {
        if (Math.abs(val - lastReportedP) > 0.004 || val <= 0.001 || val >= 0.999) {
          lastReportedP = val;
          if (onProgressRef.current) onProgressRef.current(val);
        }
      };

      scrollTween = gsap.to(scrollState, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: storyEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: calm ? true : 0.85,
          invalidateOnRefresh: true,
          onUpdate: () => {
            reportProgress(scrollState.p);
          },
        },
      });
      ScrollTrigger.refresh();

      // --- 11. RESIZE & ZOOM EXACT VERS L'ÉCRAN TV ---
      let curW = 0;
      let curH = 0;
      let endZ = 1.65;

      const resizeIfNeeded = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (curW === w && curH === h) return;
        curW = w;
        curH = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const t = Math.tan((camera.fov * Math.PI) / 360);
        endZ = -0.455 + Math.max(0.75 / t, 1.41 / (t * camera.aspect)) * 0.86;
      };

      // --- 12. RENDER LOOP (SE MET EN PAUSE À 0% CPU QUAND DANS LE PORTFOLIO) ---
      const smooth3 = (f) => f * f * (3 - 2 * f);
      const lerpArr = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
      const lampOffColor = new THREE.Color(0x3a2a1a);
      const lampOnColor = new THREE.Color(0xffb454);
      let lampLevel = lampOnRef.current ? 1 : 0;

      const frame = () => {
        if (pausedRef.current) {
          rafId = null;
          return;
        }
        rafId = requestAnimationFrame(frame);

        resizeIfNeeded();

        const p = scrollTween?.scrollTrigger ? scrollState.p : updateRawScrollFallback();
        reportProgress(p);
        const keyframes = [
          [0, [-1.45, 1.95, 7.6], [-0.45, 1.28, -0.35]],
          [0.5, [0.58, 1.82, 4.7], [0.82, 1.58, -0.42]],
          [1, [1.12, 1.74, endZ], [1.12, 1.74, -0.48]],
        ];

        const seg = p < 0.5 ? 0 : 1;
        const e = smooth3((p - keyframes[seg][0]) / (keyframes[seg + 1][0] - keyframes[seg][0]));
        const pos = lerpArr(keyframes[seg][1], keyframes[seg + 1][1], e);
        const look = lerpArr(keyframes[seg][2], keyframes[seg + 1][2], e);

        camera.position.set(pos[0], pos[1], pos[2]);

        if (!calm) {
          sx += (mxn - sx) * 0.05;
          sy += (myn - sy) * 0.05;
          camera.position.x += sx * 0.25 * (1 - p);
          camera.position.y -= sy * 0.15 * (1 - p);
        }

        camera.lookAt(look[0], look[1], look[2]);

        lampLevel += ((lampOnRef.current ? 1 : 0) - lampLevel) * 0.12;
        lampLight.intensity = 2.4 * lampLevel;
        rodMat.color.copy(lampOffColor).lerp(lampOnColor, lampLevel);
        lampGlow.material.opacity = 0.85 * lampLevel;

        renderer.render(scene, camera);
      };

      resumeRenderRef.current = () => {
        if (!rafId && !pausedRef.current) {
          rafId = requestAnimationFrame(frame);
        }
      };

      if (!pausedRef.current) {
        rafId = requestAnimationFrame(frame);
      }

      return () => {
        resumeRenderRef.current = null;
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        if (rafId) cancelAnimationFrame(rafId);
        if (scrollTween) {
          if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
          scrollTween.kill();
        }
        disposables.forEach((d) => {
          if (d && typeof d.dispose === 'function') d.dispose();
        });
        renderer.dispose();
      };
    } catch (err) {
      console.error('WebGL error in Desk3DScene:', err);
      if (onWebGLError) onWebGLError();
    }
  }, [storyRef, onWebGLError]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Bureau 3D interactif de Fabio Rakotoharimanga. Cliquez sur la lampe pour l'allumer ou l'éteindre, ou défilez pour entrer dans l'écran."
      className="block absolute inset-0 w-full h-full touch-pan-y"
    />
  );
}
