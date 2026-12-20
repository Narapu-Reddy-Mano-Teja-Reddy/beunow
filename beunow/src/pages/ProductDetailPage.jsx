import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Calendar } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import DynamicIcon from '../components/DynamicIcon';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800 }}>Product not found</h1>
          <p style={{ marginTop: 12, color: 'var(--ink-500)' }}>
            We couldn&apos;t locate that AI agent page. Explore all 14 BEUNOW agents below.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft size={16} /> Back to Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);

  return (
    <>
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>

        <div className="container">
          <Link
            to="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--purple-700)',
              marginBottom: 24,
            }}
          >
            <ArrowLeft size={16} /> All AI Products
          </Link>

          <div className="detail-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
                {product.category}
              </span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
                {product.title}
              </h1>
              <p className="hero-subtitle" style={{ maxWidth: 580 }}>
                {product.description}
              </p>

              <div className="product-tags" style={{ marginTop: 20 }}>
                {product.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="hero-cta-row">
                <ShinyButton
                  to={`/book-demo?service=${encodeURIComponent(product.title)}`}
                  size="lg"
                >
                  <Calendar size={17} /> Request Demo
                </ShinyButton>
                <Link
                  to={`/contact?service=${encodeURIComponent(product.title)}`}
                  className="btn btn-secondary btn-lg"
                >
                  Ask Our Team <ArrowRight size={17} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="detail-visual-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <img src={product.illustration} alt={product.title} />
              <div
                style={{
                  marginTop: 18,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 99,
                  background: 'var(--purple-100)',
                  color: 'var(--purple-700)',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <DynamicIcon name={product.icon} size={16} />
                {product.shortTitle}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities & Benefits */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2">
            <div className="card" style={{ padding: 32 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                <span className="solution-icon" style={{ width: 42, height: 42 }}>
                  <Sparkles size={20} />
                </span>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>Key Capabilities</h2>
              </div>
              <ul className="pricing-features">
                {product.capabilities.map((cap) => (
                  <li key={cap}>
                    <CheckCircle2 size={18} color="#7619dc" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="card"
              style={{
                padding: 32,
                background: 'linear-gradient(180deg, #ffffff 0%, #f8f3ff 100%)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 18,
                }}
              >
                <span className="solution-icon" style={{ width: 42, height: 42 }}>
                  <DynamicIcon name="TrendingUp" size={20} />
                </span>
                <h2 style={{ fontSize: 22, fontWeight: 800 }}>Business Benefits</h2>
              </div>
              <ul className="pricing-features">
                {product.benefits.map((ben) => (
                  <li key={ben}>
                    <CheckCircle2 size={18} color="#5100b5" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 26, paddingTop: 20, borderTop: '1px solid var(--ink-150)' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-700)', marginBottom: 10 }}>
                  Ideal for
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {product.idealFor.map((ind) => (
                    <span key={ind} className="tag-pill">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Agents */}
      {related.length > 0 && (
        <section className="section section-lavender">
          <div className="container">
            <div className="section-header" style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 28 }}>Related AI Agents</h2>
            </div>
            <div className="products-grid">
              {related.map((item) => (
                <article key={item.slug} className="product-card">
                  <div className="product-icon-box">
                    <DynamicIcon name={item.icon} size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="product-card-footer">
                    <Link to={`/products/${item.slug}`} className="product-learn-link">
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title={`Ready to launch ${product.shortTitle}?`}
        subtitle="We will tailor this AI agent around your business tools, rules, and customer tone."
        primaryLabel="Request Custom Setup"
        primaryTo={`/contact?service=${encodeURIComponent(product.title)}`}
        secondaryLabel="Book a Demo"
        secondaryTo={`/book-demo?service=${encodeURIComponent(product.title)}`}
      />
    </>
  );
}
