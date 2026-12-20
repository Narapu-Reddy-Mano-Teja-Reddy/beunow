import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../../data/siteData';

/**
 * PendulumWipeHero — JSX port customized for BEUNOW.
 * A damped double pendulum hangs a glowing BEUNOW emblem charm from a cord.
 * The cord sweeps a hard wipe edge between two brand faces:
 * - Dark indigo face (the business bottleneck / question)
 * - Soft lavender face (the BEUNOW AI answer)
 * Each face swaps its next headline only while fully hidden by the wipe.
 */

const DARK_FACE = '#0e091e';
const LIGHT_FACE = '#f0e7ff';
const DARK_INK = '#17132b';
const LIGHT_INK = '#f4eeff';

const DEFAULT_QUESTIONS = ['MISSED\nLEADS?', 'SLOW\nREPLIES?', 'MANUAL\nWORK?'];
const DEFAULT_ANSWERS = ['BOOKED.\n24/7.', 'INSTANT\nAI.', 'AUTO-\nMATED.'];

// #region physics
const SWING = {
  g: 4.6,
  l1: 1,
  l2: 0.08,
  m1: 1.5,
  m2: 1,
  c1: 0.2,
  c2: 3,
  hand: 70,
  lagMax: 1.05,
  stop: 900,
  dt: 1 / 240,
};

function swingAcc(s, torque) {
  const { g, l1, l2, m1, m2, c1, c2 } = SWING;
  const d = s.a1 - s.a2;
  const den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
  const acc1 =
    (-g * (2 * m1 + m2) * Math.sin(s.a1) -
      m2 * g * Math.sin(s.a1 - 2 * s.a2) -
      2 * Math.sin(d) * m2 * (s.w2 * s.w2 * l2 + s.w1 * s.w1 * l1 * Math.cos(d))) /
    (l1 * den);
  const acc2 =
    (2 *
      Math.sin(d) *
      (s.w1 * s.w1 * l1 * (m1 + m2) +
        g * (m1 + m2) * Math.cos(s.a1) +
        s.w2 * s.w2 * l2 * m2 * Math.cos(d))) /
    (l2 * den);
  return [acc1 - c1 * s.w1 + torque, acc2 - c2 * (s.w2 - s.w1)];
}

function charmAcc(s, acc1) {
  const { g, l1, l2, c2 } = SWING;
  const ax = l1 * (acc1 * Math.cos(s.a1) - s.w1 * s.w1 * Math.sin(s.a1));
  const ay = l1 * (acc1 * Math.sin(s.a1) + s.w1 * s.w1 * Math.cos(s.a1));
  return -((g + ay) * Math.sin(s.a2) + ax * Math.cos(s.a2)) / l2 - c2 * (s.w2 - s.w1);
}

function stepSwing(s, torque, dragTo) {
  const dt = SWING.dt;
  let acc1;
  let acc2;
  if (dragTo === null) {
    [acc1, acc2] = swingAcc(s, torque);
  } else {
    acc1 = SWING.hand * (dragTo - s.a1) - 2 * Math.sqrt(SWING.hand) * s.w1;
    acc2 = charmAcc(s, acc1);
  }
  const lag = s.a2 - s.a1;
  const over = Math.abs(lag) - SWING.lagMax;
  if (over > 0) acc2 -= Math.sign(lag) * (SWING.stop * over + 14 * Math.abs(s.w2 - s.w1));
  s.w1 += acc1 * dt;
  s.w2 += acc2 * dt;
  const lim = 1.25;
  if (s.a1 > lim && s.w1 > 0) s.w1 *= 0.9;
  if (s.a1 < -lim && s.w1 < 0) s.w1 *= 0.9;
  s.a1 += s.w1 * dt;
  s.a2 += s.w2 * dt;
}

function amplitudeOf(s) {
  const w0sq = SWING.g / (SWING.l1 + SWING.l2);
  const e = (s.w1 * s.w1) / (2 * w0sq) + (1 - Math.cos(s.a1));
  return Math.acos(Math.max(-1, 1 - e));
}

function pumpTorque(s, target) {
  const err = target - amplitudeOf(s);
  const k = Math.max(-0.7, Math.min(0.9, 9 * err));
  return (k * s.w1) / (Math.abs(s.w1) + 0.25);
}
// #endregion physics

// #region wipe
function angleFrom(p, x) {
  return Math.atan2(x[0] - p[0], x[1] - p[1]);
}

function rightOfLine(p, a, w, h) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const f = (q) => (q[0] - p[0]) * c - (q[1] - p[1]) * s;
  const box = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const out = [];
  for (let i = 0; i < 4; i++) {
    const A = box[i];
    const B = box[(i + 1) % 4];
    const fa = f(A);
    const fb = f(B);
    if (fa >= 0) out.push(A);
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb);
      out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
    }
  }
  return out;
}

function spanOf(p, x0, y0, x1, y1) {
  const as = [
    angleFrom(p, [x0, y0]),
    angleFrom(p, [x1, y0]),
    angleFrom(p, [x1, y1]),
    angleFrom(p, [x0, y1]),
  ];
  return [Math.min(...as), Math.max(...as)];
}

function hiddenSide(a, span) {
  if (a < span[0]) return 'L';
  if (a > span[1]) return 'R';
  return null;
}

function dropIn(t) {
  const u = Math.max(0, t - 0.15);
  if (u <= 0) return 0.55;
  const k = 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u);
  return 0.55 + 0.45 * Math.min(1.04, k);
}

function splitLines(s) {
  return s.split('\n');
}
// #endregion wipe

const PENDULUM_CSS = `
.pwh-root{position:relative;width:100%;overflow:hidden;container-type:size;isolation:isolate;--pwh-g:clamp(22px,4cqw,56px);font-family:'Plus Jakarta Sans','Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;border-radius:0;border:none;box-shadow:none}
.pwh-face{position:absolute;inset:0;overflow:hidden}
.pwh-wash{position:absolute;inset:0;pointer-events:none}
.pwh-wash-dark{background:radial-gradient(90% 70% at 50% -10%,rgba(139,49,245,0.26),transparent 62%),radial-gradient(70% 55% at 50% 110%,rgba(81,0,181,0.34),transparent 70%)}
.pwh-wash-light{background:radial-gradient(90% 70% at 50% -10%,rgba(255,255,255,0.72),transparent 60%),radial-gradient(70% 55% at 50% 115%,rgba(139,49,245,0.16),transparent 70%)}
.pwh-bar{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:calc(var(--pwh-g) * 0.72);display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}
.pwh-pill{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase}
.pwh-hint{font-size:13px;font-weight:600;opacity:0.78;letter-spacing:0.01em}
.pwh-head{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:40%;transform:translateY(-50%);margin:0;text-align:center;white-space:pre-line;font-family:'Plus Jakarta Sans','Inter',sans-serif;font-weight:800;line-height:0.92;letter-spacing:-0.04em;pointer-events:none;user-select:none;-webkit-user-select:none}
.pwh-line{display:block}
.pwh-foot{position:absolute;left:var(--pwh-g);right:var(--pwh-g);bottom:clamp(28px,5.2vh,58px);display:flex;flex-direction:column;align-items:center;gap:16px}
.pwh-tagline{margin:0;font-size:clamp(14px,1.25vw,16.5px);line-height:1.45;text-align:center;opacity:0.84;max-width:34em;font-weight:500}
.pwh-cta{display:inline-flex;align-items:center;gap:9px;height:48px;padding:0 26px;border-radius:999px;font-size:15px;font-weight:700;line-height:1;text-decoration:none;white-space:nowrap;transition:transform .22s ease,box-shadow .22s ease}
.pwh-cta:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(118,25,220,0.3)}
.pwh-shade{position:absolute;left:0;top:0;width:82px;transform-origin:0 0;pointer-events:none;background:linear-gradient(to left,rgba(13,8,28,0.28),rgba(13,8,28,0.08) 40%,transparent)}
.pwh-rope{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}
.pwh-charmbox{position:absolute;left:0;top:0;z-index:5;filter:drop-shadow(0 12px 22px rgba(118,25,220,0.45))}
.pwh-charm{position:relative;display:flex;align-items:center;justify-content:center;padding:0;margin:0;border:1.5px solid rgba(201,167,255,0.65);border-radius:26px;background:radial-gradient(circle at 35% 30%,#ffffff 0%,#f0e7ff 55%,#c9a7ff 100%);cursor:grab;touch-action:none;transform-origin:50% 4%;-webkit-tap-highlight-color:transparent;box-shadow:inset 0 2px 4px rgba(255,255,255,0.9),0 8px 20px rgba(81,0,181,0.3)}
.pwh-charm:active{cursor:grabbing}
.pwh-charm::before{content:'';position:absolute;top:-7px;left:50%;transform:translateX(-50%);width:14px;height:14px;border-radius:50%;border:2.5px solid #c9a7ff;background:#0e091e;box-shadow:0 0 8px rgba(162,103,255,0.7)}
.pwh-charm img{width:62%;height:62%;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.pwh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);margin:0}
@container (max-width:640px){.pwh-hint{display:none}.pwh-tagline{font-size:13.5px}}
`;

export function PendulumWipeHero({
  height = '100svh',
  questions = DEFAULT_QUESTIONS,
  answers = DEFAULT_ANSWERS,
  tagline = 'You Focus on What Matters. BEUNOW Takes Care of the Work.',
  ctaLabel = 'Build Your AI Workforce',
  ctaTo = '/contact',
  autoplay = true,
  className = '',
}) {
  const rootRef = useRef(null);
  const faceRRef = useRef(null);
  const shadeRef = useRef(null);
  const ropeRef = useRef(null);
  const ropeShRef = useRef(null);
  const ropeHiRef = useRef(null);
  const boxRef = useRef(null);
  const charmRef = useRef(null);

  const [faces, setFaces] = useState({ L: 0, R: 0 });
  const [fit, setFit] = useState(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const live = useRef({
    s: { a1: -0.52, w1: 0, a2: -0.52, w2: 0 },
    faces: { L: 0, R: 0 },
    armed: { L: false, R: false },
    w: 0,
    h: 0,
    fit: null,
    drag: null,
    lastUser: -1e9,
    t0: 0,
    reduced: false,
    autoplay,
    nq: questions.length,
    na: answers.length,
    hover: null,
  });

  useEffect(() => {
    live.current.autoplay = autoplay;
    live.current.nq = questions.length;
    live.current.na = answers.length;
  }, [autoplay, questions.length, answers.length]);

  const geo = useCallback((w, h, reduced) => {
    const base = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w));
    const g = Math.max(16, Math.min(48, w * 0.034));
    const px = reduced ? g * 0.6 : w / 2;
    const py = Math.min(0.62 * h - base, -(w / 2) / Math.tan(0.72));
    const L = 0.62 * h - py;
    const charmSize = Math.max(62, Math.min(92, h * 0.13, w * 0.15));
    return { L, p: [px, py], charm: charmSize };
  }, []);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let alive = true;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const w = r.width;
      const h = r.height;
      if (!w || !h) return;
      const g = Math.max(20, Math.min(48, w * 0.036));
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return;
      ctx.font = "800 100px 'Plus Jakarta Sans', 'Arial Black', sans-serif";
      const avail = w - 2 * g - 16;
      const sizeOf = (t) => {
        const ls = splitLines(t);
        let widest = 1;
        for (const l of ls) widest = Math.max(widest, ctx.measureText(l).width);
        const s = Math.max(
          30,
          Math.min((avail / widest) * 100, w * 0.115, (h * 0.34) / (ls.length * 0.92))
        );
        return { s, w: (widest * s) / 100, h: ls.length * 0.94 * s };
      };
      const q = questions.map(sizeOf);
      const a = answers.map(sizeOf);
      const all = q.concat(a);
      const out = {
        q: q.map((x) => x.s),
        a: a.map((x) => x.s),
        w: Math.max(...all.map((x) => x.w)),
        h: Math.max(...all.map((x) => x.h)),
      };
      if (!alive) return;
      live.current.fit = out;
      live.current.w = w;
      live.current.h = h;
      setFit(out);
      setSize({ w, h });
    };
    measure();
    if (document.fonts) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [questions, answers]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const st = live.current;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    st.reduced = mq.matches;
    const onMq = () => {
      st.reduced = mq.matches;
    };
    mq.addEventListener('change', onMq);

    let raf = 0;
    let last = performance.now();
    st.t0 = last;
    let acc = 0;
    let visible = true;
    const io = new IntersectionObserver((es) => {
      visible = es[0] ? es[0].isIntersecting : true;
    });
    io.observe(el);

    if (st.reduced) {
      st.s.a1 = 0;
      st.s.a2 = 0;
    }

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dtw = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = st.w;
      const h = st.h;
      const f = st.fit;
      if (!w || !h || !f || !visible) return;
      const { L, p, charm: cs } = geo(w, h, st.reduced);
      const s = st.s;
      const t = (now - st.t0) / 1000;

      const cx = w / 2;
      const cy = h * 0.4;
      const zone = spanOf(p, cx - f.w / 2, cy - f.h / 2, cx + f.w / 2, cy + f.h / 2);
      const copyAmp = Math.max(-zone[0], zone[1]) + 0.06;
      const idle = now - st.lastUser > 2800 && !st.drag;
      let torque = 0;
      if (!st.reduced && !st.drag && st.autoplay && idle && t > 1.4) {
        torque = pumpTorque(s, Math.min(1.05, copyAmp + 0.03));
      }

      acc += dtw;
      let steps = 0;
      while (acc >= SWING.dt && steps < 40) {
        stepSwing(s, torque, st.drag ? st.drag.to : null);
        acc -= SWING.dt;
        steps++;
      }
      if (steps >= 40) acc = 0;

      const a = s.a1;
      const hid = hiddenSide(a, zone);
      let changed = false;
      if (hid === 'L') {
        if (st.armed.L) {
          st.faces = { L: (st.faces.L + 1) % st.na, R: st.faces.R };
          st.armed.L = false;
          changed = true;
        }
      } else {
        st.armed.L = true;
      }
      if (hid === 'R') {
        if (st.armed.R) {
          st.faces = { L: st.faces.L, R: (st.faces.R + 1) % st.nq };
          st.armed.R = false;
          changed = true;
        }
      } else {
        st.armed.R = true;
      }
      if (changed) setFaces({ ...st.faces });

      const drop = st.reduced ? 1 : dropIn(t);
      const rl = L * drop;
      const rx = p[0] + rl * Math.sin(a);
      const ry = p[1] + rl * Math.cos(a);
      const poly = rightOfLine(p, a, w, h);
      const fr = faceRRef.current;
      if (fr) {
        fr.style.clipPath = poly.length
          ? 'polygon(' + poly.map((q) => `${q[0].toFixed(2)}px ${q[1].toFixed(2)}px`).join(',') + ')'
          : 'polygon(0 0,0 0,0 0)';
      }
      const sh = shadeRef.current;
      if (sh) {
        sh.style.height = (L + h * 2).toFixed(0) + 'px';
        sh.style.transform = `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px) rotate(${(-a).toFixed(5)}rad) translateX(-100%)`;
      }
      const rope = ropeRef.current;
      const ropeSh = ropeShRef.current;
      const ropeHi = ropeHiRef.current;
      if (rope && ropeSh && ropeHi) {
        const hx = -0.8 * Math.cos(a);
        const hy = 0.8 * Math.sin(a);
        for (const [ln, dx, dy] of [
          [rope, 0, 0],
          [ropeSh, 6, 10],
          [ropeHi, hx, hy],
        ]) {
          ln.setAttribute('x1', (p[0] + dx).toFixed(2));
          ln.setAttribute('y1', (p[1] + dy).toFixed(2));
          ln.setAttribute('x2', (rx + dx).toFixed(2));
          ln.setAttribute('y2', (ry + dy).toFixed(2));
        }
      }
      const box = boxRef.current;
      const ch = charmRef.current;
      if (box && ch) {
        box.style.transform = `translate(${(rx - cs / 2).toFixed(2)}px,${(ry - 4).toFixed(2)}px)`;
        ch.style.transform = `rotate(${(-s.a2).toFixed(5)}rad)`;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener('change', onMq);
    };
  }, [geo]);

  const local = (e) => {
    const r = rootRef.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const kick = (dir, amount) => {
    const st = live.current;
    st.s.w1 += dir * amount;
    st.lastUser = performance.now();
  };

  const tugDir = () => {
    const s = live.current.s;
    return s.w1 !== 0 ? Math.sign(s.w1) : -Math.sign(s.a1 || 1);
  };

  const onCharmDown = (e) => {
    const st = live.current;
    if (!st.w) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const a = angleFrom(p, q);
    st.drag = {
      id: e.pointerId,
      to: a,
      hist: [[performance.now(), a]],
      moved: 0,
      x0: q[0],
      y0: q[1],
    };
    st.lastUser = performance.now();
  };

  const onCharmMove = (e) => {
    const st = live.current;
    const d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    const { p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const a = Math.max(-1.2, Math.min(1.2, angleFrom(p, q)));
    d.to = a;
    d.moved = Math.max(d.moved, Math.hypot(q[0] - d.x0, q[1] - d.y0));
    const now = performance.now();
    d.hist.push([now, a]);
    while (d.hist.length > 2 && now - d.hist[0][0] > 90) d.hist.shift();
    st.lastUser = now;
  };

  const onCharmUp = (e) => {
    const st = live.current;
    const d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    st.drag = null;
    st.lastUser = performance.now();
    if (d.moved < 6) {
      kick(tugDir(), 0.78);
      return;
    }
    const h0 = d.hist[0];
    const h1 = d.hist[d.hist.length - 1];
    const dt = (h1[0] - h0[0]) / 1000;
    if (dt > 0.008) st.s.w1 = Math.max(-3.2, Math.min(3.2, (h1[1] - h0[1]) / dt));
  };

  const onRootMove = (e) => {
    const st = live.current;
    if (st.drag || e.pointerType !== 'mouse' || !st.w) return;
    const { L, p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const prev = st.hover;
    const now = performance.now();
    st.hover = [q[0], q[1], now];
    if (!prev || now - prev[2] > 80) return;
    const a = st.s.a1;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const along = (q[0] - p[0]) * s + (q[1] - p[1]) * c;
    const across = (q[0] - p[0]) * c - (q[1] - p[1]) * s;
    if (along < 0 || along > L * 1.08 || Math.abs(across) > 28) return;
    const mv = (q[0] - prev[0]) * c - (q[1] - prev[1]) * s;
    st.s.w1 += Math.max(-0.12, Math.min(0.12, (mv / L) * 1.6));
    st.lastUser = now;
  };

  const onCharmKey = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      kick(e.key === 'ArrowLeft' ? -1 : 1, 0.65);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      kick(tugDir(), 0.78);
    }
  };

  const { charm: charmSize } = geo(size.w || 1200, size.h || 560, false);

  const renderFace = (side) => {
    const light = side === 'L';
    const bg = light ? LIGHT_FACE : DARK_FACE;
    const fg = light ? DARK_INK : LIGHT_INK;
    const list = light ? answers : questions;
    const idx = faces[side] % list.length;
    const fs = fit ? (light ? fit.a : fit.q)[idx] : 0;
    const tab = light ? -1 : undefined;

    return (
      <div
        ref={light ? undefined : faceRRef}
        className="pwh-face"
        aria-hidden={light ? true : undefined}
        style={{ background: bg, color: fg, zIndex: light ? 0 : 2 }}
      >
        <div className={`pwh-wash ${light ? 'pwh-wash-light' : 'pwh-wash-dark'}`} />

        <div className="pwh-bar">
          <span
            className="pwh-pill"
            style={{
              background: light ? 'rgba(118,25,220,0.12)' : 'rgba(162,103,255,0.2)',
              color: light ? '#6010c4' : '#e5d4ff',
              border: light
                ? '1px solid rgba(118,25,220,0.22)'
                : '1px solid rgba(201,167,255,0.3)',
            }}
          >
            {light ? 'With BEUNOW AI' : 'Without Automation'}
          </span>
          <span className="pwh-hint">Drag or brush the charm to swing</span>
        </div>

        <h2
          className="pwh-head"
          style={{
            fontSize: fs ? `${fs.toFixed(2)}px` : '10cqw',
            visibility: fit ? 'visible' : 'hidden',
            color: fg,
          }}
        >
          {splitLines(list[idx]).map((l, i) => (
            <span key={i} className="pwh-line">
              {l}
            </span>
          ))}
        </h2>

        <div className="pwh-foot">
          <p className="pwh-tagline">{tagline}</p>
          <Link
            className="pwh-cta"
            to={ctaTo}
            tabIndex={tab}
            style={{
              background: light
                ? 'linear-gradient(135deg,#7619dc 0%,#5100b5 100%)'
                : '#f4eeff',
              color: light ? '#ffffff' : '#17132b',
            }}
          >
            {ctaLabel}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      className={`pwh-root ${className}`.trim()}
      onPointerMove={onRootMove}
      style={{ height, width: '100%', background: DARK_FACE, color: LIGHT_INK }}
    >
      <style>{PENDULUM_CSS}</style>
      {renderFace('L')}
      <div ref={shadeRef} className="pwh-shade" style={{ zIndex: 1 }} />
      {renderFace('R')}

      <svg className="pwh-rope" aria-hidden="true">
        <line ref={ropeShRef} stroke="rgba(13,8,28,0.22)" strokeWidth={3.5} strokeLinecap="round" />
        <line ref={ropeRef} stroke="#a267ff" strokeWidth={2.2} strokeLinecap="round" />
        <line ref={ropeHiRef} stroke="rgba(255,255,255,0.65)" strokeWidth={0.9} strokeLinecap="round" />
      </svg>

      <div
        ref={boxRef}
        className="pwh-charmbox"
        style={{ width: charmSize, height: charmSize }}
      >
        <button
          ref={charmRef}
          type="button"
          className="pwh-charm"
          aria-label="Swing the BEUNOW charm to flip between problem and solution"
          onPointerDown={onCharmDown}
          onPointerMove={onCharmMove}
          onPointerUp={onCharmUp}
          onPointerCancel={onCharmUp}
          onKeyDown={onCharmKey}
          style={{ width: charmSize, height: charmSize }}
        >
          <img src={BRAND.mark} alt="" draggable={false} />
        </button>
      </div>

      <p className="pwh-sr" aria-live="polite">
        {splitLines(questions[faces.R % questions.length]).join(' ')}{' '}
        {splitLines(answers[faces.L % answers.length]).join(' ')}
      </p>
    </div>
  );
}

export default PendulumWipeHero;
