import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Check,
  Zap,
  Layers,
  Clock,
  Infinity as InfinityIcon,
  Headphones,
  BarChart3,
  ClipboardCheck,
  Search,
  Sparkles,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { BRAND, WORKFORCE_AGENTS, PRODUCTS, SOLUTIONS, INTEGRATION_LIST } from '../data/siteData';
import {
  PurpleUnderline,
  PurpleCircle,
  IntegrationBadge,
} from '../components/BrandMarkups';
import DynamicIcon from '../components/DynamicIcon';
import CTABanner from '../components/CTABanner';
import SingularityCore from '../components/ui/singularity';
import ShinyButton from '../components/ui/shiny-button';
import PendulumWipeHero from '../components/ui/pendulum-wipe-hero';
import CinematicHero from '../components/ui/cinematic-hero';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45 },
};

const agentIconMap = {
  support: Headphones,
  sales: BarChart3,
  operations: ClipboardCheck,
  research: Search,
  productivity: Zap,
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 6);
  const previewSolutions = SOLUTIONS.slice(0, 6);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>

        <div className="container">
          <div className="home-hero-grid">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="hero-title hero-title-deploy">
                Deploy agents that{' '}
                <span className="underline-swish text-gradient">
                  work like you
                  <PurpleUnderline />
                </span>
                ,{' '}
                <span className="circle-highlight">
                  even when you&apos;re away.
                  <PurpleCircle />
                </span>
              </h1>

              <p className="hero-subtitle">
                Your AI Workforce. Always On. We design, connect, and run autonomous agents that
                keep your business moving 24/7.
              </p>

              <div className="hero-cta-row">
                <ShinyButton to="/contact" size="lg">
                  Build Your AI Workforce <ArrowRight size={17} />
                </ShinyButton>
                <Link to="/how-it-works" className="btn btn-secondary btn-lg">
                  <Play size={15} fill="currentColor" /> See How It Works
                </Link>
              </div>

              <ul className="check-list hero-checks">
                <li className="check-list-item">
                  <span className="check-icon-wrap">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  No coding needed
                </li>
                <li className="check-list-item">
                  <span className="check-icon-wrap">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  Built around your workflow
                </li>
                <li className="check-list-item">
                  <span className="check-icon-wrap">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  Scales with your business
                </li>
              </ul>
            </motion.div>

            {/* Right Constellation Visual */}
            <motion.div
              className="constellation-wrap"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <div className="status-pill-bar">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span className="live-dot" aria-hidden="true" />5 core agent roles
                </span>
                <span className="status-divider" aria-hidden="true" />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={14} color="#7619dc" fill="#7619dc" /> Designed for 24/7 work
                </span>
              </div>

              <div className="constellation-stage">
                {/* Soft Curved Connector Lines */}
                <svg
                  className="constellation-svg"
                  viewBox="0 0 610 448"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M305 197 C240 175, 195 100, 130 78"
                    stroke="#A267FF"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M305 197 C370 175, 420 100, 490 78"
                    stroke="#A267FF"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M305 197 C235 205, 195 225, 150 232"
                    stroke="#A267FF"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M305 197 C375 205, 415 225, 460 232"
                    stroke="#A267FF"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M305 197 C305 260, 305 310, 305 352"
                    stroke="#A267FF"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                  />
                </svg>

                {/* Center BEUNOW Hub */}
                <motion.div
                  className="constellation-hub"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img src={BRAND.mark} alt="BEUNOW Core Hub" />
                </motion.div>

                {/* 5 Specialist Agent Cards */}
                {WORKFORCE_AGENTS.map((agent, idx) => {
                  const Icon = agentIconMap[agent.id] || Sparkles;
                  const posClass =
                    agent.id === 'support'
                      ? 'pos-support'
                      : agent.id === 'sales'
                      ? 'pos-sales'
                      : agent.id === 'operations'
                      ? 'pos-ops'
                      : agent.id === 'research'
                      ? 'pos-research'
                      : 'pos-productivity';

                  return (
                    <motion.div
                      key={agent.id}
                      className={`mini-agent-card ${posClass}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.14 + idx * 0.06 }}
                    >
                      <div className="mini-agent-top">
                        <img
                          src={agent.image}
                          alt={agent.title}
                          className="mini-agent-img"
                        />
                        <span className="live-badge">
                          <span className="live-dot" aria-hidden="true" />
                          Active role
                        </span>
                      </div>
                      <div className="mini-agent-title">
                        <Icon size={14} color="#7619dc" />
                        <span>{agent.shortLabel}</span>
                      </div>
                      <div className="mini-agent-desc">{agent.heroDesc}</div>
                      <div className="mini-progress-track" aria-hidden="true">
                        <div
                          className="mini-progress-fill"
                          style={{ width: `${agent.progress}%` }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Relaxed Founder Illustration */}
              <img
                src="/assets/hero-relax.webp"
                alt="Founder relaxing while BEUNOW AI agents handle routine work"
                className="hero-floating-founder"
              />
            </motion.div>
          </div>

          {/* 2. BENEFIT STRIP */}
          <motion.div className="benefit-strip" {...fadeUp}>
            <div className="benefit-strip-item">
              <div className="benefit-strip-icon">
                <Layers size={24} />
              </div>
              <div>
                <h3>Work handled</h3>
                <p>Agents take care of repetitive tasks.</p>
              </div>
            </div>
            <div className="benefit-strip-item">
              <div className="benefit-strip-icon">
                <Clock size={24} />
              </div>
              <div>
                <h3>Time returned</h3>
                <p>Focus on growth that truly matters.</p>
              </div>
            </div>
            <div className="benefit-strip-item">
              <div className="benefit-strip-icon">
                <InfinityIcon size={24} />
              </div>
              <div>
                <h3>Always available</h3>
                <p>Your digital team stays ready 24/7.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. HOW IT WORKS PREVIEW */}
      <section className="section section-white">
        <div className="container">
          <motion.div className="section-header" {...fadeUp}>
            <h2>
              Your work doesn&apos;t{' '}
              <span className="underline-swish">
                stop
                <PurpleUnderline />
              </span>{' '}
              when you step away.
            </h2>
            <p>{BRAND.secondaryTagline}</p>
          </motion.div>

          <motion.div className="three-step-flow" {...fadeUp}>
            <div className="flow-step-card">
              <img
                src="/assets/delegate-support.webp"
                alt="Delegate tasks in plain language"
                className="flow-step-art"
                loading="lazy"
              />
              <div>
                <h3>Delegate</h3>
                <p>Tell us what you want handled in plain language — no jargon needed.</p>
              </div>
            </div>

            <div className="flow-arrow" aria-hidden="true">
              <ArrowRight size={24} />
            </div>

            <div className="flow-step-card">
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  background: 'var(--purple-150)',
                  color: 'var(--purple-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={36} />
              </div>
              <div>
                <h3>Agents execute</h3>
                <p>Your AI agents plan, reply, update tools, and complete tasks reliably.</p>
              </div>
            </div>

            <div className="flow-arrow" aria-hidden="true">
              <ArrowRight size={24} />
            </div>

            <div className="flow-step-card">
              <img
                src="/assets/control-chart.webp"
                alt="Track progress and stay in control"
                className="flow-step-art"
                loading="lazy"
              />
              <div>
                <h3>You stay in control</h3>
                <p>Review outcomes, guide responses, and refine workflows anytime.</p>
              </div>
            </div>
          </motion.div>

          {/* 4. ONE TEAM. EVERY TASK. */}
          <motion.div className="team-band" style={{ marginTop: 52 }} {...fadeUp}>
            <div className="team-band-copy">
              <h2>
                One team.
                <br />
                <span className="underline-swish">
                  Every task.
                  <PurpleUnderline />
                </span>
              </h2>
              <p>
                Specialist AI agents for your business — working together across conversations,
                sales, operations, and research.
              </p>
              <Link
                to="/products"
                className="product-learn-link"
                style={{ marginTop: 16 }}
              >
                Explore all 14 AI agents <ArrowRight size={15} />
              </Link>
            </div>

            <div className="team-cards-grid">
              {WORKFORCE_AGENTS.map((agent) => (
                <Link
                  key={agent.id}
                  to={`/products/${agent.slug}`}
                  className="team-mini-card"
                >
                  <img src={agent.image} alt={agent.title} loading="lazy" />
                  <h4>{agent.title}</h4>
                  <p>{agent.teamDesc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4B. INTERACTIVE PENDULUM PROBLEM → SOLUTION WIPE (Full Screen) */}
      <section className="section-white" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="container">
          <motion.div className="section-header" style={{ marginBottom: 32, maxWidth: 820 }} {...fadeUp}>
            <span className="eyebrow-pill" style={{ marginBottom: 12 }}>
              Before vs. After
            </span>
            <h2>
              Your Business Has Bigger Things to Do. Let AI Take Care of Everything in Between.
            </h2>
            <p>
              From the smallest repetitive task to your everyday business workflows, BEUNOW brings
              intelligent automation together so progress never has to wait.
            </p>
          </motion.div>
        </div>

        <PendulumWipeHero height="100svh" />
      </section>

      {/* 5. AI AGENT SHOWCASE */}
      <section className="section section-lavender">
        <div className="container">
          <motion.div className="section-header" {...fadeUp}>
            <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
              AI Agent Suite
            </span>
            <h2>Built to automate every corner of your business</h2>
            <p>
              From customer chats and WhatsApp follow-ups to sales pipelines and custom internal
              workflows.
            </p>
          </motion.div>

          <div className="products-grid">
            {featuredProducts.map((product, i) => (
              <motion.article
                key={product.slug}
                className="product-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <div className="product-card-head">
                  <div className="product-icon-box">
                    <DynamicIcon name={product.icon} size={26} />
                  </div>
                  <Link
                    to={`/products/${product.slug}`}
                    aria-label={`View ${product.title}`}
                    style={{ color: 'var(--ink-400)' }}
                  >
                    <ChevronRight size={20} />
                  </Link>
                </div>

                <div>
                  <h3>{product.title}</h3>
                  <p style={{ marginTop: 6 }}>{product.summary}</p>
                </div>

                <div className="product-tags">
                  {product.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="product-card-footer">
                  <Link to={`/products/${product.slug}`} className="product-learn-link">
                    Learn More <ArrowRight size={14} />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(product.title)}`}
                    className="btn btn-ghost btn-sm"
                  >
                    Request Demo
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/products" className="btn btn-secondary btn-lg">
              View All 14 AI Products <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRY USE CASES PREVIEW (Compact) */}
      <section className="section-sm section-white">
        <div className="container">
          <motion.div className="solutions-compact-header" {...fadeUp}>
            <div>
              <span className="eyebrow-pill" style={{ marginBottom: 10 }}>
                Industry Solutions
              </span>
              <h2>Practical AI workflows for real teams</h2>
              <p>
                See how BEUNOW adapts to the inquiries, bookings, and operations your industry
                runs every day.
              </p>
            </div>
            <Link to="/solutions" className="btn btn-secondary btn-sm">
              Explore All 9 <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div className="solutions-compact-grid">
            {previewSolutions.map((sol) => (
              <Link
                key={sol.id}
                to={`/solutions#${sol.id}`}
                className="solution-compact-card"
              >
                <span className="solution-compact-icon">
                  <DynamicIcon name={sol.icon} size={19} />
                </span>
                <span className="solution-compact-copy">
                  <span className="solution-compact-title">{sol.title}</span>
                  <span className="solution-compact-desc">{sol.tagline}</span>
                </span>
                <ChevronRight size={17} className="solution-compact-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTEGRATIONS SHOWCASE */}
      <section className="section-sm section-lavender">
        <div className="container">
          <motion.div className="integrations-band" {...fadeUp}>
            <div className="integrations-copy">
              <h3>Works with your favorite tools</h3>
              <p>
                Connect BEUNOW with the apps you already use and automate your work end-to-end.
              </p>
            </div>
            <div className="integrations-tiles">
              {INTEGRATION_LIST.map((item) => (
                <div key={item.id} className="integration-tile" title={item.name}>
                  <IntegrationBadge id={item.id} size={28} />
                </div>
              ))}
              <Link to="/products/custom-ai-agents" className="integration-tile integration-tile-more">
                + More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. WHY CHOOSE BEUNOW (Honest trust band — no fabricated testimonials) */}
      <section className="section section-white">
        <div className="container">
          <motion.div className="section-header" {...fadeUp}>
            <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
              Built by {BRAND.parentCompany}
            </span>
            <h2>Designed for clarity, reliability, and human control</h2>
            <p>
              We do not hand you a confusing bot builder and walk away. Every BEUNOW agent is
              engineered, integrated, and tested around your real business process.
            </p>
          </motion.div>

          <div className="grid-3">
            <motion.div className="card solution-card" {...fadeUp}>
              <div className="solution-icon">
                <ShieldCheck size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Human-in-the-loop guardrails</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                Clear boundaries, approval checkpoints, and smooth escalation ensure your brand
                voice and customer relationships stay protected.
              </p>
            </motion.div>
            <motion.div className="card solution-card" {...fadeUp}>
              <div className="solution-icon">
                <Layers size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>End-to-end engineering</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                From discovery and prompt tuning to CRM webhooks and WhatsApp setup, our team
                handles the technical heavy lifting.
              </p>
            </motion.div>
            <motion.div className="card solution-card" {...fadeUp}>
              <div className="solution-icon">
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Transparent scope & launch</h3>
              <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                Every workflow is validated in staging before launch — honest timelines, clear
                capabilities, and zero guesswork.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8B. CINEMATIC 3D SCROLL SHOWCASE */}
      <CinematicHero />

      {/* 9. INTERACTIVE SINGULARITY CORE SHOWCASE */}
      <section className="section-sm section-lavender">
        <div className="container">
          <motion.div className="section-header" style={{ marginBottom: 28 }} {...fadeUp}>
            <span className="eyebrow-pill" style={{ marginBottom: 12 }}>
              Always-On Engine
            </span>
            <h2>Intelligence at the core of every workflow</h2>
            <p>
              Coordinated AI agents orbiting your business rules, tools, and approvals — ready to
              respond the instant work arrives.
            </p>
          </motion.div>

          <motion.div className="singularity-frame" {...fadeUp}>
            <SingularityCore
              headline="BEUNOW"
              particleCount={2600}
              theme="dark"
            />
          </motion.div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <CTABanner
        title="Ready to build your always-on AI workforce?"
        subtitle="Tell us which repetitive tasks slow your team down — we will design the right AI agents for your business."
        primaryLabel="Build Your AI Workforce"
        primaryTo="/contact"
        secondaryLabel="Book a Demo"
        secondaryTo="/book-demo"
      />
    </>
  );
}
