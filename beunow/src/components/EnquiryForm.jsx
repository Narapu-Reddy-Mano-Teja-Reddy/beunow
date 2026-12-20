import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { BRAND, SERVICE_OPTIONS } from '../data/siteData';
import ShinyButton from './ui/shiny-button';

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
        setStatus({
          type: 'success',
          message:
            'Thank you! Your request has been sent to our team. We will get back to you shortly.',
        });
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

  return (
    <div className="form-card">
      <h2>{heading}</h2>
      <p>{subheading}</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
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
          </div>

          <div className="form-field">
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
          </div>

          <div className="form-field">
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
          </div>

          <div className="form-field">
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
          </div>

          <div className="form-field full">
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
          </div>

          {isDemo && (
            <div className="form-field full">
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
            </div>
          )}

          <div className="form-field full">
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
          </div>
        </div>

        <ShinyButton
          type="submit"
          size="lg"
          fullWidth
          style={{ marginTop: 22 }}
          disabled={submitting}
        >
          {submitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Preparing request...
            </>
          ) : (
            <>
              {isDemo ? <Calendar size={17} /> : <Send size={17} />}
              {submitLabel}
            </>
          )}
        </ShinyButton>

        {status && (
          <div className={`form-status ${status.type}`} role="status">
            {status.type === 'success' ? (
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            )}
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
    </div>
  );
}
