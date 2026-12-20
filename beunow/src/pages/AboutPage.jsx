import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Eye, Zap, ShieldCheck, Layers, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { PurpleUnderline } from '../components/BrandMarkups';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

export default function AboutPage() {
  return (
    <>
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>
        <div className="container">
          <div className="detail-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-pill" style={{ marginBottom: 16 }}>
                About BEUNOW
              </span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 54px)' }}>
                Built to give every business an{' '}
                <span className="text-italic-accent">
                  always-on
                  <PurpleUnderline />
                </span>{' '}
                team.
              </h1>
              <p className="hero-subtitle" style={{ maxWidth: 560 }}>
                BEUNOW is an AI Agent as a Service (AaaS) company created by{' '}
                <strong>{BRAND.parentCompany}</strong>. We build intelligent AI agents that work on
                behalf of businesses — automating repetitive work, handling conversations, executing
                workflows, and keeping momentum moving even when owners step away.
              </p>
              <div className="hero-cta-row">
                <ShinyButton to="/contact" size="lg">
                  Work With Us <ArrowRight size={17} />
                </ShinyButton>
                <Link to="/products" className="btn btn-secondary btn-lg">
                  Explore Our Agents
                </Link>
              </div>
            </motion.div>

            <motion.div
              style={{ textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <img
                src="/assets/hero-relax.webp"
                alt="BEUNOW AI Workforce Vision"
                style={{
                  width: 390,
                  maxWidth: '100%',
                  margin: '0 auto',
                  filter: 'drop-shadow(0 18px 30px rgba(81, 0, 181, 0.14))',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2">
            <div className="card" style={{ padding: 34 }}>
              <span className="solution-icon" style={{ marginBottom: 16 }}>
                <Target size={24} />
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800 }}>Our Mission</h2>
              <p style={{ marginTop: 12, fontSize: 15.5, color: 'var(--ink-600)', lineHeight: 1.68 }}>
                To make dependable, practical AI automation accessible to modern businesses —
                removing repetitive busywork so founders and teams can focus on relationships,
                strategy, and growth.
              </p>
            </div>

            <div
              className="card"
              style={{
                padding: 34,
                background: 'linear-gradient(180deg, #ffffff 0%, #f8f3ff 100%)',
              }}
            >
              <span className="solution-icon" style={{ marginBottom: 16 }}>
                <Eye size={24} />
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800 }}>Our Vision</h2>
              <p style={{ marginTop: 12, fontSize: 15.5, color: 'var(--ink-600)', lineHeight: 1.68 }}>
                A future where every business — from ambitious local companies to global
                enterprises — operates with a trustworthy digital workforce running seamlessly in the
                background under human direction.
              </p>
            </div>
          </div>

          {/* Why AI Automation Matters */}
          <div style={{ marginTop: 64 }}>
            <div className="section-header" style={{ marginBottom: 38 }}>
              <h2>Why AI automation matters now</h2>
              <p>
                Speed, consistency, and focus decide who wins customers today.
              </p>
            </div>

            <div className="grid-3">
              <div className="card solution-card">
                <div className="solution-icon">
                  <Zap size={24} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Customers expect instant replies</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                  Slow responses cost real opportunities. Intelligent agents answer questions and
                  capture intent right when interest is highest.
                </p>
              </div>
              <div className="card solution-card">
                <div className="solution-icon">
                  <Layers size={24} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Teams shouldn&apos;t copy-paste</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                  Moving leads between WhatsApp, forms, spreadsheets, and CRMs wastes hours every
                  week that belong to higher-value work.
                </p>
              </div>
              <div className="card solution-card">
                <div className="solution-icon">
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Consistent execution at scale</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-500)' }}>
                  Follow-ups, reminders, ticket triage, and reporting happen on schedule — with
                  clear human escalation whenever judgment matters.
                </p>
              </div>
            </div>
          </div>

          {/* Built by Tenspick Labs */}
          <div
            className="card"
            style={{
              marginTop: 54,
              padding: 36,
              background: 'var(--grad-lavender-band)',
              border: '1px solid rgba(118, 25, 220, 0.14)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="eyebrow-pill" style={{ background: 'var(--white)', marginBottom: 12 }}>
                Parent Company
              </span>
              <h2 style={{ fontSize: 28, fontWeight: 800 }}>Built by {BRAND.parentCompany}</h2>
              <p style={{ marginTop: 10, fontSize: 15.5, color: 'var(--ink-600)', lineHeight: 1.65 }}>
                BEUNOW is powered by {BRAND.parentCompany}&apos;s product engineering mindset —
                combining thoughtful user experience, dependable automation engineering, and direct
                founder support to build AI workflows businesses can actually rely on.
              </p>
            </div>
            <img
              src={BRAND.logo}
              alt="BEUNOW by Tenspick Labs"
              style={{ height: 46, width: 'auto', objectFit: 'contain' }}
            />
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
