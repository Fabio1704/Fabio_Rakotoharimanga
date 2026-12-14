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

    const cx = size / 2;
    const cy = size / 2 - 12;
    const glow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 74);
    glow.addColorStop(0, `${districtColorHex}44`);
    glow.addColorStop(1, 'rgba(32, 24, 54, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(26, 18, 46, 0.9)';
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.strokeStyle = iconColor || districtColorHex;
    ctx.stroke();

    if (img) {
      ctx.drawImage(img, cx - 28, cy - 28, 56, 56);
    }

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

  drawBadge(null);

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
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  } catch {
    // Fallback already drawn
  }

  return texture;
}

function createDriverAvatarTexture(profileUrl) {
  const size = 160;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const drawAvatar = (img) => {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;
    const r = 64;

    ctx.fillStyle = '#201836';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
      ctx.clip();
      const aspect = img.width / (img.height || 1);
      const drawW = r * 2;
      const drawH = drawW / aspect;
      ctx.drawImage(img, cx - r, cy - r, drawW, Math.max(drawW, drawH));
      ctx.restore();
    } else {
      ctx.fillStyle = '#ffb36b';
      ctx.font = '700 44px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('F', cx, cy);
    }

    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffb36b';
    ctx.beginPath();
    ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.stroke();

    texture.needsUpdate = true;
  };

  drawAvatar(null);

  if (profileUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => drawAvatar(img);
    img.src = profileUrl;
  }

  return texture;
}

function createSpeechBubbleTexture() {
  const w = 512;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const updateText = (text) => {
    ctx.clearRect(0, 0, w, h);

    const padX = 20;
    const boxW = w - padX * 2;
    const boxH = 104;
    const boxY = 12;

    // Bubble shadow + dark plum fill
    ctx.fillStyle = 'rgba(26, 18, 46, 0.94)';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(padX, boxY, boxW, boxH, 24);
    } else {
      ctx.rect(padX, boxY, boxW, boxH);
    }
    ctx.fill();

    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffb36b';
    ctx.stroke();

    // Pointer triangle at bottom center
    ctx.fillStyle = 'rgba(26, 18, 46, 0.94)';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 16, boxY + boxH - 2);
    ctx.lineTo(w / 2, boxY + boxH + 26);
    ctx.lineTo(w / 2 + 16, boxY + boxH - 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ffb36b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 16, boxY + boxH);
    ctx.lineTo(w / 2, boxY + boxH + 26);
    ctx.lineTo(w / 2 + 16, boxY + boxH);
    ctx.stroke();

    ctx.fillStyle = '#fff6ee';
    ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, boxY + boxH / 2);

    texture.needsUpdate = true;
  };

  updateText('Avancez pour voir mes compétences !');
  return { texture, updateText };
}

const CAR_SPEECH_LINES = [
  'Avancez pour voir mes compétences !',
  'Quartier Web : React, Django, Hono !',
  'Quartier Mobile : Flutter & Expo !',
  'Données, Docker & Cloudflare D1 !',
  'Mes projets en production !',
  'Formations à l’INSI & parcours !',
  'Contactez-moi pour collaborer !',
];

export default function CityScene({ profileUrl, onProgress, onWebGLError }) {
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
      add(0, 0, -85, 3.4, 0.05, 240, mat(0x0f0c1d));
      const roadLineMat = mat(0xffb36b, { emissive: 0xffb36b, emissiveIntensity: 0.35 });
      for (let z = 24; z > -195; z -= 5) {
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

        // Floating holographic skill icon sprites hovering above district n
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

      // Distant city silhouette skyline
      const bgMat = mat(0x372d57);
      for (let i = 0; i < 170; i++) {
        const s = Math.random() > 0.5 ? 1 : -1;
        add(s * (24 + Math.random() * 32), 0, 28 - Math.random() * 225, 3, 2 + Math.random() * 9.5, 3, bgMat);
      }

      // --- 3D CAR WITH WHEELS, HEADLIGHTS, DRIVER AVATAR & SPEECH BUBBLE ---
      const car = new THREE.Group();
      scene.add(car);

      const unitBox = new THREE.BoxGeometry(1, 1, 1);
      disposables.push(unitBox);

      const makePart = (sx, sy, sz, px, py, pz, color, extra = {}) => {
        const m = new THREE.Mesh(unitBox, mat(color, extra));
        m.scale.set(sx, sy, sz);
        m.position.set(px, py, pz);
        car.add(m);
        return m;
      };

      // Lower sporty chassis & bumper trim
      makePart(1.65, 0.24, 3.6, 0, 0.36, 0, 0x1b1433);
      // Main sculpted car body (warm twilight amber)
      makePart(1.56, 0.44, 3.45, 0, 0.64, 0, 0xffb36b, { emissive: 0xffb36b, emissiveIntensity: 0.22 });
      // Tapered hood slant highlight
      makePart(1.38, 0.14, 1.15, 0, 0.88, -0.95, 0xffc88a, { emissive: 0xffb36b, emissiveIntensity: 0.18 });
      // Sleek cabin roof + windshield glass
      makePart(1.26, 0.48, 1.72, 0, 1.08, 0.15, 0x261d47);
      makePart(1.28, 0.34, 1.56, 0, 1.06, 0.14, 0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.35 });
      makePart(1.22, 0.08, 1.48, 0, 1.32, 0.18, 0xfff6ee, { emissive: 0xfff6ee, emissiveIntensity: 0.2 });

      // Front headlights (facing -Z down the road)
      makePart(0.32, 0.16, 0.08, -0.5, 0.64, -1.73, 0xfff6ee, { emissive: 0xfff6ee, emissiveIntensity: 1.2 });
      makePart(0.32, 0.16, 0.08, 0.5, 0.64, -1.73, 0xfff6ee, { emissive: 0xfff6ee, emissiveIntensity: 1.2 });

      // Subtle glowing headlight beam cones on road
      const beamGeo = new THREE.ConeGeometry(0.95, 4.2, 16, 1, true);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xfff6ee,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      disposables.push(beamGeo, beamMat);
      [-0.5, 0.5].forEach((bx) => {
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.rotation.x = -Math.PI / 2;
        beam.position.set(bx, 0.52, -3.8);
        car.add(beam);
      });

      // Rear red taillights (+Z)
      makePart(0.34, 0.15, 0.08, -0.5, 0.66, 1.73, 0xff4d6d, { emissive: 0xff4d6d, emissiveIntensity: 1.1 });
      makePart(0.34, 0.15, 0.08, 0.5, 0.66, 1.73, 0xff4d6d, { emissive: 0xff4d6d, emissiveIntensity: 1.1 });

      // 4 Spinning Wheels + Hubcaps
      const tireGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 18);
      tireGeo.rotateZ(Math.PI / 2);
      const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.26, 12);
      rimGeo.rotateZ(Math.PI / 2);
      const tireMat = mat(0x110c21);
      const rimMat = mat(0xffb36b, { emissive: 0xffb36b, emissiveIntensity: 0.3 });
      disposables.push(tireGeo, rimGeo);

      const wheels = [];
      [
        [-0.82, 0.34, -1.08],
        [0.82, 0.34, -1.08],
        [-0.82, 0.34, 1.08],
        [0.82, 0.34, 1.08],
      ].forEach(([wx, wy, wz]) => {
        const wheelGroup = new THREE.Group();
        wheelGroup.add(new THREE.Mesh(tireGeo, tireMat), new THREE.Mesh(rimGeo, rimMat));
        wheelGroup.position.set(wx, wy, wz);
        car.add(wheelGroup);
        wheels.push(wheelGroup);
      });

      // Driver Avatar Sprite (Fabio's portrait inside/above car cabin)
      const avatarTex = createDriverAvatarTexture(profileUrl);
      const avatarMat = new THREE.SpriteMaterial({
        map: avatarTex,
        transparent: true,
        depthWrite: false,
      });
      const avatarSprite = new THREE.Sprite(avatarMat);
      avatarSprite.scale.set(1.5, 1.5, 1);
      avatarSprite.position.set(-0.22, 1.95, 0.12);
      car.add(avatarSprite);
      disposables.push(avatarTex, avatarMat);

      // 3D Speech Bubble Sprite floating above Fabio's car
      const speech = createSpeechBubbleTexture();
      const speechMat = new THREE.SpriteMaterial({
        map: speech.texture,
        transparent: true,
        depthWrite: false,
      });
      const speechSprite = new THREE.Sprite(speechMat);
      speechSprite.scale.set(6.4, 2.0, 1);
      speechSprite.position.set(0, 3.65, 0.1);
      car.add(speechSprite);
      disposables.push(speech.texture, speechMat);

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
      let lastSpeechIdx = -1;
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

        // Drive the car smoothly along the highway in frame & spin wheels
        car.position.z = 16 - p * 145;
        car.position.y = calm ? 0 : Math.sin(elapsed * 4) * 0.03;
        wheels.forEach((w) => {
          w.rotation.x = -p * 42;
        });

        const speechIdx = Math.min(CAR_SPEECH_LINES.length - 1, Math.round(p * (CAR_SPEECH_LINES.length - 1)));
        if (speechIdx !== lastSpeechIdx) {
          lastSpeechIdx = speechIdx;
          speech.updateText(CAR_SPEECH_LINES[speechIdx]);
        }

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
  }, [profileUrl, onProgress, onWebGLError]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Ville de compétences en 3D survolée au défilement"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
