import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, MessageCircle, Zap, CalendarCheck } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import '../../styles/cinematic-hero.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const DH_WAVE_PATH =
  'M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z';
const DH_FOAM_PATH =
  'M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z';
const DH_SOLID_PATH =
  'M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z';

function PurpleDitherWave({ children }) {
  const uid = useId().replace(/:/g, '');
  const seaId = `chw-sea-${uid}`;
  const dotsId = `chw-dots-${uid}`;
  const ditherId = `chw-dither-${uid}`;
  const softId = `chw-soft-${uid}`;
  const gridId = `chw-grid-${uid}`;
  const seaMaskId = `chw-sea-mask-${uid}`;
  const foamMaskId = `chw-foam-mask-${uid}`;

  return (
    <div className="ch-wave">
      <div className="ch-wave-mobile-bg" aria-hidden="true" />
      <svg
        className="ch-wave-art"
        viewBox="0 0 1280 760"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={seaId} x1="0" y1="0" x2="0" y2="660" gradientUnits="userSpaceOnUse">
            <stop className="ch-wave-deep" offset="0" />
            <stop className="ch-wave-mid" offset=".55" />
            <stop className="ch-wave-pale" offset="1" />
          </linearGradient>
          <pattern id={dotsId} width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="3.6" height="3.6" fill="#fff" />
          </pattern>
          <filter id={ditherId} x="-10%" y="-20%" width="120%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35"
              result="grain"
            />
            <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
            <feComponentTransfer in="sum">
              <feFuncA type="linear" slope="60" intercept="0" />
            </feComponentTransfer>
          </filter>
          <filter id={softId} x="-10%" y="-20%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <mask id={gridId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660">
            <rect width="1280" height="660" fill={`url(#${dotsId})`} />
          </mask>
          <mask id={seaMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660" style={{ maskType: 'alpha' }}>
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_WAVE_PATH} />
            </g>
          </mask>
          <mask id={foamMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660" style={{ maskType: 'alpha' }}>
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_FOAM_PATH} />
            </g>
          </mask>
        </defs>
        <rect className="ch-wave-top" width="1280" height="200" />
        <g transform="translate(0 100)">
          <rect
            className="ch-wave-foam ch-wave-tide ch-wave-tide-slow"
            width="1280"
            height="660"
            mask={`url(#${foamMaskId})`}
          />
          <rect
            className="ch-wave-tide"
            width="1280"
            height="660"
            fill={`url(#${seaId})`}
            mask={`url(#${seaMaskId})`}
          />
          <path
            className="ch-wave-tide"
            filter={`url(#${softId})`}
            fill={`url(#${seaId})`}
            d={DH_SOLID_PATH}
          />
        </g>
      </svg>
      <div className="ch-wave-content">{children}</div>
    </div>
  );
}

function renderTaglineWithMoveGlow(text) {
  if (typeof text !== 'string' || !text.includes('Move')) return text;
  const parts = text.split(/(Move)/);
  return parts.map((part, i) =>
    part === 'Move' ? (
      <span key={i} className="ch-move-glow-wrap">
        <span className="ch-move-aura" aria-hidden="true" />
        <svg
          className="ch-move-ring-svg"
          viewBox="0 0 180 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <ellipse
            cx="90"
            cy="38"
            rx="82"
            ry="30"
            stroke="#a267ff"
            strokeOpacity="0.45"
            strokeWidth="2.8"
          />
          <ellipse
            cx="90"
            cy="38"
            rx="82"
            ry="30"
            stroke="url(#ch-move-beam)"
            strokeWidth="4.6"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="26 74"
            className="ch-move-beam"
          />
          <ellipse
            cx="90"
            cy="38"
            rx="82"
            ry="30"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="10 90"
            className="ch-move-beam-2"
          />
          <defs>
            <linearGradient id="ch-move-beam" x1="0" y1="0" x2="180" y2="76" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#c9a7ff" />
              <stop offset="0.7" stopColor="#8b31f5" />
              <stop offset="1" stopColor="#5100b5" />
            </linearGradient>
          </defs>
        </svg>
        <span className="ch-move-word">{part}</span>
      </span>
    ) : (
      part
    )
  );
}

/**
 * CinematicHero — GSAP ScrollTrigger 3D showcase customized for BEUNOW.
 */
export function CinematicHero({
  brandName = 'BEUNOW',
  tagline1 = 'Give Your Business the Freedom',
  tagline2 = 'to Move Beyond Everyday Work.',
  cardHeading = 'Your AI team, in one place.',
  metricValue = 14,
  metricLabel = 'AI Agent Roles',
  metricSublabel = 'Always connected · 24/7',
  ctaHeading = 'Put growth on autopilot.',
  ctaDescription = 'From WhatsApp leads to CRM updates, let BEUNOW handle the repetitive work while you focus on customers.',
  scrollDistancePx = 2800,
}) {
  const trackRef = useRef(null);
  const mainCardRef = useRef(null);
  const mockupRef = useRef(null);
  const rafRef = useRef(0);

  // Subtle mouse-tracking lighting + 3D tilt ONLY on fine-pointer desktops (zero touch overhead)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const handleMouseMove = (e) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          mainCardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
          mainCardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);

          if (mockupRef.current && rect.top < window.innerHeight && rect.bottom > 0) {
            const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
            const yVal = (e.clientY / window.innerHeight - 0.5) * 2;
            gsap.to(mockupRef.current, {
              rotationY: xVal * 10,
              rotationX: -yVal * 10,
              ease: 'power3.out',
              duration: 0.9,
            });
          }
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // GSAP ScrollTrigger Timeline (GPU transform/opacity only — zero blur/reflow lag!)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 769px)',
        isMobile: '(max-width: 768px)',
      },
      (context) => {
        const { isMobile } = context.conditions;
        const startScale = isMobile ? 0.9 : 0.84;
        const startRadius = isMobile ? '24px' : '38px';

        gsap.set('.ch-text-track', { autoAlpha: 0, y: 32, scale: 0.95 });
        gsap.set('.ch-text-days', { autoAlpha: 0, y: 24, scale: 0.96 });
        gsap.set('.ch-main-card', {
          y: window.innerHeight + 120,
          scale: startScale,
          borderRadius: startRadius,
          autoAlpha: 1,
          force3D: true,
        });
        gsap.set(
          ['.ch-card-left', '.ch-card-right', '.ch-mockup-wrap', '.ch-floating-badge', '.ch-phone-item'],
          { autoAlpha: 0, force3D: true }
        );
        gsap.set('.ch-cta-wrapper', { autoAlpha: 0, scale: 0.94, force3D: true });

        // Reveal opening tagline cleanly once scrolled into view
        gsap.to(['.ch-text-track', '.ch-text-days'], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: isMobile ? 0.65 : 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: track,
            start: 'top 78%',
            once: true,
          },
        });

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: isMobile ? 0.35 : 0.7,
            invalidateOnRefresh: true,
          },
        });

        scrollTl
          .to(
            ['.ch-hero-text-wrapper', '.ch-bg-grid'],
            {
              scale: 1.06,
              opacity: 0.14,
              ease: 'power2.inOut',
              duration: 1.4,
            },
            0
          )
          .to('.ch-main-card', { y: 0, ease: 'power3.inOut', duration: 1.5 }, 0)
          .to(
            '.ch-main-card',
            { scale: 1, borderRadius: '0px', ease: 'power2.inOut', duration: 1.1 },
            'expand'
          )
          .fromTo(
            '.ch-mockup-wrap',
            { y: isMobile ? 80 : 150, autoAlpha: 0, scale: isMobile ? 0.86 : 0.76 },
            { y: 0, autoAlpha: 1, scale: 1, ease: 'power3.out', duration: 1.4 },
            '-=0.55'
          )
          .fromTo(
            '.ch-phone-item',
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: isMobile ? 0.06 : 0.09, ease: 'power2.out', duration: 0.8 },
            '-=0.95'
          )
          .to('.ch-progress-ring', { strokeDashoffset: 18, duration: 1.1, ease: 'power2.inOut' }, '-=0.9')
          .to(
            '.ch-counter-val',
            { innerHTML: metricValue, snap: { innerHTML: 1 }, duration: 1.1, ease: 'power2.out' },
            '-=1.1'
          )
          .fromTo(
            '.ch-floating-badge',
            { y: 36, autoAlpha: 0, scale: 0.88 },
            { y: 0, autoAlpha: 1, scale: 1, ease: 'power3.out', duration: 0.9, stagger: 0.12 },
            '-=0.95'
          )
          .fromTo('.ch-card-left', { x: isMobile ? 0 : -34, y: isMobile ? 20 : 0, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, ease: 'power3.out', duration: 0.95 }, '-=0.9')
          .fromTo('.ch-card-right', { x: isMobile ? 0 : 34, y: isMobile ? -16 : 0, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, ease: 'power3.out', duration: 0.95 }, '<')
          .to({}, { duration: isMobile ? 0.9 : 1.4 })
          .set('.ch-hero-text-wrapper', { autoAlpha: 0 })
          .set('.ch-cta-wrapper', { autoAlpha: 1 })
          .to(
            ['.ch-mockup-wrap', '.ch-card-left', '.ch-card-right', '.ch-floating-badge'],
            {
              scale: 0.92,
              y: -26,
              autoAlpha: 0,
              ease: 'power2.in',
              duration: 0.85,
            },
            'outro'
          )
          .to(
            '.ch-main-card',
            {
              y: () => -window.innerHeight - 120,
              ease: 'power3.in',
              duration: 1.2,
            },
            'pullback'
          )
          .to(
            '.ch-cta-wrapper',
            {
              scale: 1,
              ease: 'power3.out',
              duration: 1.15,
            },
            'pullback'
          )
          .to({}, { duration: 0.65 });
      }
    );

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
    };
  }, [metricValue, scrollDistancePx]);

  return (
    <section
      ref={trackRef}
      className="ch-track"
      style={{ '--ch-scroll-dist': `${scrollDistancePx}px` }}
      aria-label="BEUNOW AI Workforce Showcase"
    >
      <div className="ch-sticky">
        <div className="ch-film-grain" aria-hidden="true" />
        <div className="ch-bg-grid" aria-hidden="true" />

        {/* Intro Tagline */}
        <div className="ch-hero-text-wrapper">
          <h2 className="ch-text-track ch-gsap-reveal">{tagline1}</h2>
          <h2 className="ch-text-days ch-gsap-reveal">
            {renderTaglineWithMoveGlow(tagline2)}
          </h2>
        </div>

        {/* Closing Purple DitherWave CTA */}
        <div className="ch-cta-wrapper ch-gsap-reveal">
          <PurpleDitherWave>
            <h2 className="ch-cta-heading">{ctaHeading}</h2>
            <p className="ch-cta-desc">{ctaDescription}</p>
            <div className="ch-cta-buttons">
              <Link to="/contact" className="ch-btn-light">
                Talk to Sales <ArrowRight size={17} />
              </Link>
              <Link to="/products" className="ch-btn-dark">
                Explore 14 Agents
              </Link>
            </div>
          </PurpleDitherWave>
        </div>

        {/* Foreground Deep-Purple Card + iPhone Mockup */}
        <div className="ch-card-layer">
          <div ref={mainCardRef} className="ch-main-card ch-gsap-reveal">
            <div className="ch-card-sheen" aria-hidden="true" />

            <div className="ch-card-grid">
              {/* Left Copy */}
              <div className="ch-card-left ch-gsap-reveal">
                <h3>{cardHeading}</h3>
                <p>
                  <strong>{brandName}</strong> brings WhatsApp bots, voice agents, lead follow-ups,
                  booking flows, and CRM automation together — engineered to run reliably even while
                  you&apos;re offline.
                </p>
              </div>

              {/* Center iPhone Mockup */}
              <div className="ch-mockup-wrap ch-gsap-reveal">
                <div className="ch-iphone-scale">
                  <div ref={mockupRef} className="ch-iphone-bezel">
                    <div className="ch-hw-btn ch-hw-1" aria-hidden="true" />
                    <div className="ch-hw-btn ch-hw-2" aria-hidden="true" />
                    <div className="ch-hw-btn ch-hw-3" aria-hidden="true" />
                    <div className="ch-hw-btn ch-hw-4" aria-hidden="true" />

                    <div className="ch-iphone-screen">
                      <div className="ch-screen-glare" aria-hidden="true" />
                      <div className="ch-dynamic-island" aria-hidden="true">
                        <span className="ch-island-dot" />
                      </div>

                      <div>
                        <div className="ch-phone-top ch-phone-item">
                          <div>
                            <span className="ch-phone-eyebrow">Command Center</span>
                            <span className="ch-phone-title">BEUNOW AI</span>
                          </div>
                          <div className="ch-phone-avatar">
                            <img src={BRAND.mark} alt="BEUNOW" />
                          </div>
                        </div>

                        <div className="ch-phone-preview-card ch-phone-item">
                          <div className="ch-preview-head">
                            <span style={{ fontSize: 10.5, fontWeight: 700 }}>WhatsApp Flow</span>
                            <span className="ch-preview-tag">Preview</span>
                          </div>
                          <div className="ch-preview-lines">
                            <div className="ch-preview-bubble">
                              Hi, can I book a demo for tomorrow?
                            </div>
                            <div className="ch-preview-bubble ch-preview-bubble-out">
                              Done! Reserved 11:30 AM IST &amp; sent invite.
                            </div>
                          </div>
                        </div>

                        <div className="ch-widget ch-metric-row ch-phone-item">
                          <div className="ch-ring-box">
                            <svg width="52" height="52" viewBox="0 0 48 48" aria-hidden="true">
                              <circle
                                cx="24"
                                cy="24"
                                r="19"
                                fill="none"
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="4.5"
                              />
                              <circle
                                className="ch-progress-ring"
                                cx="24"
                                cy="24"
                                r="19"
                                fill="none"
                                stroke="#a267ff"
                                strokeWidth="4.5"
                              />
                            </svg>
                            <span className="ch-counter-val">0</span>
                          </div>
                          <div>
                            <div className="ch-metric-label">
                              <span className="ch-metric-dot" />
                              <span>{metricLabel}</span>
                            </div>
                            <div className="ch-metric-sub">{metricSublabel}</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="ch-features-stack">
                          <div className="ch-widget ch-feat-row ch-phone-item">
                            <span className="ch-feat-icon ch-feat-icon-purple">
                              <MessageCircle size={14} />
                            </span>
                            <div className="ch-feat-text">
                              <div className="ch-feat-title">Lead Qualification</div>
                              <div className="ch-feat-sub">Instant replies &amp; routing</div>
                            </div>
                            <span className="ch-feat-tag">AI</span>
                          </div>

                          <div className="ch-widget ch-feat-row ch-phone-item">
                            <span className="ch-feat-icon ch-feat-icon-green">
                              <Check size={14} />
                            </span>
                            <div className="ch-feat-text">
                              <div className="ch-feat-title">CRM Synced</div>
                              <div className="ch-feat-sub">Notes &amp; stages updated</div>
                            </div>
                            <span className="ch-feat-tag">OK</span>
                          </div>
                        </div>

                        <div className="ch-home-bar" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Glass Badges */}
                  <div className="ch-floating-badge ch-badge-1 ch-gsap-reveal">
                    <span className="ch-badge-icon">
                      <Zap size={17} />
                    </span>
                    <div>
                      <div className="ch-badge-title">Instant Reply</div>
                      <div className="ch-badge-sub">Web &amp; WhatsApp AI</div>
                    </div>
                  </div>

                  <div className="ch-floating-badge ch-badge-2 ch-gsap-reveal">
                    <span className="ch-badge-icon">
                      <CalendarCheck size={17} />
                    </span>
                    <div>
                      <div className="ch-badge-title">Slot Booked</div>
                      <div className="ch-badge-sub">Calendar synced</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Sculpted Brand Name */}
              <div className="ch-card-right ch-gsap-reveal">
                <h2 className="ch-brand-sculpt">{brandName}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CinematicHero;
