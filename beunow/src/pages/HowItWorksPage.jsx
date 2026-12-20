import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Zap,
  Infinity as InfinityIcon,
  Layers,
  BarChart3,
  ClipboardList,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { BRAND, ACTION_EXAMPLES } from '../data/siteData';
import { PurpleUnderline } from '../components/BrandMarkups';
import DynamicIcon from '../components/DynamicIcon';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

const FOUR_STEPS = [
  {
    num: 1,
    title: 'Tell us what you need',
    desc: 'Describe the task or goal in plain language — like handling customer chats, qualifying leads, or automating WhatsApp follow-ups.',
    image: '/assets/delegate-chat.webp',
  },
  {
    num: 2,
    title: 'We build your AI agent',
    desc: 'BEUNOW configures your custom agent with your business knowledge, brand voice, guardrails, and exact response workflows.',
    icon: 'Sparkles',
  },
  {
    num: 3,
    title: 'Connect your business tools',
    desc: 'We integrate approved tools like WhatsApp Business, Gmail, Google Calendar, Slack, Notion, HubSpot, Salesforce, or Sheets.',
    icon: 'Layers',
  },
  {
    num: 4,
    title: 'Your agent starts working',
    desc: 'After thorough testing with your team, your agent handles routine tasks, follows up, updates records, and escalates when needed.',
    image: '/assets/control-chart.webp',
  },
];

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState(ACTION_EXAMPLES[0].id);
  const currentExample =
    ACTION_EXAMPLES.find((ex) => ex.id === activeTab) || ACTION_EXAMPLES[0];

  return (
    <>
      {/* Hero Section (matching Reference Image 3) */}
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>

        <div className="container">
          <div className="hiw-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-pill" style={{ marginBottom: 18 }}>
                How It Works
              </span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)' }}>
                From a task to a{' '}
                <span className="text-italic-accent">working AI agent</span> in minutes of
                planning.
              </h1>
              <p className="hero-subtitle">
                Tell BEUNOW what you want to get done. We design, configure, connect, and launch
                AI agents that work reliably for your business — 24/7.
              </p>

              <div className="hero-cta-row">
                <ShinyButton to="/contact" size="lg">
                  Get Started <ArrowRight size={17} />
                </ShinyButton>
                <Link to="/book-demo" className="btn btn-secondary btn-lg">
                  <Calendar size={17} /> Book a Demo
                </Link>
              </div>
            </motion.div>

            {/* Right Workflow Visual */}
            <motion.div
              className="hiw-steps-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="hiw-mini-flow">
                <div className="hiw-mini-node">
                  <ClipboardList size={26} color="#7619dc" style={{ margin: '0 auto' }} />
                  <span>Describe your task</span>
                </div>
                <ArrowRight size={18} color="#8b31f5" />
                <div className="hiw-mini-node">
                  <img
                    src={BRAND.mark}
                    alt="BEUNOW"
                    style={{ width: 30, height: 30, objectFit: 'contain', margin: '0 auto' }}
                  />
                  <span>BEUNOW builds your agent</span>
                </div>
                <ArrowRight size={18} color="#8b31f5" />
                <div className="hiw-mini-node">
                  <Play size={26} color="#7619dc" style={{ margin: '0 auto' }} />
                  <span>Agent works automatically</span>
                </div>
              </div>

              <div style={{ position: 'relative', textAlign: 'center' }}>
                <span
                  className="live-badge"
                  style={{
                    marginBottom: 8,
                    boxShadow: 'var(--shadow-sm)',
                    padding: '6px 14px',
                    fontSize: 12.5,
                  }}
                >
                  <span className="live-dot" aria-hidden="true" />
                  Ready for 24/7 workflows
                </span>
                <img
                  src="/assets/how-it-works-relax.webp"
                  alt="Founder relaxing while BEUNOW AI workflow runs"
                  style={{
                    width: 340,
                    maxWidth: '100%',
                    margin: '0 auto',
                    filter: 'drop-shadow(0 16px 26px rgba(81, 0, 181, 0.14))',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="section section-white">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2>
              A simple,{' '}
              <span className="underline-swish">
                4-step
                <PurpleUnderline />
              </span>{' '}
              process
            </h2>
            <p>Go from a business bottleneck to a tested, working AI agent without guesswork.</p>
          </motion.div>

          <div className="four-steps-grid">
            {FOUR_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                className="step-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <span className="step-number-badge">{step.num}</span>
                <div className="step-visual">
                  {step.image ? (
                    <img src={step.image} alt={step.title} loading="lazy" />
                  ) : (
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 20,
                        background: 'var(--purple-150)',
                        color: 'var(--purple-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <DynamicIcon name={step.icon} size={34} />
                    </div>
                  )}
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* See It In Action — Interactive Tabs (matching Ref Image 3) */}
      <section className="section section-lavender">
        <div className="container">
          <div className="action-showcase">
            <div>
              <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>
                See it in action
              </h2>
              <p style={{ fontSize: 14.5, color: 'var(--ink-500)', marginBottom: 20 }}>
                Here&apos;s how a BEUNOW agent handles a real business task — end to end.
              </p>

              <div className="action-tabs" role="tablist" aria-label="Agent workflow examples">
                {ACTION_EXAMPLES.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === ex.id}
                    className={`action-tab-btn ${activeTab === ex.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(ex.id)}
                  >
                    <DynamicIcon name={ex.icon} size={19} />
                    <span>{ex.label}</span>
                    <ArrowRight size={16} className="action-tab-arrow" />
                  </button>
                ))}
              </div>
            </div>

            <div className="action-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExample.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="action-panel-header">
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: 'var(--white)',
                        color: 'var(--purple-600)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-xs)',
                      }}
                    >
                      <DynamicIcon name={currentExample.headingIcon} size={20} />
                    </span>
                    <h3>{currentExample.title}</h3>
                  </div>

                  <div className="action-flow-cards">
                    {currentExample.steps.map((s) => (
                      <div key={s.title} className="action-flow-card">
                        <div className="action-flow-icon">
                          <DynamicIcon name={s.icon} size={22} />
                        </div>
                        <h4>{s.title}</h4>
                        <p>{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Realistic WhatsApp Automation Example */}
          <motion.div
            className="wa-demo-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="wa-phone-frame">
              <div className="wa-header">
                <div className="wa-avatar">
                  <img src={BRAND.mark} alt="BEUNOW Demo Bot" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>Sample Business Assistant</div>
                  <div style={{ fontSize: 11, opacity: 0.85 }}>Example WhatsApp flow</div>
                </div>
              </div>

              <div className="wa-messages">
                <div className="wa-bubble user">
                  Hi, I saw your website. Do you have slots available for a consultation this week?
                  <span className="wa-time">10:14 AM</span>
                </div>
                <div className="wa-bubble bot">
                  Hello! Thanks for reaching out. Yes, we have openings on Thursday at 11:30 AM
                  and Friday at 3:00 PM IST. Which works best for you?
                  <span className="wa-time">10:14 AM</span>
                </div>
                <div className="wa-bubble user">
                  Thursday 11:30 AM works great.
                  <span className="wa-time">10:15 AM</span>
                </div>
                <div className="wa-bubble bot">
                  Perfect! Could you share your name and email so I can send the calendar invite
                  and confirmation?
                  <span className="wa-time">10:15 AM</span>
                </div>
                <div className="wa-bubble user">
                  Aarav Mehta — aarav@example.com
                  <span className="wa-time">10:16 AM</span>
                </div>
                <div className="wa-bubble bot">
                  All set, Aarav! Your consultation is booked for Thursday at 11:30 AM IST. I&apos;ve
                  emailed the invite and will send a quick reminder beforehand.
                  <span className="wa-time">10:16 AM</span>
                </div>
              </div>
            </div>

            <div className="wa-explain">
              <span className="eyebrow-pill" style={{ width: 'fit-content' }}>
                Realistic Example
              </span>
              <h3 style={{ fontSize: 26, fontWeight: 800 }}>
                How WhatsApp Business Automation converts inquiries in seconds
              </h3>
              <p style={{ fontSize: 15, color: 'var(--ink-600)', lineHeight: 1.65 }}>
                This illustrative preview shows how a BEUNOW WhatsApp agent responds immediately,
                checks real-time calendar slots, gathers structured contact details, confirms the
                booking, and syncs the lead to your CRM — while your team stays focused on high-value
                work.
              </p>
              <ul className="pricing-features" style={{ gap: 10 }}>
                <li>
                  <CheckCircle2 size={17} color="#7619dc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Instant response even outside working hours</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#7619dc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Structured lead capture synced straight into Sheets or CRM</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#7619dc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Smooth handoff to a human team member anytime</span>
                </li>
              </ul>
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link
                  to="/products/whatsapp-business-automation"
                  className="btn btn-primary"
                >
                  Explore WhatsApp Automation <ArrowRight size={16} />
                </Link>
                <Link to="/book-demo?service=WhatsApp+Business+Automation" className="btn btn-secondary">
                  Request Live Demo
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why It Works Strip (matching Ref Image 3 bottom) */}
      <section className="section-sm section-white">
        <div className="container">
          <div className="why-it-works-strip">
            <h3 style={{ fontSize: 24, fontWeight: 800 }}>Why it works</h3>
            <div className="why-item">
              <div className="why-item-icon">
                <Zap size={18} />
              </div>
              <div>
                <h4>Guided setup</h4>
                <p>No DIY guesswork.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-item-icon">
                <InfinityIcon size={18} />
              </div>
              <div>
                <h4>Works across tools</h4>
                <p>Integrates with your apps.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-item-icon">
                <Layers size={18} />
              </div>
              <div>
                <h4>End-to-end flows</h4>
                <p>From trigger to result.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-item-icon">
                <BarChart3 size={18} />
              </div>
              <div>
                <h4>You stay in control</h4>
                <p>Review &amp; refine anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
