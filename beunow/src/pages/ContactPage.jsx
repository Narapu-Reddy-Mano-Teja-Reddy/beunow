import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { PurpleUnderline, HeroSparkles } from '../components/BrandMarkups';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage() {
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
          {/* Left Column (matching Reference Image 4) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow-pill" style={{ marginBottom: 18 }}>
              Contact Us
            </span>

            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 54px)' }}>
              Let&apos;s build your
              <br />
              <span className="text-italic-accent">
                AI workforce
                <PurpleUnderline />
              </span>{' '}
              <span className="underline-swish" style={{ fontStyle: 'normal' }}>
                together.
                <HeroSparkles />
              </span>
            </h1>

            <p className="hero-subtitle">
              Have questions, need a demo, or want to explore how BEUNOW can automate your
              business? We&apos;re here to help.
            </p>

            {/* Click-to-call & Click-to-email cards */}
            <div className="contact-channels">
              <a href={BRAND.phoneHref} className="contact-channel-card" aria-label="Call BEUNOW">
                <div className="contact-channel-icon">
                  <img src="/assets/icon-phone.webp" alt="" />
                </div>
                <div>
                  <div className="contact-channel-label">Call us</div>
                  <div className="contact-channel-value">{BRAND.phoneDisplay}</div>
                </div>
              </a>

              <a href={BRAND.emailHref} className="contact-channel-card" aria-label="Email BEUNOW">
                <div className="contact-channel-icon">
                  <img src="/assets/icon-email.webp" alt="" />
                </div>
                <div>
                  <div className="contact-channel-label">Email us</div>
                  <div className="contact-channel-value">{BRAND.email}</div>
                </div>
              </a>
            </div>

            {/* Trust bullets */}
            <ul
              className="check-list"
              style={{ flexDirection: 'column', gap: 12, marginTop: 26 }}
            >
              <li className="check-list-item">
                <span className="check-icon-wrap">
                  <Check size={12} strokeWidth={3} />
                </span>
                Talk directly to our product experts
              </li>
              <li className="check-list-item">
                <span className="check-icon-wrap">
                  <Check size={12} strokeWidth={3} />
                </span>
                Get a personalized AI workflow walkthrough
              </li>
              <li className="check-list-item">
                <span className="check-icon-wrap">
                  <Check size={12} strokeWidth={3} />
                </span>
                Find the right automation plan for your business
              </li>
            </ul>

            <img
              src="/assets/contact-agent.webp"
              alt="BEUNOW support specialist ready to help"
              className="contact-illustration"
            />
          </motion.div>

          {/* Right Column: Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08 }}
          >
            <EnquiryForm
              key={presetService || 'contact'}
              heading="Send us a message"
              subheading="Fill in the form and our team will get back to you shortly."
              submitLabel="Send Message"
              defaultService={presetService}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
