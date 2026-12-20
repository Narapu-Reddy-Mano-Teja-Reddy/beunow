import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import { SOLUTIONS, PRODUCTS } from '../data/siteData';
import DynamicIcon from '../components/DynamicIcon';
import { PurpleUnderline } from '../components/BrandMarkups';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

export default function SolutionsPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [hash]);

  const getProductTitle = (slug) =>
    PRODUCTS.find((p) => p.slug === slug)?.shortTitle || slug;

  return (
    <>
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>
        <div className="container" style={{ textAlign: 'center', maxWidth: 780 }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow-pill" style={{ marginBottom: 16 }}>
              Solutions
            </span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)' }}>
              AI automation built for{' '}
              <span className="text-gradient underline-swish">
                your industry
                <PurpleUnderline />
              </span>
            </h1>
            <p className="hero-subtitle" style={{ marginInline: 'auto', maxWidth: 620 }}>
              Every industry handles inquiries, bookings, follow-ups, and operations differently.
              Explore how BEUNOW tailors AI agents to real workflows across 9 sectors and teams.
            </p>
            <div className="hero-cta-row" style={{ justifyContent: 'center' }}>
              <ShinyButton to="/book-demo" size="lg">
                <Calendar size={17} /> Book a Solution Call
              </ShinyButton>
              <Link to="/products" className="btn btn-secondary btn-lg">
                Browse 14 AI Agents <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-3">
            {SOLUTIONS.map((sol, idx) => (
              <motion.article
                key={sol.id}
                id={sol.id}
                className="card card-interactive solution-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                style={{ scrollMarginTop: 110 }}
              >
                <div className="solution-icon">
                  <DynamicIcon name={sol.icon} size={25} />
                </div>

                <div>
                  <h2 style={{ fontSize: 21, fontWeight: 800 }}>{sol.title}</h2>
                  <p
                    style={{
                      marginTop: 6,
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: 'var(--purple-600)',
                    }}
                  >
                    {sol.tagline}
                  </p>
                </div>

                <p style={{ fontSize: 14.5, color: 'var(--ink-500)', lineHeight: 1.58 }}>
                  {sol.description}
                </p>

                <ul className="pricing-features" style={{ gap: 8 }}>
                  {sol.workflows.map((wf) => (
                    <li key={wf} style={{ fontSize: 13.5 }}>
                      <CheckCircle2
                        size={16}
                        color="#7619dc"
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <span>{wf}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--ink-100)' }}>
                  <div
                    style={{
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: 'var(--ink-400)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      marginBottom: 8,
                    }}
                  >
                    Recommended Agents
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {sol.recommendedProducts.map((slug) => (
                      <Link
                        key={slug}
                        to={`/products/${slug}`}
                        className="tag-pill"
                        style={{ transition: 'background 0.15s' }}
                      >
                        {getProductTitle(slug)}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Don’t see your exact workflow listed?"
        subtitle="We design custom AI agents around your unique operations, tools, and approval rules."
        primaryLabel="Discuss a Custom Solution"
        primaryTo="/contact?service=Custom+AI+Agents"
        secondaryLabel="Book a Demo"
        secondaryTo="/book-demo"
      />
    </>
  );
}
