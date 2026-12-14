import React, { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as THREE from 'three';
import { DISTRICT_FLOATING_ICONS } from '../data/skillIcons';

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

function createFloatingIconSpriteTexture(IconComp, label, iconColor, districtColorHex) {
  const size = 192;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const drawBadge = (img) => {
    ctx.clearRect(0, 0, size, size);

    // Outer ambient glow
    const cx = size / 2;
    const cy = size / 2 - 12;
    const glow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 74);
    glow.addColorStop(0, `${districtColorHex}44`);
    glow.addColorStop(1, 'rgba(32, 24, 54, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();

    // Dark twilight circular glass badge
    ctx.fillStyle = 'rgba(26, 18, 46, 0.9)';
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.strokeStyle = iconColor || districtColorHex;
    ctx.stroke();

    // Vector SVG icon centered inside circle
    if (img) {
      ctx.drawImage(img, cx - 28, cy - 28, 56, 56);
    }

    // Crisp label pill below badge
    ctx.font = '600 20px "Space Grotesk", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textWidth = Math.min(168, ctx.measureText(label).width + 24);
    const pillY = size - 24;

    ctx.fillStyle = 'rgba(20, 14, 38, 0.9)';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(cx - textWidth / 2, pillY - 14, textWidth, 28, 14);
    } else {
      ctx.rect(cx - textWidth / 2, pillY - 14, textWidth, 28);
    }
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `${districtColorHex}aa`;
    ctx.stroke();

    ctx.fillStyle = '#fff6ee';
    ctx.fillText(label, cx, pillY + 1);

    texture.needsUpdate = true;
  };

  // Draw initial frame immediately
  drawBadge(null);

  // Convert real react-icons SVG into Image and paint onto CanvasTexture
  try {
    let svgMarkup = renderToStaticMarkup(<IconComp size={64} color={iconColor} />);
    if (!svgMarkup.includes('xmlns=')) {
      svgMarkup = svgMarkup.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      drawBadge(img);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
    };
    img.src = url;
  } catch {
    // Badge still renders cleanly with label if SVG serialization fails
  }

  return texture;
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
      const hueStrings = ['#f2a65a', '#4fa8ff', '#56d6a0', '#c78bff', '#ff6f7d', '#ffd166'];
      const districts = [];
      const towers = [];
      const floatingIcons = [];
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

        // Create floating holographic skill icon sprites hovering above district n
        const iconsForDistrict = DISTRICT_FLOATING_ICONS[n] || [];
        iconsForDistrict.forEach((item, idx) => {
          const iconTex = createFloatingIconSpriteTexture(
            item.Icon,
            item.label,
            item.color,
            hueStrings[n]
          );
          const spriteMat = new THREE.SpriteMaterial({
            map: iconTex,
            transparent: true,
            depthWrite: false,
            opacity: 0.95,
          });
          disposables.push(iconTex, spriteMat);

          const sprite = new THREE.Sprite(spriteMat);
          const angle = (idx / iconsForDistrict.length) * Math.PI * 2;
          const radius = iconsForDistrict.length > 4 ? 5.6 + (idx % 2) * 1.6 : 4.8;
          const baseY = 10.5 + (idx % 3) * 1.9;
          sprite.scale.set(2.9, 2.9, 1);
          sprite.position.set(
            x + Math.cos(angle) * radius,
            baseY,
            z + Math.sin(angle) * radius
          );
          scene.add(sprite);
          floatingIcons.push({
            sprite,
            mat: spriteMat,
            cx: x,
            cz: z,
            baseY,
            angle,
            radius,
            speed: 0.25 + (idx % 3) * 0.08,
            phase: idx * 0.9 + n * 1.3,
            districtIndex: n,
          });
        });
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
      const clock = new THREE.Clock();

      const frame = () => {
        rafId = requestAnimationFrame(frame);
        const elapsed = clock.getElapsedTime();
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

        // Animate floating holographic skill icons orbiting & bobbing over each district
        floatingIcons.forEach((fi) => {
          const proximity = calm
            ? 1
            : Math.min(1, Math.max(0.25, 1.65 - Math.abs(t - (fi.districtIndex + 1)) * 0.75));
          const currentAngle = fi.angle + (calm ? 0 : elapsed * fi.speed);
          const bob = calm ? 0 : Math.sin(elapsed * 1.6 + fi.phase) * 0.65;

          fi.sprite.position.set(
            fi.cx + Math.cos(currentAngle) * fi.radius,
            fi.baseY * (0.45 + 0.55 * proximity) + bob,
            fi.cz + Math.sin(currentAngle) * fi.radius
          );
          const s = (wide ? 2.85 : 3.2) * (0.65 + 0.45 * proximity);
          fi.sprite.scale.set(s, s, 1);
          fi.mat.opacity = 0.45 + 0.55 * proximity;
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
