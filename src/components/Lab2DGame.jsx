import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { FiPlay, FiPause, FiRotateCcw, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';

const ARENA_W = 16;
const ARENA_H = 10;
const HALF_W = ARENA_W / 2;
const HALF_H = ARENA_H / 2;
const PADDLE_Y = -4.1;
const PADDLE_W = 2.7;
const PADDLE_H = 0.34;
const BALL_R = 0.22;

const ROW_COLORS = [0xfef08a, 0x38bdf8, 0xc4b5fd, 0x4ade80];
const BEST_KEY = 'fabio_lab_2d_best';

function detectWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function Lab2DGame() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [webglOk, setWebglOk] = useState(() => detectWebGL());
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'paused' | 'gameover'
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);

  const stateRef = useRef({
    status: 'idle',
    score: 0,
    lives: 3,
    level: 1,
    paddleX: 0,
    targetPaddleX: null,
    keys: { left: false, right: false },
    ballX: 0,
    ballY: PADDLE_Y + 0.55,
    vx: 4.8,
    vy: 5.4,
    inView: true,
    resetRequested: false,
    nextWaveRequested: false,
  });

  const syncScore = useCallback((nextScore) => {
    setScore(nextScore);
    setBest((prev) => {
      if (nextScore > prev) {
        try {
          localStorage.setItem(BEST_KEY, String(nextScore));
        } catch {
          // ignore storage errors
        }
        return nextScore;
      }
      return prev;
    });
  }, []);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    if (s.status === 'gameover' || s.status === 'idle') {
      s.score = 0;
      s.lives = 3;
      s.level = 1;
      s.paddleX = 0;
      s.targetPaddleX = null;
      s.resetRequested = true;
      setScore(0);
      setLives(3);
      setLevel(1);
    }
    s.status = 'playing';
    setStatus('playing');
  }, []);

  const togglePause = useCallback(() => {
    const s = stateRef.current;
    if (s.status === 'playing') {
      s.status = 'paused';
      setStatus('paused');
    } else if (s.status === 'paused') {
      s.status = 'playing';
      setStatus('playing');
    }
  }, []);

  const restartGame = useCallback(() => {
    const s = stateRef.current;
    s.score = 0;
    s.lives = 3;
    s.level = 1;
    s.paddleX = 0;
    s.targetPaddleX = null;
    s.resetRequested = true;
    s.status = 'playing';
    setScore(0);
    setLives(3);
    setLevel(1);
    setStatus('playing');
  }, []);

  useEffect(() => {
    if (!webglOk) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x080d1a, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-HALF_W, HALF_W, HALF_H, -HALF_H, 0.1, 20);
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    // Grille de fond 2D façon écran laboratoire
    const gridVerts = [];
    const gridMat = track(new THREE.LineBasicMaterial({ color: 0x162238, transparent: true, opacity: 0.7 }));
    for (let x = -HALF_W; x <= HALF_W; x += 1) {
      gridVerts.push(x, -HALF_H, -2, x, HALF_H, -2);
    }
    for (let y = -HALF_H; y <= HALF_H; y += 1) {
      gridVerts.push(-HALF_W, y, -2, HALF_W, y, -2);
    }
    const gridGeo = track(new THREE.BufferGeometry());
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
    scene.add(new THREE.LineSegments(gridGeo, gridMat));

    // Étoiles subtiles en parallaxe 2D
    const starCount = 36;
    const starGeo = track(new THREE.BufferGeometry());
    const starPositions = new Float32Array(starCount * 3);
    const starSpeeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * ARENA_W;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * ARENA_H;
      starPositions[i * 3 + 2] = -1.5;
      starSpeeds[i] = 0.25 + Math.random() * 0.55;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = track(new THREE.PointsMaterial({ color: 0x38bdf8, size: 3.5, sizeAttenuation: false, transparent: true, opacity: 0.45 }));
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Bordures lumineuses haut / gauche / droite
    const borderPts = [
      -HALF_W + 0.08, -HALF_H, 0,
      -HALF_W + 0.08, HALF_H - 0.08, 0,
      HALF_W - 0.08, HALF_H - 0.08, 0,
      HALF_W - 0.08, -HALF_H, 0,
    ];
    const borderGeo = track(new THREE.BufferGeometry());
    borderGeo.setAttribute('position', new THREE.Float32BufferAttribute(borderPts, 3));
    scene.add(new THREE.Line(borderGeo, track(new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 }))));

    // Raquette 2D
    const paddleGroup = new THREE.Group();
    const paddleBody = new THREE.Mesh(
      track(new THREE.PlaneGeometry(PADDLE_W, PADDLE_H)),
      track(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }))
    );
    const paddleCore = new THREE.Mesh(
      track(new THREE.PlaneGeometry(PADDLE_W - 0.35, PADDLE_H * 0.42)),
      track(new THREE.MeshBasicMaterial({ color: 0xe0f2fe }))
    );
    paddleCore.position.z = 0.05;
    paddleGroup.add(paddleBody, paddleCore);
    paddleGroup.position.set(0, PADDLE_Y, 0.2);
    scene.add(paddleGroup);

    // Balle 2D + traînée lumineuse
    const ballGeo = track(new THREE.CircleGeometry(BALL_R, 20));
    const ballMesh = new THREE.Mesh(ballGeo, track(new THREE.MeshBasicMaterial({ color: 0xfef08a })));
    ballMesh.position.set(0, PADDLE_Y + 0.55, 0.3);
    scene.add(ballMesh);

    const trailMeshes = [];
    const trailHistory = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(
        track(new THREE.CircleGeometry(BALL_R * (1 - i * 0.09), 14)),
        track(new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.42 * (1 - i / 8),
        }))
      );
      m.position.set(0, PADDLE_Y + 0.55, 0.15);
      scene.add(m);
      trailMeshes.push(m);
      trailHistory.push({ x: 0, y: PADDLE_Y + 0.55 });
    }

    // Briques (4 rangées x 8 colonnes)
    const COLS = 8;
    const ROWS = 4;
    const BRICK_W = 1.62;
    const BRICK_H = 0.48;
    const GAP_X = 0.18;
    const GAP_Y = 0.18;
    const brickGeo = track(new THREE.PlaneGeometry(BRICK_W, BRICK_H));
    const innerGeo = track(new THREE.PlaneGeometry(BRICK_W - 0.18, BRICK_H - 0.18));
    const bricks = [];

    const brickMaterials = ROW_COLORS.map((hex) => track(new THREE.MeshBasicMaterial({ color: hex })));
    const brickInnerMat = track(new THREE.MeshBasicMaterial({ color: 0x0b0f19, transparent: true, opacity: 0.25 }));

    const buildBricks = () => {
      bricks.forEach((b) => scene.remove(b.mesh));
      bricks.length = 0;
      const totalW = COLS * BRICK_W + (COLS - 1) * GAP_X;
      const startX = -totalW / 2 + BRICK_W / 2;
      const startY = 3.55;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const group = new THREE.Group();
          const outer = new THREE.Mesh(brickGeo, brickMaterials[r % brickMaterials.length]);
          const inner = new THREE.Mesh(innerGeo, brickInnerMat);
          inner.position.z = 0.02;
          group.add(outer, inner);
          const x = startX + c * (BRICK_W + GAP_X);
          const y = startY - r * (BRICK_H + GAP_Y);
          group.position.set(x, y, 0.1);
          scene.add(group);
          bricks.push({ mesh: group, x, y, alive: true, points: (ROWS - r) * 10 });
        }
      }
    };

    buildBricks();

    // Particules d'explosion à l'impact
    const particleGeo = track(new THREE.PlaneGeometry(0.14, 0.14));
    const particles = [];
    const spawnParticles = (x, y, colorHex) => {
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
        const speed = 2.2 + Math.random() * 3.0;
        const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
        const mesh = new THREE.Mesh(particleGeo, mat);
        mesh.position.set(x, y, 0.4);
        scene.add(mesh);
        particles.push({
          mesh,
          mat,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.45,
          maxLife: 0.45,
        });
      }
    };

    const resetBall = (currentLevel) => {
      const s = stateRef.current;
      const speedMul = 1 + Math.min(currentLevel - 1, 5) * 0.12;
      const dir = Math.random() > 0.5 ? 1 : -1;
      s.ballX = s.paddleX;
      s.ballY = PADDLE_Y + 0.55;
      s.vx = dir * (4.3 + Math.random() * 1.1) * speedMul;
      s.vy = 5.4 * speedMul;
      for (let i = 0; i < trailHistory.length; i++) {
        trailHistory[i].x = s.ballX;
        trailHistory[i].y = s.ballY;
      }
    };

    resetBall(1);

    // Redimensionnement réactif
    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h, false);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Contrôles clavier (← / → / A / Q / D) sans capturer le scroll vertical
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'q' || e.key === 'Q') {
        stateRef.current.keys.left = true;
        stateRef.current.targetPaddleX = null;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
        stateRef.current.targetPaddleX = null;
      }
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'q' || e.key === 'Q') {
        stateRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Contrôle souris / tactile dans le canvas
    const updatePointerX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const limit = HALF_W - PADDLE_W / 2 - 0.2;
      stateRef.current.targetPaddleX = Math.max(-limit, Math.min(limit, normX * HALF_W));
    };

    const onPointerMove = (e) => {
      if (stateRef.current.status !== 'playing') return;
      updatePointerX(e.clientX);
    };
    const onPointerDown = (e) => {
      if (stateRef.current.status !== 'playing') return;
      updatePointerX(e.clientX);
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);

    // Visibilité via IntersectionObserver pour économiser le CPU hors écran
    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          stateRef.current.inView = entry.isIntersecting;
        },
        { threshold: 0.05 }
      );
      io.observe(container);
    }

    let rafId = null;
    let lastTime = performance.now();

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      const s = stateRef.current;
      if (!s.inView && s.status !== 'playing') return;

      if (s.resetRequested) {
        s.resetRequested = false;
        buildBricks();
        resetBall(s.level);
      }

      // Animation des étoiles d'arrière-plan même au repos
      const starAttr = starGeo.attributes.position;
      for (let i = 0; i < starCount; i++) {
        let sy = starAttr.getY(i) - starSpeeds[i] * dt;
        if (sy < -HALF_H) sy = HALF_H;
        starAttr.setY(i, sy);
      }
      starAttr.needsUpdate = true;

      if (s.status === 'playing') {
        const limit = HALF_W - PADDLE_W / 2 - 0.16;

        // Déplacement de la raquette
        if (s.keys.left) s.paddleX -= 10.5 * dt;
        if (s.keys.right) s.paddleX += 10.5 * dt;
        if (s.targetPaddleX !== null) {
          s.paddleX += (s.targetPaddleX - s.paddleX) * Math.min(1, dt * 22);
        }
        s.paddleX = Math.max(-limit, Math.min(limit, s.paddleX));

        // Physique de la balle
        s.ballX += s.vx * dt;
        s.ballY += s.vy * dt;

        // Rebonds sur les murs gauche/droite/haut
        if (s.ballX - BALL_R <= -HALF_W + 0.12) {
          s.ballX = -HALF_W + 0.12 + BALL_R;
          s.vx = Math.abs(s.vx);
        } else if (s.ballX + BALL_R >= HALF_W - 0.12) {
          s.ballX = HALF_W - 0.12 - BALL_R;
          s.vx = -Math.abs(s.vx);
        }
        if (s.ballY + BALL_R >= HALF_H - 0.12) {
          s.ballY = HALF_H - 0.12 - BALL_R;
          s.vy = -Math.abs(s.vy);
        }

        // Rebond sur la raquette
        if (
          s.vy < 0 &&
          s.ballY - BALL_R <= PADDLE_Y + PADDLE_H / 2 &&
          s.ballY + BALL_R >= PADDLE_Y - PADDLE_H / 2 &&
          Math.abs(s.ballX - s.paddleX) <= PADDLE_W / 2 + BALL_R
        ) {
          const hitOffset = (s.ballX - s.paddleX) / (PADDLE_W / 2);
          const speed = Math.hypot(s.vx, s.vy);
          const angle = hitOffset * (Math.PI / 3);
          s.vx = Math.sin(angle) * speed;
          s.vy = Math.abs(Math.cos(angle) * speed);
          s.ballY = PADDLE_Y + PADDLE_H / 2 + BALL_R + 0.01;
          spawnParticles(s.ballX, PADDLE_Y + PADDLE_H / 2, 0x38bdf8);
        }

        // Collision avec les briques
        let remaining = 0;
        for (let i = 0; i < bricks.length; i++) {
          const b = bricks[i];
          if (!b.alive) continue;
          remaining++;

          const dx = s.ballX - b.x;
          const dy = s.ballY - b.y;
          const overlapX = BRICK_W / 2 + BALL_R - Math.abs(dx);
          const overlapY = BRICK_H / 2 + BALL_R - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            b.alive = false;
            b.mesh.visible = false;
            remaining--;

            if (overlapX < overlapY) {
              s.vx = dx > 0 ? Math.abs(s.vx) : -Math.abs(s.vx);
            } else {
              s.vy = dy > 0 ? Math.abs(s.vy) : -Math.abs(s.vy);
            }

            const rowIdx = Math.floor(i / COLS) % ROW_COLORS.length;
            spawnParticles(b.x, b.y, ROW_COLORS[rowIdx]);
            s.score += b.points;
            syncScore(s.score);
            break;
          }
        }

        // Vague suivante si toutes les briques sont détruites
        if (remaining === 0) {
          s.level += 1;
          setLevel(s.level);
          buildBricks();
          resetBall(s.level);
        }

        // Balle perdue en bas
        if (s.ballY - BALL_R < -HALF_H - 0.3) {
          s.lives -= 1;
          setLives(s.lives);
          if (s.lives <= 0) {
            s.status = 'gameover';
            setStatus('gameover');
          } else {
            resetBall(s.level);
          }
        }

        // Mise à jour traînée
        trailHistory.unshift({ x: s.ballX, y: s.ballY });
        trailHistory.pop();
      } else if (s.status === 'idle') {
        // Animation douce de démo avant de cliquer Jouer
        s.paddleX = Math.sin(now * 0.0014) * 2.2;
        s.ballX = s.paddleX;
        s.ballY = PADDLE_Y + 0.55 + Math.abs(Math.sin(now * 0.004)) * 0.16;
      }

      // Mise à jour particules
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          scene.remove(p.mesh);
          p.mat.dispose();
          particles.splice(i, 1);
          continue;
        }
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        const ratio = p.life / p.maxLife;
        p.mesh.scale.setScalar(ratio);
        p.mat.opacity = ratio;
      }

      paddleGroup.position.x = s.paddleX;
      ballMesh.position.set(s.ballX, s.ballY, 0.3);
      for (let i = 0; i < trailMeshes.length; i++) {
        const h = trailHistory[i] || { x: s.ballX, y: s.ballY };
        trailMeshes[i].position.set(h.x, h.y, 0.15);
        trailMeshes[i].visible = s.status === 'playing';
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);

      particles.forEach((p) => {
        scene.remove(p.mesh);
        p.mat.dispose();
      });
      disposables.forEach((d) => {
        if (typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
    };
  }, [webglOk, syncScore]);

  // Boutons tactiles gauche/droite pour mobile
  const setMoveDir = (dir, active) => {
    stateRef.current.keys[dir] = active;
    if (active) stateRef.current.targetPaddleX = null;
  };

  if (!webglOk) {
    return (
      <div className="w-full max-w-3xl mx-auto rounded-2xl border-2 border-[#1e293b] bg-[#080d1a] p-6 text-center font-code text-xs text-[#94a3b8]">
        WebGL n&apos;est pas disponible sur cet appareil pour afficher le mini-jeu Three.js.
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Châssis arcade compact */}
      <div className="rounded-2xl bg-[#0b101d] border-2 border-[#334155] p-2.5 sm:p-4 shadow-2xl">
        {/* Barre HUD */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#1e293b] text-[11px] sm:text-xs font-code">
          <div className="flex items-center gap-2 text-[#38bdf8] font-bold">
            <IoGameControllerOutline className="text-base" />
            <span className="font-pixel tracking-wide text-white text-[11px] sm:text-xs">CYBER BREAKER 2D</span>
            <span className="hidden sm:inline text-[#64748b]">· Three.js</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[#cbd5e1]">
            <span>
              SCORE <strong className="text-[#fef08a]">{score}</strong>
            </span>
            <span>
              NIV <strong className="text-[#38bdf8]">{level}</strong>
            </span>
            <span className="hidden xs:inline">
              RECORD <strong className="text-[#4ade80]">{best}</strong>
            </span>
            <span className="flex items-center gap-1" aria-label={`${lives} vies`}>
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx < lives ? 'bg-[#f43f5e] shadow-[0_0_6px_#f43f5e]' : 'bg-[#1e293b]'
                  }`}
                />
              ))}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {(status === 'playing' || status === 'paused') && (
              <button
                type="button"
                onClick={togglePause}
                className="p-1.5 rounded bg-[#1e293b] hover:bg-[#334155] text-white transition-colors cursor-pointer"
                title={status === 'paused' ? 'Reprendre' : 'Pause'}
                aria-label={status === 'paused' ? 'Reprendre' : 'Pause'}
              >
                {status === 'paused' ? <FiPlay size={13} /> : <FiPause size={13} />}
              </button>
            )}
            <button
              type="button"
              onClick={restartGame}
              className="p-1.5 rounded bg-[#1e293b] hover:bg-[#334155] text-[#38bdf8] transition-colors cursor-pointer"
              title="Recommencer"
              aria-label="Recommencer"
            >
              <FiRotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* Zone Canvas Three.js 2D */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#1e293b] bg-[#080d1a] touch-none select-none"
        >
          <canvas ref={canvasRef} className="block w-full h-full cursor-ew-resize" />

          {/* Overlays Start / Pause / Game Over */}
          {status !== 'playing' && (
            <div className="absolute inset-0 bg-[#080d1a]/70 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center">
              <span className="font-code text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#38bdf8] mb-1">
                {status === 'gameover'
                  ? `FIN DE PARTIE · SCORE ${score}`
                  : status === 'paused'
                  ? 'JEU EN PAUSE'
                  : 'MINI-JEU 2D EN THREE.JS'}
              </span>
              <h3 className="font-pixel text-lg sm:text-2xl text-white font-black tracking-wide mb-2">
                {status === 'gameover' ? 'BIEN JOUÉ !' : status === 'paused' ? 'PAUSE' : 'CYBER BREAKER'}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#94a3b8] font-code mb-4 max-w-sm">
                Déplacez la raquette à la souris, au doigt ou avec les touches ← / →.
              </p>
              <button
                type="button"
                onClick={status === 'paused' ? togglePause : startGame}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#080d1a] font-code font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(56,189,248,0.45)] transition-all cursor-pointer"
              >
                <FiPlay />
                <span>{status === 'gameover' ? 'REJOUER' : status === 'paused' ? 'REPRENDRE' : 'JOUER'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Contrôles tactiles rapides sur mobile */}
        <div className="mt-2.5 flex sm:hidden items-center justify-between gap-3">
          <button
            type="button"
            onPointerDown={() => setMoveDir('left', true)}
            onPointerUp={() => setMoveDir('left', false)}
            onPointerLeave={() => setMoveDir('left', false)}
            onPointerCancel={() => setMoveDir('left', false)}
            className="flex-1 py-2.5 rounded-lg bg-[#1e293b] active:bg-[#38bdf8] active:text-[#080d1a] text-white flex items-center justify-center font-code text-xs font-bold select-none"
          >
            <FiChevronLeft size={18} />
            <span>GAUCHE</span>
          </button>
          <button
            type="button"
            onPointerDown={() => setMoveDir('right', true)}
            onPointerUp={() => setMoveDir('right', false)}
            onPointerLeave={() => setMoveDir('right', false)}
            onPointerCancel={() => setMoveDir('right', false)}
            className="flex-1 py-2.5 rounded-lg bg-[#1e293b] active:bg-[#38bdf8] active:text-[#080d1a] text-white flex items-center justify-center font-code text-xs font-bold select-none"
          >
            <span>DROITE</span>
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
