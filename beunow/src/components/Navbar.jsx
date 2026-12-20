import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, PRODUCTS, SOLUTIONS } from '../data/siteData';
import DynamicIcon from './DynamicIcon';
import ShinyButton from './ui/shiny-button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState('');
  const location = useLocation();
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = (name) => {
    cancelClose();
    setOpenMenu(name);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 240);
  };

  useEffect(() => {
    return () => cancelClose();
  }, []);

  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    if (openMenu !== null) setOpenMenu(null);
    if (mobileOpen) setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const featuredProducts = PRODUCTS.slice(0, 6);
  const featuredSolutions = SOLUTIONS.slice(0, 6);

  const isProductActive = location.pathname.startsWith('/products');
  const isSolutionsActive = location.pathname.startsWith('/solutions');

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <div className="container navbar-inner">
        {/* BEUNOW Logo */}
        <Link to="/" className="brand-link" aria-label="BEUNOW Home">
          <img src={BRAND.logo} alt="BEUNOW" className="brand-logo-img" />
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-links" aria-label="Primary navigation">
          {/* Product Dropdown */}
          <div
            className="nav-item"
            onMouseEnter={() => openDropdown('product')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className={`nav-link-shiny ${isProductActive ? 'active' : ''}`}
              aria-expanded={openMenu === 'product'}
              onClick={() => (openMenu === 'product' ? setOpenMenu(null) : openDropdown('product'))}
            >
              Product <ChevronDown size={14} />
            </button>

            <AnimatePresence>
              {openMenu === 'product' && (
                <motion.div
                  initial={{ opacity: 0, y: 6, x: '-50%' }}
                  animate={{ opacity: 1, y: 0, x: '-50%' }}
                  exit={{ opacity: 0, y: 4, x: '-50%' }}
                  transition={{ duration: 0.16 }}
                  className="nav-dropdown"
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  <div className="nav-dropdown-grid">
                    {featuredProducts.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/products/${item.slug}`}
                        className="dropdown-link"
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className="dropdown-icon">
                          <DynamicIcon name={item.icon} size={17} />
                        </span>
                        <span>
                          <span className="dropdown-title">{item.shortTitle}</span>
                          <span className="dropdown-desc" style={{ display: 'block' }}>
                            {item.tags.slice(0, 2).join(' · ')}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="dropdown-footer">
                    <span style={{ color: 'var(--ink-500)', fontSize: 12.5 }}>
                      14 specialized AI agents & automations
                    </span>
                    <Link to="/products" onClick={() => setOpenMenu(null)}>
                      View all products <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions Dropdown */}
          <div
            className="nav-item"
            onMouseEnter={() => openDropdown('solutions')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className={`nav-link-shiny ${isSolutionsActive ? 'active' : ''}`}
              aria-expanded={openMenu === 'solutions'}
              onClick={() =>
                openMenu === 'solutions' ? setOpenMenu(null) : openDropdown('solutions')
              }
            >
              Solutions <ChevronDown size={14} />
            </button>

            <AnimatePresence>
              {openMenu === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 6, x: '-50%' }}
                  animate={{ opacity: 1, y: 0, x: '-50%' }}
                  exit={{ opacity: 0, y: 4, x: '-50%' }}
                  transition={{ duration: 0.16 }}
                  className="nav-dropdown nav-dropdown-sm"
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  <div className="nav-dropdown-grid">
                    {featuredSolutions.map((sol) => (
                      <Link
                        key={sol.id}
                        to={`/solutions#${sol.id}`}
                        className="dropdown-link"
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className="dropdown-icon">
                          <DynamicIcon name={sol.icon} size={17} />
                        </span>
                        <span>
                          <span className="dropdown-title">{sol.title}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="dropdown-footer">
                    <span style={{ color: 'var(--ink-500)', fontSize: 12.5 }}>
                      Tailored by industry & team
                    </span>
                    <Link to="/solutions" onClick={() => setOpenMenu(null)}>
                      All solutions <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/how-it-works"
            className={({ isActive }) => `nav-link-shiny ${isActive ? 'active' : ''}`}
          >
            How It Works
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) => `nav-link-shiny ${isActive ? 'active' : ''}`}
          >
            Pricing
          </NavLink>
        </nav>

        {/* Right Action */}
        <div className="nav-actions">
          <ShinyButton to="/contact" size="sm">
            Talk to Sales <ArrowRight size={15} />
          </ShinyButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="mobile-drawer"
          >
            <div className="mobile-nav-group">
              <NavLink to="/" className="mobile-nav-link" end>
                Home <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/products" className="mobile-nav-link">
                Products (14 AI Agents) <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/solutions" className="mobile-nav-link">
                Solutions <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/how-it-works" className="mobile-nav-link">
                How It Works <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/pricing" className="mobile-nav-link">
                Pricing <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/about" className="mobile-nav-link">
                About Us <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/faq" className="mobile-nav-link">
                FAQ <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/contact" className="mobile-nav-link">
                Contact <ArrowRight size={16} />
              </NavLink>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <ShinyButton to="/contact" size="lg" fullWidth>
                Talk to Sales <ArrowRight size={16} />
              </ShinyButton>
            </div>

            <div
              style={{
                marginTop: 28,
                paddingTop: 18,
                borderTop: '1px solid var(--ink-150)',
                fontSize: 13.5,
                color: 'var(--ink-500)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <a href={BRAND.phoneHref} style={{ fontWeight: 600, color: 'var(--ink-800)' }}>
                {BRAND.phoneDisplay}
              </a>
              <a href={BRAND.emailHref} style={{ fontWeight: 600, color: 'var(--purple-600)' }}>
                {BRAND.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
