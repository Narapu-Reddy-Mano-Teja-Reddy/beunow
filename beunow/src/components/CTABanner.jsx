import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import ShinyButton from './ui/shiny-button';

export default function CTABanner({
  title = 'Turn your work into autonomous workflows',
  subtitle = 'From customer conversations to business operations — BEUNOW agents handle it all.',
  primaryLabel = 'Build Your AI Workforce',
  primaryTo = '/contact',
  secondaryLabel = 'Book a Demo',
  secondaryTo = '/book-demo',
}) {
  return (
    <section className="section-sm">
      <div className="container">
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <img
            src="/assets/cta-excited.webp"
            alt="Happy business owner running autonomous AI agents on BEUNOW"
            className="cta-banner-art"
            loading="lazy"
          />
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
            <div className="cta-banner-actions">
              <ShinyButton to={primaryTo} size="lg">
                {primaryLabel} <ArrowRight size={17} />
              </ShinyButton>
              <Link to={secondaryTo} className="btn btn-secondary btn-lg">
                <Calendar size={17} /> {secondaryLabel}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
