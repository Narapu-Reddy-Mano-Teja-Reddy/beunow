import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../../data/siteData';

// #region smoke
const WORD = 'BEUNOW';

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

// Time based exponential damping: the same feel at 30 and 144 fps.
function damp(cur, target, dt, tau) {
  const d = Math.min(dt, 0.1);
  return target + (cur - target) * Math.exp(-d / tau);
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

// Stage height for a given width: roomy on desktop, never shorter than 220px.
function stageHeight(w) {
  return Math.round(Math.max(220, w * 0.25));
}

// Wordmark fit: width of the word is 84% of the stage, baseline sits 3.2% of
// the width above the bottom edge, leaving the rest as head room for smoke.
function wordLayout(w, h, measured100) {
  const fs = (w * 0.84 * 100) / Math.max(1, measured100);
  return { fs, x: w / 2, base: h - w * 0.032 };
}

// Pointer wind is capped at this many stage heights per second.
const WIND_CAP = 4;

// Simulation grids: velocity 128 cells tall, smoke up to 420 pixels tall,
// both with the stage's aspect.
function grids(w, h) {
  const asp = w / Math.max(1, h);
  const vh = 128;
  const dh = Math.min(420, Math.max(160, Math.round(h)));
  return {
    vw: Math.max(8, Math.round(vh * asp)),
    vh,
    dw: Math.max(8, Math.round(dh * asp)),
    dh,
  };
}
// #endregion

const VERT =
  'precision highp float;attribute vec2 p;uniform vec2 px;varying vec2 v,vL,vR,vT,vB;' +
  'void main(){v=p*.5+.5;vL=v-vec2(px.x,0.);vR=v+vec2(px.x,0.);vT=v+vec2(0.,px.y);vB=v-vec2(0.,px.y);gl_Position=vec4(p,0.,1.);}';
const HEAD = 'precision highp float;precision highp sampler2D;varying vec2 v,vL,vR,vT,vB;\n';
const NOISE =
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}\n' +
  'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}\n';

// Stable-fluids WebGL solver (velocity in grid cells per second)
const SH = {
  curl:
    HEAD +
    'uniform sampler2D u;void main(){float L=texture2D(u,vL).y,R=texture2D(u,vR).y,T=texture2D(u,vT).x,B=texture2D(u,vB).x;' +
    'gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}',
  vort:
    HEAD +
    'uniform sampler2D u,c;uniform float k,dt;void main(){' +
    'float L=texture2D(c,vL).x,R=texture2D(c,vR).x,T=texture2D(c,vT).x,B=texture2D(c,vB).x,C=texture2D(c,v).x;' +
    'vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=k*C;f.y*=-1.;' +
    'vec2 w=texture2D(u,v).xy+f*dt;gl_FragColor=vec4(clamp(w,-1000.,1000.),0.,1.);}',
  force:
    HEAD +
    NOISE +
    'uniform sampler2D u,d,m;uniform float dt,t,asp,buoy,rad;uniform vec2 a,b,force;void main(){' +
    'vec2 w=texture2D(u,v).xy;float den=texture2D(d,v).r;float mk=texture2D(m,v).r;vec2 q=vec2(v.x*asp,v.y);' +
    'w.y+=den*(1.-mk)*buoy*dt;' +
    'vec2 nz=vec2(fbm(q*5.+vec2(t*.4,0.))-.5,fbm(q*5.+vec2(5.,t*.4))-.5);' +
    'w+=nz*mk*(1.-mk)*4.*380.*dt+vec2(0.,mk*(1.-mk)*4.*260.*dt);' +
    'w*=exp(-dt*2.5*smoothstep(.5,1.,mk));' +
    'vec2 pa=(v-a)*vec2(asp,1.),ba=(b-a)*vec2(asp,1.);' +
    'float s=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float e=length(pa-ba*s);' +
    'w+=force*exp(-e*e/(rad*rad));' +
    'gl_FragColor=vec4(w,0.,1.);}',
  div:
    HEAD +
    'uniform sampler2D u;void main(){float L=texture2D(u,vL).x,R=texture2D(u,vR).x,T=texture2D(u,vT).y,B=texture2D(u,vB).y;' +
    'vec2 C=texture2D(u,v).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;' +
    'gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}',
  clr: HEAD + 'uniform sampler2D p;uniform float k;void main(){gl_FragColor=k*texture2D(p,v);}',
  pres:
    HEAD +
    'uniform sampler2D p,dv;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;' +
    'gl_FragColor=vec4((L+R+B+T-texture2D(dv,v).x)*.25,0.,0.,1.);}',
  grad:
    HEAD +
    'uniform sampler2D p,u;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;' +
    'gl_FragColor=vec4(texture2D(u,v).xy-vec2(R-L,T-B),0.,1.);}',
  adv:
    HEAD +
    'uniform sampler2D u,s;uniform vec2 vpx;uniform float dt,diss;void main(){' +
    'vec2 c=v-dt*texture2D(u,v).xy*vpx;gl_FragColor=texture2D(s,c)/(1.+diss*dt);}',
  src:
    HEAD +
    NOISE +
    'uniform sampler2D d,m;uniform float t,asp,feed,inn;void main(){' +
    'vec2 q=vec2(v.x*asp,v.y);float den=texture2D(d,v).r;float mk=texture2D(m,v).r;' +
    'float b0=fbm(q*5.+vec2(t*.05,-t*.2));float target=mk*(.35+.9*b0*b0)*inn;' +
    'gl_FragColor=vec4(mix(den,max(den,target),feed),0.,0.,1.);}',
  // Density shaded with subtle BEUNOW violet-silver lighting for volumetric smoke
  show:
    HEAD +
    'uniform sampler2D d;uniform vec2 dpx;uniform vec3 bg;void main(){' +
    'float D=texture2D(d,v).r;' +
    'float dx=texture2D(d,v+vec2(dpx.x,0.)).r-texture2D(d,v-vec2(dpx.x,0.)).r;' +
    'float dy=texture2D(d,v+vec2(0.,dpx.y)).r-texture2D(d,v-vec2(0.,dpx.y)).r;' +
    'vec3 nrm=normalize(vec3(-dx,-dy,.12));float lit=clamp(dot(nrm,normalize(vec3(-.3,.6,.75)))*.25+.8,.62,1.08);' +
    'float a=1.-exp(-D*2.6);gl_FragColor=vec4(bg+vec3(.86,.74,1.0)*a*lit,1.);}',
};

const DEFAULT_COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'AI Chatbots', to: '/products/ai-website-chatbots' },
      { label: 'WhatsApp Automation', to: '/products/whatsapp-business-automation' },
      { label: 'AI Voice Agents', to: '/products/ai-voice-agents' },
      { label: 'Sales Automation', to: '/products/sales-automation' },
      { label: 'Workflow Automation', to: '/products/workflow-automation' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Customer Support', to: '/solutions#customer-support-teams' },
      { label: 'Lead Generation', to: '/solutions#sales-teams' },
      { label: 'Marketing', to: '/solutions#marketing-agencies' },
      { label: 'Business Operations', to: '/solutions#enterprise' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

const SMOKE_CSS =
  '.sm-root{box-sizing:border-box;position:relative;width:100%;display:flex;flex-direction:column;padding:clamp(40px,4.8vw,68px) clamp(20px,4.5vw,64px) 0;background:var(--sm-bg);color:var(--sm-ink);font-family:Inter,"Plus Jakarta Sans",sans-serif;overflow:hidden;container-type:inline-size;border-top:1px solid rgba(162,103,255,0.18)}' +
  '.sm-root *,.sm-root *::before,.sm-root *::after{box-sizing:border-box}' +
  '.sm-band{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1.15fr);gap:40px clamp(32px,5cqw,80px);align-items:start}' +
  '.sm-lead{display:flex;flex-direction:column;gap:clamp(22px,2.4cqw,32px);min-width:0}' +
  '.sm-brand{display:inline-flex;align-items:center;gap:12px;width:fit-content}' +
  '.sm-logo{height:50px;width:auto;object-fit:contain;filter:brightness(1.18) drop-shadow(0 0 18px rgba(139,49,245,0.35))}' +
  '.sm-parent{display:inline-flex;align-items:center;padding:4px 12px;border-radius:999px;background:rgba(139,49,245,0.16);border:1px solid rgba(162,103,255,0.28);color:#d7bdff;font-size:12px;font-weight:600;text-decoration:none;transition:background .25s ease,color .25s ease}' +
  '.sm-parent:hover{background:rgba(139,49,245,0.32);color:#fff}' +
  '.sm-h{margin:0;display:flex;flex-direction:column;font-family:"Plus Jakarta Sans",Inter,sans-serif;font-size:clamp(28px,3.6vw,50px);line-height:1.1;font-weight:700;letter-spacing:-.03em}' +
  '.sm-h1{color:var(--sm-ink)}' +
  '.sm-h2{align-self:flex-start;color:var(--sm-mute);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.16em;text-decoration-color:rgba(162,103,255,0.45);transition:color .35s ease,text-decoration-color .35s ease}' +
  '.sm-h2:hover{color:#c9a7ff;text-decoration-color:#c9a7ff}' +
  '.sm-h2:focus-visible,.sm-in:focus-visible,.sm-go:focus-visible,.sm-a:focus-visible{outline:2px solid #a267ff;outline-offset:3px;border-radius:4px}' +
  '.sm-sub{display:flex;flex-direction:column;gap:10px;width:min(440px,100%)}' +
  '.sm-lab{font-size:14.5px;line-height:20px;color:var(--sm-mute)}' +
  '.sm-pill{display:flex;align-items:center;gap:8px;height:52px;padding:0 5px 0 20px;border:1px solid var(--sm-line);border-radius:999px;background:rgba(255,255,255,0.03);transition:border-color .3s ease}' +
  '.sm-pill:focus-within{border-color:#a267ff}' +
  '.sm-pill.is-err{border-color:var(--sm-err)}' +
  '.sm-in{flex:1;min-width:0;height:44px;border:0;background:transparent;color:var(--sm-ink);font:inherit;font-size:15px;outline:none}' +
  '.sm-in::placeholder{color:#7a748e}' +
  '.sm-go{flex:none;height:40px;padding:0 20px;border:0;border-radius:999px;background:linear-gradient(135deg,#8b31f5,#5100b5);color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:filter .25s ease,transform .2s ease}' +
  '.sm-go:hover{filter:brightness(1.12);transform:translateY(-1px)}' +
  '.sm-msg{margin:0;min-height:18px;padding-left:20px;font-size:13px;line-height:18px;color:#b4a9c9}' +
  '.sm-msg.is-err{color:var(--sm-err)}' +
  '.sm-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px clamp(16px,3cqw,40px);padding-top:8px}' +
  '.sm-ct{margin:0 0 14px;font-family:"Plus Jakarta Sans",Inter,sans-serif;font-size:13px;line-height:20px;font-weight:700;color:#b4a7d1;text-transform:uppercase;letter-spacing:.06em}' +
  '.sm-ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}' +
  '.sm-a{color:var(--sm-ink);text-decoration:none;font-size:14.5px;line-height:20px;transition:color .25s ease,opacity .25s ease}' +
  '.sm-a:hover{color:#c9a7ff}' +
  '.sm-contact-strip{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin-top:4px;font-size:14px}' +
  '.sm-contact-link{color:#d7bdff;text-decoration:none;font-weight:600;transition:color .2s ease}' +
  '.sm-contact-link:hover{color:#fff}' +
  '.sm-legal{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px 24px;margin-top:clamp(28px,3.4cqw,48px);padding:18px 0;border-top:1px solid var(--sm-line);font-size:13px;line-height:20px;color:var(--sm-mute)}' +
  '.sm-legal-links{display:flex;flex-wrap:wrap;align-items:center;gap:18px}' +
  '.sm-legal .sm-a{font-size:13px;color:var(--sm-mute)}' +
  '.sm-legal .sm-a:hover{color:#fff}' +
  '.sm-stage{position:relative;flex:1 0 auto;margin:0 calc(-1 * clamp(20px,4.5vw,64px));min-height:220px}' +
  '.sm-cv{position:absolute;left:0;bottom:0;display:block;max-width:none;cursor:crosshair}' +
  '@container (max-width:860px){.sm-band{grid-template-columns:minmax(0,1fr);row-gap:28px}.sm-cols{padding-top:0}}' +
  '@container (max-width:540px){.sm-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
  '@media (prefers-reduced-motion:reduce){.sm-h2,.sm-pill,.sm-a,.sm-go{transition:none}}';

export default function SmokeWindFooter({
  height = 680,
  heading = 'Ready to build your AI workforce?',
  cta = 'Talk to our team.',
  email = BRAND.email,
  word = WORD,
  columns = DEFAULT_COLUMNS,
  onSubscribe,
  className = '',
}) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mask2d = document.createElement('canvas');
    const mctx = mask2d.getContext('2d');
    if (!mctx) return;

    const opts = { antialias: false, alpha: false, depth: false, stencil: false };
    let gl = canvas.getContext('webgl2', opts);
    let internal = 0;
    let ftype = 0;
    let filter = 0;
    if (gl) {
      if (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')) {
        internal = gl.RGBA16F;
        ftype = gl.HALF_FLOAT;
        filter = gl.LINEAR;
      } else {
        gl = null;
      }
    }
    if (!gl) {
      const g1 = canvas.getContext('webgl', opts);
      const hf = g1 && g1.getExtension('OES_texture_half_float');
      if (g1 && hf) {
        gl = g1;
        internal = g1.RGBA;
        ftype = hf.HALF_FLOAT_OES;
        filter = g1.getExtension('OES_texture_half_float_linear') ? g1.LINEAR : g1.NEAREST;
      }
    }

    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = false;
    let last = 0;
    let time = 0;
    let inn = 0;
    let seen = false;
    let hasPrev = false;
    let prevX = 0;
    let prevY = 0;
    let prevT = 0;
    let pending = false;
    let sa = [0, 0];
    let sb = [0, 0];
    let sf = [0, 0];

    const FONT = '900 100px "Plus Jakarta Sans", "Arial Black", "Helvetica Neue", Arial, sans-serif';
    function bake(tw, th) {
      mask2d.width = tw;
      mask2d.height = th;
      const s = tw / Math.max(1, W);
      mctx.setTransform(s, 0, 0, s, 0, 0);
      mctx.fillStyle = '#000';
      mctx.fillRect(0, 0, W, H);
      mctx.font = FONT;
      const L = wordLayout(W, H, mctx.measureText(word).width);
      mctx.font = FONT.replace('100px', L.fs.toFixed(1) + 'px');
      mctx.textAlign = 'center';
      mctx.textBaseline = 'alphabetic';
      mctx.fillStyle = '#fff';
      mctx.shadowColor = '#fff';
      mctx.shadowBlur = L.fs * 0.05 * s;
      mctx.fillText(word, L.x, L.base);
    }

    const progs = {};
    let ok = false;
    let maskTex = null;
    let vel = null;
    let dye = null;
    let prs = null;
    let curlF = null;
    let divF = null;
    const made = [];

    if (gl) {
      const g = gl;
      const mk = (type, src) => {
        const s = g.createShader(type);
        g.shaderSource(s, src);
        g.compileShader(s);
        return s;
      };
      ok = true;
      for (const k of Object.keys(SH)) {
        const p = g.createProgram();
        g.attachShader(p, mk(g.VERTEX_SHADER, VERT));
        g.attachShader(p, mk(g.FRAGMENT_SHADER, SH[k]));
        g.linkProgram(p);
        if (!g.getProgramParameter(p, g.LINK_STATUS)) {
          ok = false;
          break;
        }
        const cache = {};
        progs[k] = {
          p,
          a: g.getAttribLocation(p, 'p'),
          u: (n) => (n in cache ? cache[n] : (cache[n] = g.getUniformLocation(p, n))),
        };
      }
      if (ok) {
        g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
        g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
        maskTex = g.createTexture();
      }
    }

    function fbo(w, h) {
      const g = gl;
      const t = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, t);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, filter);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, filter);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.texImage2D(g.TEXTURE_2D, 0, internal, w, h, 0, g.RGBA, ftype, null);
      const f = g.createFramebuffer();
      g.bindFramebuffer(g.FRAMEBUFFER, f);
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0);
      if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) ok = false;
      g.viewport(0, 0, w, h);
      g.clearColor(0, 0, 0, 1);
      g.clear(g.COLOR_BUFFER_BIT);
      const o = { t, f, w, h };
      made.push(o);
      return o;
    }

    function pair(w, h) {
      const o = {
        r: fbo(w, h),
        w: fbo(w, h),
        swap: () => {
          const tmp = o.r;
          o.r = o.w;
          o.w = tmp;
        },
      };
      return o;
    }

    function drop() {
      const g = gl;
      if (!g) return;
      for (const o of made.splice(0)) {
        g.deleteTexture(o.t);
        g.deleteFramebuffer(o.f);
      }
    }

    function run(name, out, w, h, tex, num) {
      const g = gl;
      const pr = progs[name];
      g.bindFramebuffer(g.FRAMEBUFFER, out ? out.f : null);
      g.viewport(0, 0, w, h);
      g.useProgram(pr.p);
      g.enableVertexAttribArray(pr.a);
      g.vertexAttribPointer(pr.a, 2, g.FLOAT, false, 0, 0);
      g.uniform2f(pr.u('px'), 1 / w, 1 / h);
      let i = 0;
      for (const k in tex) {
        g.activeTexture(g.TEXTURE0 + i);
        g.bindTexture(g.TEXTURE_2D, tex[k]);
        g.uniform1i(pr.u(k), i++);
      }
      for (const k in num) {
        const x = num[k];
        if (typeof x === 'number') g.uniform1f(pr.u(k), x);
        else if (x.length === 2) g.uniform2f(pr.u(k), x[0], x[1]);
        else g.uniform3f(pr.u(k), x[0], x[1], x[2]);
      }
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }

    function step(dt) {
      if (!gl || !ok || !vel || !dye || !prs || !curlF || !divF || !maskTex) return;
      const vw = vel.r.w;
      const vh = vel.r.h;
      const asp = vw / vh;
      const f = pending ? sf : [0, 0];
      pending = false;
      run('curl', curlF, vw, vh, { u: vel.r.t }, {});
      run('vort', vel.w, vw, vh, { u: vel.r.t, c: curlF.t }, { k: 9, dt });
      vel.swap();
      run(
        'force',
        vel.w,
        vw,
        vh,
        { u: vel.r.t, d: dye.r.t, m: maskTex },
        { dt, t: time, asp, buoy: 110, rad: 0.09, a: sa, b: sb, force: [f[0] * vw * 1.6, f[1] * vh * 1.6] }
      );
      vel.swap();
      run('div', divF, vw, vh, { u: vel.r.t }, {});
      run('clr', prs.w, vw, vh, { p: prs.r.t }, { k: 0.8 });
      prs.swap();
      for (let i = 0; i < 20; i++) {
        run('pres', prs.w, vw, vh, { p: prs.r.t, dv: divF.t }, {});
        prs.swap();
      }
      run('grad', vel.w, vw, vh, { p: prs.r.t, u: vel.r.t }, {});
      vel.swap();
      run('adv', vel.w, vw, vh, { u: vel.r.t, s: vel.r.t }, { vpx: [1 / vw, 1 / vh], dt, diss: 0.35 });
      vel.swap();
      run('adv', dye.w, dye.r.w, dye.r.h, { u: vel.r.t, s: dye.r.t }, { vpx: [1 / vw, 1 / vh], dt, diss: 1.3 });
      dye.swap();
      run('src', dye.w, dye.r.w, dye.r.h, { d: dye.r.t, m: maskTex }, { t: time, asp, feed: 1 - Math.exp(-dt / 0.45), inn });
      dye.swap();
    }

    function settle() {
      inn = 1;
      for (let i = 0; i < 180; i++) {
        time += 1 / 60;
        step(1 / 60);
      }
    }

    function draw() {
      if (gl && ok && dye) {
        // Deep BEUNOW obsidian-indigo background (#0d081c -> 13, 8, 28)
        run('show', null, canvas.width, canvas.height, { d: dye.r.t }, { dpx: [1 / dye.r.w, 1 / dye.r.h], bg: [13 / 255, 8 / 255, 28 / 255] });
        return;
      }
      const c = canvas.getContext('2d');
      if (c) {
        c.fillStyle = '#0d081c';
        c.fillRect(0, 0, canvas.width, canvas.height);
        c.filter = 'blur(' + Math.round(canvas.width / 300) + 'px)';
        c.globalAlpha = 0.85;
        c.drawImage(mask2d, 0, 0, canvas.width, canvas.height);
        c.globalAlpha = 1;
        c.filter = 'none';
      }
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      stage.style.minHeight = stageHeight(W) + 'px';
      H = Math.max(stageHeight(W), Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      const gs = grids(W, H);
      if (gl && ok && maskTex) {
        const g = gl;
        bake(gs.dw, gs.dh);
        g.bindTexture(g.TEXTURE_2D, maskTex);
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, mask2d);
        g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        drop();
        vel = pair(gs.vw, gs.vh);
        prs = pair(gs.vw, gs.vh);
        dye = pair(gs.dw, gs.dh);
        curlF = fbo(gs.vw, gs.vh);
        divF = fbo(gs.vw, gs.vh);
        if (still) settle();
      } else {
        bake(canvas.width, canvas.height);
      }
      draw();
    }

    function frame(now) {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min((now - last) / 1000, 1 / 40) : 1 / 60;
      last = now;
      time += dt;
      inn = damp(inn, seen ? 1 : 0, dt, 0.9);
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || still) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function move(e) {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      const now = performance.now();
      if (hasPrev) {
        const dtm = Math.max((now - prevT) / 1000, 1 / 120);
        let fx = (x - prevX) / dtm;
        let fy = (y - prevY) / dtm;
        const m = Math.hypot(fx * (r.width / r.height), fy);
        if (m > WIND_CAP) {
          fx = clamp(fx * (WIND_CAP / m), -WIND_CAP, WIND_CAP);
          fy = clamp(fy * (WIND_CAP / m), -WIND_CAP, WIND_CAP);
        }
        if (!pending) sa = [prevX, prevY];
        sb = [x, y];
        sf = [fx, fy];
        pending = true;
      }
      prevX = x;
      prevY = y;
      prevT = now;
      hasPrev = true;
    }

    function leave() {
      hasPrev = false;
    }

    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          visible = e.isIntersecting;
          if (visible) {
            seen = true;
            if (still) draw();
            else start();
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(stage);
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
      if (gl && ok) drop();
    };
  }, [word]);

  async function submit(e) {
    e.preventDefault();
    const cleaned = value.trim();
    if (!isEmail(cleaned)) {
      setError(cleaned ? "That doesn't look like an email address." : 'Enter your email address.');
      setDone(false);
      return;
    }
    setError('');
    setSending(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const customEndpoint = import.meta.env.VITE_ENQUIRY_API_URL;
      const endpoint = customEndpoint || BRAND.formEndpoint;
      const isAppsScript = Boolean(customEndpoint && customEndpoint.includes('script.google.com'));
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: isAppsScript
          ? { 'Content-Type': 'text/plain;charset=utf-8' }
          : {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
        body: JSON.stringify(
          customEndpoint
            ? {
                type: 'newsletter',
                email: cleaned,
                submittedAt: new Date().toISOString(),
              }
            : {
                _subject: `[BEUNOW Updates] New subscriber — ${cleaned}`,
                _template: 'table',
                _captcha: 'false',
                _replyto: cleaned,
                'Form Type': 'Footer Newsletter Subscription',
                Email: cleaned,
                'Submitted At': new Date().toISOString(),
              }
        ),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Could not subscribe right now.');
      }
      setDone(true);
      onSubscribe?.(cleaned);
      setValue('');
    } catch (err) {
      const timedOut = err && err.name === 'AbortError';
      setError(
        timedOut
          ? `Request timed out. Email ${BRAND.formRecipientEmail} directly.`
          : `Could not send automatically. Email ${BRAND.formRecipientEmail} directly.`
      );
      setDone(false);
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  const rootStyle = {
    minHeight: height,
    '--sm-bg': '#0d081c',
    '--sm-ink': '#f2edff',
    '--sm-mute': '#9f96b8',
    '--sm-line': 'rgba(162, 103, 255, 0.22)',
    '--sm-err': '#ff8f85',
  };

  return (
    <footer className={`sm-root ${className}`.trim()} style={rootStyle} aria-label="Site footer">
      <style>{SMOKE_CSS}</style>

      <div className="sm-band">
        <div className="sm-lead">
          <div className="sm-brand">
            <Link to="/" aria-label="BEUNOW Home">
              <img src={BRAND.logo} alt={BRAND.name} className="sm-logo" />
            </Link>
            <a
              href="https://www.tenspick.com"
              target="_blank"
              rel="noopener noreferrer"
              className="sm-parent"
            >
              Built by {BRAND.parentCompany}
            </a>
          </div>

          <h2 className="sm-h">
            <span className="sm-h1">{heading}</span>
            <Link className="sm-h2" to="/contact">
              {cta}
            </Link>
          </h2>

          <div className="sm-contact-strip">
            <a className="sm-contact-link" href={BRAND.phoneHref}>
              {BRAND.phoneDisplay}
            </a>
            <a className="sm-contact-link" href={`mailto:${email}`}>
              {email}
            </a>
          </div>

          <form className="sm-sub" onSubmit={submit} noValidate>
            <label htmlFor="sm-email" className="sm-lab">
              Get updates when new AI agents launch.
            </label>
            <div
              className={`sm-pill ${error ? 'is-err' : ''} ${done ? 'is-done' : ''}`}
              style={
                done
                  ? {
                      borderColor: '#22c55e',
                      background: 'rgba(34, 197, 94, 0.14)',
                      justifyContent: 'space-between',
                      paddingRight: 10,
                    }
                  : undefined
              }
            >
              {done ? (
                <>
                  <span
                    style={{
                      color: '#bbf7d0',
                      fontSize: 14,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Thank you! You&apos;re subscribed.
                  </span>
                  <button
                    type="button"
                    className="sm-go"
                    style={{ padding: '0 14px', height: 34, fontSize: 12.5 }}
                    onClick={() => setDone(false)}
                  >
                    Done
                  </button>
                </>
              ) : (
                <>
                  <input
                    id="sm-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (error) setError('');
                      if (done) setDone(false);
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby="sm-msg"
                    className="sm-in"
                  />
                  <button type="submit" className="sm-go" disabled={sending}>
                    {sending ? 'Sending...' : 'Subscribe'}
                  </button>
                </>
              )}
            </div>
            <p
              id="sm-msg"
              className={`sm-msg ${error ? 'is-err' : ''}`}
              role={error ? 'alert' : 'status'}
            >
              {error}
            </p>
          </form>
        </div>

        {columns.length > 0 && (
          <nav className="sm-cols" aria-label="Footer">
            {columns.map((c) => (
              <div key={c.title} className="sm-col">
                <h3 className="sm-ct">{c.title}</h3>
                <ul className="sm-ul">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link className="sm-a" to={l.to}>
                          {l.label}
                        </Link>
                      ) : (
                        <a className="sm-a" href={l.href || '#'}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </div>

      <div className="sm-legal">
        <span>
          &copy; {new Date().getFullYear()} {BRAND.name} &middot; Built by{' '}
          <a
            href="https://www.tenspick.com"
            target="_blank"
            rel="noopener noreferrer"
            className="sm-a"
          >
            {BRAND.parentCompany}
          </a>
          . All rights reserved.
        </span>

        <div className="sm-legal-links">
          <Link className="sm-a" to="/privacy-policy">
            Privacy Policy
          </Link>
          <Link className="sm-a" to="/terms-and-conditions">
            Terms &amp; Conditions
          </Link>
          <Link className="sm-a" to="/refund-policy">
            Refund Policy
          </Link>
          <a className="sm-a" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>

      <div
        className="sm-stage"
        ref={stageRef}
        role="img"
        aria-label={`${word}, written in interactive smoke`}
      >
        <canvas ref={canvasRef} className="sm-cv" style={{ maxWidth: 'none' }} />
      </div>
    </footer>
  );
}
