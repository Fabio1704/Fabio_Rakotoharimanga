import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createWindowTexture() {
  const k = document.createElement('canvas');
  k.width = 64;
  k.height = 128;
  const x = k.getContext('2d');
  x.fillStyle = '#000';
  x.fillRect(0, 0, 64, 128);
  for (let i = 6; i < 60; i += 14) {
    for (let j = 8; j < 120; j += 14) {
      if (Math.random() > 0.45) {
        x.fillStyle = '#ffd9a0';
        x.fillRect(i, j, 7, 8);
      }
    }
  }
  return new THREE.CanvasTexture(k);
}

export default function CityScene({ onProgress, onWebGLError }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    let rafId = null;
    const disposables = [];

    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
      scene.fog = new THREE.Fog(0x8a4a6e, 45, 155);

      scene.add(new THREE.HemisphereLight(0xb9a5ff, 0x3a2030, 0.95));
      const sun = new THREE.DirectionalLight(0xffa066, 1.15);
      sun.position.set(20, 18, 10);
      scene.add(sun);

      const textures = [createWindowTexture(), createWindowTexture(), createWindowTexture()];
      textures.forEach((t) => disposables.push(t));

      const box = new THREE.BoxGeometry(1, 1, 1);
      box.translate(0, 0.5, 0);
      disposables.push(box);

      const mat = (c, o = {}) => {
        const m = new THREE.MeshLambertMaterial({ color: c, ...o });
        disposables.push(m);
        return m;
      };

      const add = (x, y, z, w, h, d, m) => {
        const b = new THREE.Mesh(box, m);
        b.position.set(x, y, z);
        b.scale.set(w, h, d);
        scene.add(b);
        return b;
      };

      // Ground plane + central avenue + dashed center stripes
      add(0, -1, -85, 240, 1, 280, mat(0x241c3d));
      add(0, 0, -85, 3.2, 0.05, 240, mat(0x0f0c1d));
      const roadLineMat = mat(0xffb36b, { emissive: 0xffb36b, emissiveIntensity: 0.35 });
      for (let z = 22; z > -195; z -= 5) {
        add(0, 0.06, z, 0.16, 0.02, 2, roadLineMat);
      }

      // 6 Districts along the avenue matching the CV chapters
      const hues = [0xf2a65a, 0x4fa8ff, 0x56d6a0, 0xc78bff, 0xff6f7d, 0xffd166];
      const districts = [];
      const towers = [];
      const buildingBaseMatCache = {};

      for (let n = 0; n < 6; n++) {
        const x = n % 2 ? -11 : 11;
        const z = -n * 28;
        districts.push([x, z]);

        add(x, 0.02, z, 15, 0.16, 15, mat(hues[n], { emissive: hues[n], emissiveIntensity: 0.28 }));

        for (let i = -2; i <= 2; i++) {
          for (let j = -2; j <= 2; j++) {
            const mid = !i && !j;
            const h = mid ? 12.5 : 2 + Math.random() * 6.5;
            const texIdx = (i + j + 4) % 3;
            const cacheKey = `${mid ? hues[n] : 'base'}_${texIdx}`;
            if (!buildingBaseMatCache[cacheKey]) {
              buildingBaseMatCache[cacheKey] = mat(mid ? hues[n] : 0x4a3d6b, {
                emissive: 0xffffff,
                emissiveMap: textures[texIdx],
                emissiveIntensity: 0.85,
              });
            }
            const b = add(x + i * 2.7, 0.1, z + j * 2.7, 1.8, h, 1.8, buildingBaseMatCache[cacheKey]);
            b.userData = { h, n };
            towers.push(b);
          }
        }
      }

      // Distant city silhouette skyline for depth
      const bgMat = mat(0x372d57);
      for (let i = 0; i < 170; i++) {
        const s = Math.random() > 0.5 ? 1 : -1;
        add(s * (24 + Math.random() * 32), 0, 28 - Math.random() * 225, 3, 2 + Math.random() * 9.5, 3, bgMat);
      }

      // Moving vehicle along the avenue
      const vehicle = new THREE.Group();
      scene.add(vehicle);
      [
        [0, 1, 0xffb36b],
        [1, 0.5, 0xfff6ee],
      ].forEach(([y, h, c]) => {
        const b = new THREE.Mesh(box, mat(c, { emissive: c, emissiveIntensity: 0.35 }));
        b.position.y = y + 0.3;
        b.scale.set(1.2, h, 3);
        vehicle.add(b);
      });

      let wide = true;
      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        wide = w > 768;
        camera.fov = wide ? 45 : 64;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', resize);
      resize();

      // 7 camera keyframes: Intro -> 5 intermediate districts -> Overview Finale
      const getKeyframes = () => {
        const k = [[[0, 34, 52], [wide ? -12 : 0, 0, -30]]];
        districts.slice(0, 5).forEach(([x, z]) => {
          k.push([
            [x + (wide ? -3 : 0), 17, z + 27],
            [x - (wide ? 9 : 0), wide ? 3 : -4, z],
          ]);
        });
        k.push([
          [0, 46, districts[5][1] + 50],
          [wide ? -10 : 0, 0, districts[5][1] + 20],
        ]);
        return k;
      };

      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const look = new THREE.Vector3();

      const getScrollProg = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight || 1;
        return Math.min(1, Math.max(0, window.scrollY / max));
      };

      let p = getScrollProg();

      const frame = () => {
        rafId = requestAnimationFrame(frame);
        const target = getScrollProg();
        p += (target - p) * (calm ? 1 : 0.07);

        const K = getKeyframes();
        const t = p * (K.length - 1);
        const i = Math.min(K.length - 2, Math.floor(t));
        let f = t - i;
        f = f * f * (3 - 2 * f);

        camera.position.copy(a.fromArray(K[i][0]).lerp(b.fromArray(K[i + 1][0]), f));
        look.copy(a.fromArray(K[i][1]).lerp(b.fromArray(K[i + 1][1]), f));
        camera.lookAt(look);

        towers.forEach((m) => {
          const g = calm ? 1 : Math.min(1, Math.max(0.14, 1.7 - Math.abs(t - (m.userData.n + 1)) * 0.85));
          m.scale.y = m.userData.h * g;
        });

        vehicle.position.z = 14 - p * 175;
        if (onProgress) onProgress(p);
        renderer.render(scene, camera);
      };

      frame();

      return () => {
        window.removeEventListener('resize', resize);
        if (rafId) cancelAnimationFrame(rafId);
        disposables.forEach((d) => d.dispose && d.dispose());
        renderer.dispose();
      };
    } catch (err) {
      console.error('WebGL error in CityScene:', err);
      cv.style.display = 'none';
      if (onWebGLError) onWebGLError();
    }
  }, [onProgress, onWebGLError]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Ville de compétences en 3D survolée au défilement"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
