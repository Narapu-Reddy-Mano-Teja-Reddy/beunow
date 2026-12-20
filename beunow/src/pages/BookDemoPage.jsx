import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Phone, Mail, Layers } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { PurpleUnderline } from '../components/BrandMarkups';
import EnquiryForm from '../components/EnquiryForm';

export default function BookDemoPage() {
  const [searchParams] = useSearchParams();
  const presetService = searchParams.get('service') || '';

  return (
    <section className="hero-surface" style={{ paddingBottom: 84 }}>
      <div className="hero-wave-bg" aria-hidden="true">
        <div className="hero-wave-blob-1" />
        <div className="hero-wave-blob-2" />
      </div>

      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow-pill" style={{ marginBottom: 18 }}>
              Book a Demo
            </span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.3vw, 54px)' }}>
              See your future{' '}
              <span className="text-gradient underline-swish">
                AI workforce
                <PurpleUnderline />
              </span>{' '}
              mapped out.
            </h1>
            <p className="hero-subtitle">
              Share your top repetitive workflow. In a focused discovery call, we&apos;ll map out
              the exact AI agent, channel integrations, and realistic launch plan for your business.
            </p>

            <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card" style={{ padding: '18px 20px', display: 'flex', gap: 14 }}>
                <span className="solution-icon" style={{ width: 42, height: 42, flexShrink: 0 }}>
                  <Clock size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700 }}>30-minute practical session</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 2 }}>
                    No generic slides — we focus straight on your customer flow and internal tools.
                  </p>
                </div>
              </div>

              <div className="card" style={{ padding: '18px 20px', display: 'flex', gap: 14 }}>
                <span className="solution-icon" style={{ width: 42, height: 42, flexShrink: 0 }}>
                  <Layers size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700 }}>Custom automation blueprint</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 2 }}>
                    Walk away knowing which tasks to automate first for the clearest impact.
                  </p>
                </div>
              </div>

              <div className="card" style={{ padding: '18px 20px', display: 'flex', gap: 14 }}>
                <span className="solution-icon" style={{ width: 42, height: 42, flexShrink: 0 }}>
                  <CheckCircle2 size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700 }}>Honest scope &amp; quote</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 2 }}>
                    Clear timelines, required integrations, and tailored pricing with zero pressure.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 14 }}>
              <a
                href={BRAND.phoneHref}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}
              >
                <Phone size={15} color="#7619dc" /> {BRAND.phoneDisplay}
              </a>
              <a
                href={BRAND.emailHref}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}
              >
                <Mail size={15} color="#7619dc" /> {BRAND.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08 }}
          >
            <EnquiryForm
              key={presetService || 'demo'}
              heading="Request your personalized demo"
              subheading="Tell us a little about your business and preferred time window."
              submitLabel="Request Demo"
              defaultService={presetService}
              isDemo
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
