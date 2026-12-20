import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Zap,
  Layers,
  Infinity as InfinityIcon,
  Headphones,
  Target,
  Play,
} from 'lucide-react';
import { BRAND, PRODUCTS, PRODUCT_CATEGORIES, INTEGRATION_LIST } from '../data/siteData';
import {
  PurpleUnderline,
  IntegrationBadge,
} from '../components/BrandMarkups';
import DynamicIcon from '../components/DynamicIcon';
import CTABanner from '../components/CTABanner';
import ShinyButton from '../components/ui/shiny-button';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4 },
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero Section (matching Reference Image 2) */}
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>

        <div className="container">
          <div className="products-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-pill" style={{ marginBottom: 18 }}>
                Product
              </span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.3vw, 56px)' }}>
                BEUNOW{' '}
                <span className="text-gradient underline-swish">
                  AI Agent Platform
                  <PurpleUnderline />
                </span>
              </h1>
              <p className="hero-subtitle">
                A complete suite of 14 AI agents and automations to run your business, handle
                customers, grow sales, and get work done — 24/7.
              </p>

              <div className="hero-cta-row">
                <ShinyButton to="/book-demo" size="lg">
                  Book a Demo <ArrowRight size={17} />
                </ShinyButton>
                <Link to="/contact" className="btn btn-secondary btn-lg">
                  <Headphones size={17} /> Talk to an Expert
                </Link>
              </div>

              <ul className="check-list hero-checks">
                <li className="check-list-item">
                  <Zap size={16} color="#7619dc" /> Custom-configured setup
                </li>
                <li className="check-list-item">
                  <Layers size={16} color="#7619dc" /> No coding needed
                </li>
                <li className="check-list-item">
                  <InfinityIcon size={16} color="#7619dc" /> Designed to work 24/7
                </li>
              </ul>
            </motion.div>

            {/* Right Connected Tools Visual */}
            <motion.div
              className="products-hub-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              {/* Floating App Chips */}
              <div className="floating-app-chip" style={{ top: '6%', left: '22%' }}>
                <IntegrationBadge id="whatsapp" size={30} />
              </div>
              <div className="floating-app-chip" style={{ top: '2%', left: '48%' }}>
                <IntegrationBadge id="slack" size={28} />
              </div>
              <div className="floating-app-chip" style={{ top: '10%', right: '14%' }}>
                <IntegrationBadge id="gmail" size={28} />
              </div>
              <div className="floating-app-chip" style={{ top: '34%', right: '4%' }}>
                <IntegrationBadge id="notion" size={28} />
              </div>
              <div className="floating-app-chip" style={{ top: '58%', right: '12%' }}>
                <IntegrationBadge id="hubspot" size={28} />
              </div>
              <div className="floating-app-chip" style={{ top: '32%', left: '8%' }}>
                <IntegrationBadge id="calendar" size={28} />
              </div>

              <motion.div
                className="floating-hub-badge"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={BRAND.mark} alt="BEUNOW Platform Hub" />
              </motion.div>

              <img
                src="/assets/products-relax.webp"
                alt="Founder relaxing while BEUNOW connects to business tools"
                className="products-hub-person"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Catalog Grid (All 14 Products) */}
      <section className="section section-white">
        <div className="container">
          <motion.div className="section-header" {...fadeUp}>
            <h2>What you can automate with BEUNOW</h2>
            <p>
              Explore our complete catalog of ready-to-tailor AI agents and workflow automations.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="filter-bar" role="tablist" aria-label="Filter AI products">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <motion.article
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="product-card"
              >
                <div className="product-card-head">
                  <div className="product-icon-box">
                    <DynamicIcon name={product.icon} size={26} />
                  </div>
                  <Link
                    to={`/products/${product.slug}`}
                    aria-label={`Open ${product.title}`}
                    style={{ color: 'var(--ink-400)' }}
                  >
                    <ChevronRight size={20} />
                  </Link>
                </div>

                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: 'var(--purple-600)',
                      marginBottom: 4,
                    }}
                  >
                    {product.category}
                  </span>
                  <h3>{product.title}</h3>
                  <p style={{ marginTop: 6 }}>{product.summary}</p>
                </div>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    fontSize: 13,
                    color: 'var(--ink-600)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  {product.capabilities.slice(0, 2).map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>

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
                    className="btn btn-primary btn-sm"
                  >
                    Request Demo
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Band */}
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
              <Link to="/contact?service=Custom+AI+Agents" className="integration-tile integration-tile-more">
                + More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How BEUNOW Works Mini Preview (matching Reference Image 2) */}
      <section className="section section-white">
        <div className="container">
          <motion.div className="section-header" {...fadeUp}>
            <h2>How BEUNOW works</h2>
          </motion.div>

          <motion.div className="three-step-flow" {...fadeUp}>
            <div className="flow-step-card">
              <div className="benefit-strip-icon">
                <Target size={24} />
              </div>
              <div>
                <h3>1. Choose or scope an agent</h3>
                <p>Pick a workflow above or describe a custom task for your business.</p>
              </div>
            </div>

            <div className="flow-arrow" aria-hidden="true">
              <ArrowRight size={22} />
            </div>

            <div className="flow-step-card">
              <div className="benefit-strip-icon">
                <Layers size={24} />
              </div>
              <div>
                <h3>2. Connect your tools</h3>
                <p>Integrate WhatsApp, Gmail, CRM, Calendar, Sheets, or internal APIs.</p>
              </div>
            </div>

            <div className="flow-arrow" aria-hidden="true">
              <ArrowRight size={22} />
            </div>

            <div className="flow-step-card">
              <div className="benefit-strip-icon">
                <Play size={22} />
              </div>
              <div>
                <h3>3. Let it work for you</h3>
                <p>Your agent handles routine tasks, follows up, and keeps you updated 24/7.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
