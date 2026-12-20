import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { PurpleUnderline } from '../components/BrandMarkups';
import CTABanner from '../components/CTABanner';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((i) => i.category)))];

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const matchQ =
      !query.trim() ||
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      <section className="hero-surface">
        <div className="hero-wave-bg" aria-hidden="true">
          <div className="hero-wave-blob-1" />
          <div className="hero-wave-blob-2" />
        </div>
        <div className="container" style={{ textAlign: 'center', maxWidth: 740 }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow-pill" style={{ marginBottom: 16 }}>
              FAQ
            </span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(36px, 4.4vw, 54px)' }}>
              Frequently asked{' '}
              <span className="text-gradient underline-swish">
                questions
                <PurpleUnderline />
              </span>
            </h1>
            <p className="hero-subtitle" style={{ marginInline: 'auto', maxWidth: 580 }}>
              Everything you need to know about BEUNOW AI agents, WhatsApp automation, pricing,
              integrations, and security.
            </p>

            {/* Search bar */}
            <div style={{ position: 'relative', maxWidth: 480, margin: '28px auto 0' }}>
              <Search
                size={18}
                color="#706b80"
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
              <input
                type="search"
                className="form-input"
                placeholder="Search questions (e.g. WhatsApp, pricing, security)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ paddingLeft: 44, borderRadius: 999, boxShadow: 'var(--shadow-sm)' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setOpenIndex(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filtered.length === 0 ? (
              <div className="card" style={{ padding: 28, textAlign: 'center', color: 'var(--ink-500)' }}>
                No matching questions found. Try a different search term or contact our team directly.
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={20}
                        color="#7619dc"
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="faq-answer">{item.a}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <CTABanner
        title="Still have a specific question?"
        subtitle="Reach out to our team directly and we will gladly walk you through your use case."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Book a Demo"
        secondaryTo="/book-demo"
      />
    </>
  );
}
