import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Zap, Heart } from 'lucide-react';

/**
 * SingularityCore (JSX port for BEUNOW Vite/JavaScript stack)
 * Preserves orbital Kepler particle physics, 3D tilt perspective projection,
 * pointer gravitational lensing (hover pushes, click/hold pulls), and gravity
 * wave pulses — tuned to BEUNOW purple palette and optimized for mobile.
 */
export function SingularityCore({
  headline = 'ALWAYS ON',
  sublabel = null,
  className = '',
  particleCount = 2600,
  theme = 'dark', // 'dark' | 'light'
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);

  const [isRunning, setIsRunning] = useState(true);
  const isDark = theme === 'dark';

  // Pointer state for Gravitational Lensing
  const pointerRef = useRef({
    x: -2000,
    y: -2000,
    targetX: -2000,
    targetY: -2000,
    radius: 190,
    isDown: false,
  });

  const particlesRef = useRef([]);
  const wavesRef = useRef([]);
  const dimensionsRef = useRef({ width: 0, height: 0 });

  // Nearly top-down orbital disk tilt
  const TILT_ANGLE = 0.14;

  // --- Initialize Orbital Disk ---
  const initSystem = useCallback(() => {
    const { width, height } = dimensionsRef.current;
    if (!width || !height) return;

    const isMobile = width < 640;
    const activeCount = isMobile ? Math.min(particleCount, 1100) : particleCount;

    const particles = [];
    const maxR = Math.min(width, height) * 0.46;
    const minR = Math.min(width, height) * 0.14;

    for (let i = 0; i < activeCount; i++) {
      // Bias distribution towards inner edge for a glowing purple core
      const distribution = Math.pow(Math.random(), 2);
      const radius = minR + distribution * (maxR - minR);

      // Kepler-inspired angular speed (faster closer to center)
      const speed = (minR / radius) * 0.014 + 0.002;

      particles.push({
        id: i,
        angle: Math.random() * Math.PI * 2,
        baseRadius: radius,
        radius,
        speed,
        yOffset: (Math.random() - 0.5) * (radius * 0.15),
        size: Math.random() * 1.6 + 0.55,
        hueOffset: Math.random() * 28 - 14,
      });
    }
    particlesRef.current = particles;
  }, [particleCount]);

  // --- Visibility observer to pause offscreen canvas for mobile battery/FPS ---
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);
    return () => io.disconnect();
  }, []);

  // --- Canvas Resize Observer ---
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const rect = entry.contentRect;
        if (!rect.width || !rect.height) continue;

        const isMobile = rect.width < 640;
        const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

        dimensionsRef.current = { width: rect.width, height: rect.height };
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);

        initSystem();
      }
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, [initSystem]);

  // --- Main Render & Physics Loop ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animId = 0;

    const render = () => {
      if (!isRunning || !isVisibleRef.current) {
        animId = requestAnimationFrame(render);
        return;
      }

      const { width, height } = dimensionsRef.current;
      if (!width || !height) {
        animId = requestAnimationFrame(render);
        return;
      }

      const pointer = pointerRef.current;
      const particles = particlesRef.current;
      const waves = wavesRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;

      // Trailing fill tuned to BEUNOW deep indigo or soft lavender
      ctx.fillStyle = isDark
        ? 'rgba(14, 9, 30, 0.24)'
        : 'rgba(248, 243, 255, 0.28)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const maxR = Math.min(width, height) * 0.46;
      const minR = Math.min(width, height) * 0.14;
      const spanR = Math.max(1, maxR - minR);

      // Update Gravity Waves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += 10;
        w.strength *= 0.94;
        if (w.radius > w.maxRadius || w.strength < 0.01) {
          waves.splice(i, 1);
        }
      }

      const cosTilt = Math.cos(TILT_ANGLE);
      const sinTilt = Math.sin(TILT_ANGLE);
      const fov = 600;
      const cameraZ = 600;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.angle += p.speed;
        p.radius += (p.baseRadius - p.radius) * 0.05;

        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w];
          const distToWave = Math.abs(p.radius - wave.radius);
          if (distToWave < 32) {
            p.radius += (1 - distToWave / 32) * wave.strength * 10;
          }
        }

        const x3D = Math.cos(p.angle) * p.radius;
        const z3D = Math.sin(p.angle) * p.radius;
        const y3D = p.yOffset;

        const ry = y3D * cosTilt - z3D * sinTilt;
        const rz = y3D * sinTilt + z3D * cosTilt;

        const scale = fov / (cameraZ + rz);
        let projX = centerX + x3D * scale;
        let projY = centerY + ry * scale;

        // Gravitational Lensing around cursor
        const dx = projX - pointer.x;
        const dy = projY - pointer.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < pointer.radius && distToMouse > 0) {
          const warpForce = Math.pow(1 - distToMouse / pointer.radius, 2);
          const direction = pointer.isDown ? -1 : 1;
          projX += (dx / distToMouse) * warpForce * 38 * direction;
          projY += (dy / distToMouse) * warpForce * 38 * direction;
        }

        // BEUNOW Purple Palette (Hue 258°–288°: royal purple → electric violet → soft lilac)
        const temperature = Math.max(0, Math.min(1, 1 - (p.baseRadius - minR) / spanR));
        const hue = 266 + temperature * 20 + p.hueOffset;

        if (isDark) {
          ctx.fillStyle = `hsla(${hue}, 92%, ${46 + temperature * 40}%, ${0.32 + temperature * 0.68})`;
        } else {
          ctx.fillStyle = `hsla(${hue}, 84%, ${34 + (1 - temperature) * 24}%, ${0.35 + temperature * 0.58})`;
        }

        const depthScale = Math.max(0.15, scale);
        ctx.beginPath();
        ctx.arc(projX, projY, p.size * depthScale * (1 + temperature * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, isDark]);

  // --- Event Handlers ---
  const handlePointerMove = (e) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    pointerRef.current.targetX = e.clientX - rect.left;
    pointerRef.current.targetY = e.clientY - rect.top;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = -2000;
    pointerRef.current.targetY = -2000;
    pointerRef.current.isDown = false;
  };

  const triggerGravityWave = () => {
    const { width, height } = dimensionsRef.current;
    wavesRef.current.push({
      radius: Math.min(width, height) * 0.14,
      maxRadius: Math.max(width, height) * 0.85,
      strength: 2.6,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onMouseDown={() => {
        pointerRef.current.isDown = true;
      }}
      onMouseUp={() => {
        pointerRef.current.isDown = false;
      }}
      className={`singularity-root ${isDark ? 'singularity-dark' : 'singularity-light'} ${className}`}
    >
      <canvas ref={canvasRef} className="singularity-canvas" />

      <div className="singularity-overlay">
        <div className="singularity-controls">
          <button
            type="button"
            onClick={triggerGravityWave}
            className="singularity-btn"
            title="Emit Gravity Wave"
          >
            <Zap size={14} />
            <span>PULSE</span>
          </button>

          <button
            type="button"
            onClick={() => setIsRunning((prev) => !prev)}
            className="singularity-btn singularity-btn-icon"
            aria-label={isRunning ? 'Pause particle animation' : 'Resume particle animation'}
          >
            {isRunning ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>

        <div className="singularity-center">
          <span className="singularity-headline">{headline}</span>
          {sublabel ? (
            <span className="singularity-sublabel">{sublabel}</span>
          ) : (
            <a
              href="https://www.tenspick.com"
              target="_blank"
              rel="noopener noreferrer"
              className="singularity-credit-link"
              onMouseDown={(e) => e.stopPropagation()}
              onMouseUp={(e) => e.stopPropagation()}
            >
              <span>MADE WITH</span>
              <Heart size={13} fill="#ef4444" stroke="#ef4444" aria-hidden="true" />
              <span>IN INDIA BY TENSPICK LABS</span>
            </a>
          )}
        </div>

        <div />
      </div>
    </div>
  );
}

export default SingularityCore;
