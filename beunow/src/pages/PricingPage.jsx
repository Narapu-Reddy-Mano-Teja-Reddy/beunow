import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, MessageCircle } from 'lucide-react';
import { BRAND, PRICING_PLANS } from '../data/siteData';
import { PurpleUnderline } from '../components/BrandMarkups';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

export default function PricingPage() {
  return (
    <>
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow-pill" style={{ marginBottom: 16 }}>
              Pricing
            </span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)' }}>
              Flexible plans built around{' '}
              <span className="text-gradient underline-swish">
                your scope
                <PurpleUnderline />
              </span>
            </h1>
            <p className="hero-subtitle" style={{ marginInline: 'auto', maxWidth: 600 }}>
              Every business runs different channels, tools, and volumes. We provide transparent,
              enquiry-based quotes tailored to what you actually need — zero surprise retainers.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-3" style={{ alignItems: 'stretch' }}>
            {PRICING_PLANS.map((plan, idx) => (
              <motion.article
                key={plan.id}
                className={`card pricing-card ${plan.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
              >
                {plan.featured && <span className="popular-badge">{plan.badge}</span>}

                <div>
                  {!plan.featured && (
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--purple-600)',
                        marginBottom: 6,
                      }}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <h2 style={{ fontSize: 26, fontWeight: 800 }}>{plan.name}</h2>
                  <p style={{ marginTop: 8, fontSize: 14.5, color: 'var(--ink-500)' }}>
                    {plan.description}
                  </p>
                </div>

                <div
                  style={{
                    padding: '18px 0',
                    borderTop: '1px solid var(--ink-150)',
                    borderBottom: '1px solid var(--ink-150)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 30,
                      fontWeight: 800,
                      color: 'var(--ink-900)',
                    }}
                  >
                    {plan.priceLabel}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 4 }}>
                    {plan.priceNote}
                  </div>
                </div>

                <ul className="pricing-features" style={{ flex: 1 }}>
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2
                        size={17}
                        color="#7619dc"
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {plan.featured ? (
                  <ShinyButton to={plan.ctaTo} size="lg" fullWidth style={{ marginTop: 8 }}>
                    {plan.ctaLabel} <ArrowRight size={16} />
                  </ShinyButton>
                ) : (
                  <Link
                    to={plan.ctaTo}
                    className="btn btn-lg btn-secondary"
                    style={{ width: '100%', marginTop: 8 }}
                  >
                    {plan.ctaLabel} <ArrowRight size={16} />
                  </Link>
                )}
              </motion.article>
            ))}
          </div>

          {/* Transparent Pricing Note */}
          <div
            className="card"
            style={{
              marginTop: 34,
              padding: '22px 26px',
              background: 'var(--purple-50)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, maxWidth: 680 }}>
              <span className="solution-icon" style={{ width: 44, height: 44, flexShrink: 0 }}>
                <ShieldCheck size={22} />
              </span>
              <div>
                <h3 style={{ fontSize: 16.5, fontWeight: 700 }}>
                  Clear proposal before you commit
                </h3>
                <p style={{ fontSize: 14, color: 'var(--ink-600)', marginTop: 3 }}>
                  We do not publish arbitrary sticker prices because AI automation cost depends on
                  channel APIs, workflow complexity, and integration scope. Tell us your goal for a
                  fast, honest quote.
                </p>
              </div>
            </div>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <MessageCircle size={16} color="#25d366" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure which plan fits best?"
        subtitle="Walk us through your business workflow on a quick call — we will recommend the simplest starting point."
        primaryLabel="Book a Free Discovery Call"
        primaryTo="/book-demo"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  );
}
