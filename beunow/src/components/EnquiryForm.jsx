import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, AlertCircle, Calendar, MessageCircle, RotateCcw } from 'lucide-react';
import { BRAND, SERVICE_OPTIONS } from '../data/siteData';
import ShinyButton from './ui/shiny-button';

const SPARKLES = [
  { x: -58, y: -38, size: 9, color: '#a267ff', delay: 0.12 },
  { x: 56, y: -42, size: 10, color: '#7619dc', delay: 0.16 },
  { x: -72, y: 6, size: 7, color: '#c9a7ff', delay: 0.2 },
  { x: 74, y: 10, size: 8, color: '#8b31f5', delay: 0.14 },
  { x: -44, y: 48, size: 8, color: '#22c55e', delay: 0.22 },
  { x: 48, y: 46, size: 9, color: '#a267ff', delay: 0.18 },
  { x: 0, y: -62, size: 8, color: '#f59e0b', delay: 0.1 },
  { x: 16, y: 62, size: 6, color: '#c9a7ff', delay: 0.24 },
];

function ThankYouAnimation({ firstName, isDemo, onReset }) {
  return (
    <motion.div
      key="thankyou"
      className="thankyou-panel"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -12 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
    >
      <div className="thankyou-badge-wrap">
        <motion.span
          className="thankyou-pulse-ring"
          initial={{ scale: 0.6, opacity: 0.8 }}
          animate={{ scale: 1.9, opacity: 0 }}
          transition={{ duration: 1.15, ease: 'easeOut', repeat: 1 }}
        />

        {SPARKLES.map((sp, idx) => (
          <motion.span
            key={idx}
            className="thankyou-sparkle"
            style={{ width: sp.size, height: sp.size, background: sp.color }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{ x: sp.x, y: sp.y, scale: [0, 1.25, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.95, delay: sp.delay, ease: 'easeOut' }}
            aria-hidden="true"
          />
        ))}

        <motion.div
          className="thankyou-circle"
          initial={{ scale: 0.3, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <svg width="46" height="46" viewBox="0 0 52 52" fill="none" aria-hidden="true">
            <motion.path
              d="M14 27L22.5 35.5L39 18"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
            />
          </svg>
        </motion.div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.38 }}
        className="thankyou-title"
      >
        Thank you{firstName ? `, ${firstName}` : ''}!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.38 }}
        className="thankyou-desc"
      >
        {isDemo
          ? 'Your demo request has been sent to our team. We will reach out shortly to confirm your slot.'
          : 'Your enquiry has been sent to our team. We will get back to you very shortly.'}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42, duration: 0.38 }}
        className="thankyou-actions"
      >
        <button type="button" className="btn btn-primary" onClick={onReset}>
          <RotateCcw size={16} /> Send Another Message
        </button>
        <a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          <MessageCircle size={16} color="#25d366" /> Chat on WhatsApp
        </a>
      </motion.div>
    </motion.div>
  );
}

/**
 * Sends every Contact & Book-a-Demo submission to `tenspickofficial@gmail.com`.
 * - If `VITE_ENQUIRY_API_URL` is set (e.g. your own Google Apps Script /exec URL
 *   or Node/Vercel API), it POSTs directly there. For Google Apps Script URLs it
 *   uses `text/plain` to avoid browser CORS preflight blocks.
 * - Otherwise it falls back to FormSubmit AJAX with a strict 10s timeout so the
 *   button never hangs on "Preparing request...".
 */
async function submitEnquiry(payload) {
  const customEndpoint = import.meta.env.VITE_ENQUIRY_API_URL;
  const endpoint = customEndpoint || BRAND.formEndpoint;
  const isAppsScript = Boolean(customEndpoint && customEndpoint.includes('script.google.com'));

  const body = customEndpoint
    ? payload
    : {
        _subject: `[BEUNOW ${payload.type === 'demo-request' ? 'Demo Request' : 'Enquiry'}] ${payload.service || 'AI Workforce'} — ${payload.fullName}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: payload.email,
        'Form Type': payload.type === 'demo-request' ? 'Book a Demo' : 'Contact Enquiry',
        'Full Name': payload.fullName,
        'Business / Company': payload.company || 'N/A',
        Email: payload.email,
        Phone: payload.phone,
        'Service Interested In': payload.service,
        ...(payload.preferredTime ? { 'Preferred Demo Window': payload.preferredTime } : {}),
        Message: payload.message || 'N/A',
        'Submitted At': payload.submittedAt,
      };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: isAppsScript
        ? { 'Content-Type': 'text/plain;charset=utf-8' }
        : {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === 'false' || data.success === false) {
      return {
        delivered: false,
        reason:
          typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'The mail server did not confirm delivery.',
        draftMailto: buildMailtoLink(payload),
        whatsappUrl: buildWhatsAppLink(payload),
      };
    }
    return { delivered: true };
  } catch (err) {
    const timedOut = err && err.name === 'AbortError';
    return {
      delivered: false,
      reason: timedOut
        ? 'The mail server took too long to respond (request timed out after 10 seconds).'
        : 'Could not reach the mail service from this browser or network.',
      draftMailto: buildMailtoLink(payload),
      whatsappUrl: buildWhatsAppLink(payload),
    };
  } finally {
    clearTimeout(timer);
  }
}

function buildPlainTextSummary(payload) {
  return (
    `Full Name: ${payload.fullName}\n` +
    `Business / Company: ${payload.company || 'N/A'}\n` +
    `Email: ${payload.email}\n` +
    `Phone: ${payload.phone}\n` +
    `Service Interested In: ${payload.service}\n` +
    (payload.preferredTime ? `Preferred Demo Window: ${payload.preferredTime}\n` : '') +
    `\nMessage:\n${payload.message || 'Please share more details about BEUNOW AI agents.'}`
  );
}

function buildMailtoLink(payload) {
  const subject = encodeURIComponent(
    `[BEUNOW Enquiry] ${payload.service || 'AI Workforce'} — ${payload.fullName}`
  );
  const body = encodeURIComponent(buildPlainTextSummary(payload));
  return `mailto:${BRAND.formRecipientEmail}?subject=${subject}&body=${body}`;
}

function buildWhatsAppLink(payload) {
  const text = encodeURIComponent(
    `Hi BEUNOW Team, I just submitted an enquiry:\n\n${buildPlainTextSummary(payload)}`
  );
  return `https://wa.me/917330863893?text=${text}`;
}

export default function EnquiryForm({
  heading = 'Send us a message',
  subheading = 'Fill in the form and our team will get back to you shortly.',
  submitLabel = 'Send Message',
  defaultService = '',
  isDemo = false,
}) {
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: defaultService || '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [wavingOut, setWavingOut] = useState(false);
  const [thankYouName, setThankYouName] = useState(null);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message, mailto? }

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone number.';
    } else if (form.phone.replace(/[^\d]/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.service) {
      next.service = 'Please select a service or topic.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitEnquiry({
        ...form,
        type: isDemo ? 'demo-request' : 'contact-enquiry',
        submittedAt: new Date().toISOString(),
      });

      if (result.delivered) {
        const firstName = form.fullName.trim().split(/\s+/)[0] || '';
        // Wave off the filled form fields smoothly before revealing Thank You card
        setWavingOut(true);
        await new Promise((resolve) => setTimeout(resolve, 440));
        setThankYouName(firstName);
        setWavingOut(false);
        setForm({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          service: defaultService || '',
          preferredTime: '',
          message: '',
        });
      } else {
        setStatus({
          type: 'error',
          message: `${result.reason || 'We could not submit automatically right now.'} Send it in one click below:`,
          mailto: result.draftMailto,
          whatsappUrl: result.whatsappUrl,
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong. Please email us directly at ' + BRAND.email,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldWaveAnim = (idx) =>
    wavingOut
      ? {
          opacity: 0,
          x: 42,
          y: -18,
          rotate: -1.5,
          scale: 0.96,
          transition: { duration: 0.32, delay: idx * 0.045, ease: [0.4, 0, 1, 1] },
        }
      : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 };

  const handleReset = () => {
    setThankYouName(null);
    setStatus(null);
    setErrors({});
  };

  return (
    <div className="form-card" style={{ overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        {thankYouName !== null ? (
          <ThankYouAnimation
            firstName={thankYouName}
            isDemo={isDemo}
            onReset={handleReset}
          />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ duration: 0.28 }}
          >
            <h2>{heading}</h2>
            <p>{subheading}</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <motion.div className="form-field" animate={fieldWaveAnim(0)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-fullName`} className="form-label">
                    Full Name <span className="form-req">*</span>
                  </label>
                  <input
                    id={`${isDemo ? 'demo' : 'contact'}-fullName`}
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'invalid' : ''}`}
                    placeholder="Enter your name"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </motion.div>

                <motion.div className="form-field" animate={fieldWaveAnim(1)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-company`} className="form-label">
                    Business / Company
                  </label>
                  <input
                    id={`${isDemo ? 'demo' : 'contact'}-company`}
                    name="company"
                    type="text"
                    className="form-input"
                    placeholder="Enter company name"
                    value={form.company}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </motion.div>

                <motion.div className="form-field" animate={fieldWaveAnim(2)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-email`} className="form-label">
                    Email <span className="form-req">*</span>
                  </label>
                  <input
                    id={`${isDemo ? 'demo' : 'contact'}-email`}
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'invalid' : ''}`}
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </motion.div>

                <motion.div className="form-field" animate={fieldWaveAnim(3)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-phone`} className="form-label">
                    Phone <span className="form-req">*</span>
                  </label>
                  <input
                    id={`${isDemo ? 'demo' : 'contact'}-phone`}
                    name="phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'invalid' : ''}`}
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </motion.div>

                <motion.div className="form-field full" animate={fieldWaveAnim(4)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-service`} className="form-label">
                    {isDemo ? 'AI Agent / Service Interested In' : 'How can we help you?'}{' '}
                    <span className="form-req">*</span>
                  </label>
                  <select
                    id={`${isDemo ? 'demo' : 'contact'}-service`}
                    name="service"
                    className={`form-select ${errors.service ? 'invalid' : ''}`}
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="">Select an option</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && <span className="form-error">{errors.service}</span>}
                </motion.div>

                {isDemo && (
                  <motion.div className="form-field full" animate={fieldWaveAnim(5)}>
                    <label htmlFor="demo-preferredTime" className="form-label">
                      Preferred Demo Window (IST)
                    </label>
                    <select
                      id="demo-preferredTime"
                      name="preferredTime"
                      className="form-select"
                      value={form.preferredTime}
                      onChange={handleChange}
                    >
                      <option value="">Anytime during business hours</option>
                      <option value="Morning (10:00 AM - 1:00 PM IST)">
                        Morning (10:00 AM – 1:00 PM IST)
                      </option>
                      <option value="Afternoon (1:00 PM - 4:00 PM IST)">
                        Afternoon (1:00 PM – 4:00 PM IST)
                      </option>
                      <option value="Evening (4:00 PM - 7:00 PM IST)">
                        Evening (4:00 PM – 7:00 PM IST)
                      </option>
                    </select>
                  </motion.div>
                )}

                <motion.div className="form-field full" animate={fieldWaveAnim(6)}>
                  <label htmlFor={`${isDemo ? 'demo' : 'contact'}-message`} className="form-label">
                    Message
                  </label>
                  <textarea
                    id={`${isDemo ? 'demo' : 'contact'}-message`}
                    name="message"
                    className="form-textarea"
                    placeholder={
                      isDemo
                        ? 'Share the workflow or channel you want to automate (e.g., WhatsApp leads, support chat, booking)...'
                        : 'Tell us about your requirements, use case, or any questions...'
                    }
                    value={form.message}
                    onChange={handleChange}
                  />
                </motion.div>
              </div>

              <motion.div animate={fieldWaveAnim(7)}>
                <ShinyButton
                  type="submit"
                  size="lg"
                  fullWidth
                  style={{ marginTop: 22 }}
                  disabled={submitting || wavingOut}
                >
                  {submitting || wavingOut ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      {wavingOut ? 'Submitted!' : 'Sending request...'}
                    </>
                  ) : (
                    <>
                      {isDemo ? <Calendar size={17} /> : <Send size={17} />}
                      {submitLabel}
                    </>
                  )}
                </ShinyButton>
              </motion.div>

              {status && (
                <div className={`form-status ${status.type}`} role="status">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <p>{status.message}</p>
                    {status.mailto && (
                      <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        <a href={status.mailto} className="btn btn-primary btn-sm">
                          Send via Email App
                        </a>
                        {status.whatsappUrl && (
                          <a
                            href={status.whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            Send via WhatsApp
                          </a>
                        )}
                        <a href={BRAND.phoneHref} className="btn btn-secondary btn-sm">
                          Call {BRAND.phoneDisplay}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
