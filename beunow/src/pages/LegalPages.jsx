import { BRAND } from '../data/siteData';

function LegalShell({ badge, title, updated, children }) {
  return (
    <section className="hero-surface" style={{ paddingBottom: 80 }}>
      <div className="hero-wave-bg" aria-hidden="true">
        <div className="hero-wave-blob-1" />
        <div className="hero-wave-blob-2" />
      </div>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 34 }}>
          <span className="eyebrow-pill" style={{ marginBottom: 14 }}>
            {badge}
          </span>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800 }}>{title}</h1>
          <p style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-500)' }}>
            Last updated: {updated}
          </p>
        </div>

        <article className="legal-card">{children}</article>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell badge="Legal" title="Privacy Policy" updated="December 2026">
      <p>
        <strong>{BRAND.name}</strong> (operated by <strong>{BRAND.parentCompany}</strong>,{' '}
        <a href={BRAND.website} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.website}
        </a>
        ) respects your privacy and is committed to protecting the information you share with us.
      </p>

      <h2>1. Information We Collect</h2>
      <p>When you contact us or request a demo, we may collect:</p>
      <ul>
        <li>Full name, business or company name, email address, and phone number.</li>
        <li>Service preferences, workflow requirements, and messages you voluntarily provide.</li>
        <li>Standard technical data such as browser type and device viewport for performance.</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To respond to enquiries, schedule demos, and prepare tailored automation proposals.</li>
        <li>To design, integrate, test, and maintain AI agent services requested by you.</li>
        <li>To communicate important service updates and improve platform reliability.</li>
      </ul>

      <h2>3. Data Sharing &amp; Security</h2>
      <p>
        We do not sell your personal information. Data shared during an AI automation engagement is
        used strictly to operate the agreed workflows and integrations using appropriate access
        controls and safeguards.
      </p>

      <h2>4. Third-Party Integrations</h2>
      <p>
        When you ask us to connect third-party services (such as WhatsApp Business, Gmail, Google
        Calendar, Slack, Notion, HubSpot, or Salesforce), those platforms also process data under
        their respective privacy policies.
      </p>

      <h2>5. Contact Us</h2>
      <p>
        For privacy requests or questions, email us at{' '}
        <a href={BRAND.emailHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.email}
        </a>{' '}
        or call{' '}
        <a href={BRAND.phoneHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.phoneDisplay}
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell badge="Legal" title="Terms & Conditions" updated="December 2026">
      <p>
        These Terms &amp; Conditions govern your use of the {BRAND.name} website (
        {BRAND.website}) and AI Agent as a Service engagements delivered by {BRAND.parentCompany}.
      </p>

      <h2>1. Scope of Services</h2>
      <p>
        BEUNOW provides custom-configured AI agents, workflow automations, and integration services
        based on mutually agreed written proposals or Statements of Work. Website previews and
        illustrative examples do not constitute an active service deployment until formally onboarded
        and verified.
      </p>

      <h2>2. Client Responsibilities</h2>
      <ul>
        <li>Provide accurate business information, approved knowledge documents, and tool access.</li>
        <li>Review agent behavior during staging tests prior to live customer deployment.</li>
        <li>Ensure use of messaging channels (such as WhatsApp) complies with applicable opt-in rules.</li>
      </ul>

      <h2>3. AI Outputs &amp; Human Oversight</h2>
      <p>
        We design guardrails and escalation workflows to promote accurate, on-brand responses.
        Clients remain responsible for reviewing high-impact business decisions, pricing commitments,
        or regulated communications supported by AI agents.
      </p>

      <h2>4. Intellectual Property</h2>
      <p>
        All BEUNOW branding, website designs, reusable frameworks, and underlying platform assets
        remain the property of {BRAND.parentCompany}. Client-owned business data remains the
        property of the client.
      </p>

      <h2>5. Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, {BRAND.parentCompany} is not liable for indirect,
        incidental, or consequential damages arising from third-party API outages or unauthorized
        misuse of connected accounts.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions regarding these terms may be sent to{' '}
        <a href={BRAND.emailHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.email}
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function RefundPolicyPage() {
  return (
    <LegalShell badge="Legal" title="Refund Policy" updated="December 2026">
      <p>
        Because {BRAND.name} engagements involve custom discovery, architecture, configuration, and
        integration work by {BRAND.parentCompany}, refund terms are transparent and defined in each
        project proposal before billing begins.
      </p>

      <h2>1. Custom Setup &amp; Implementation Fees</h2>
      <p>
        Once discovery, agent architecture, or integration work has commenced, setup fees cover
        engineering time already delivered and are generally non-refundable. If a project is paused
        or canceled before work starts, please contact us promptly to review eligibility.
      </p>

      <h2>2. Ongoing Retainers / Subscriptions</h2>
      <p>
        Recurring management or hosting engagements may be canceled prior to the next billing cycle
        by notifying us in writing at{' '}
        <a href={BRAND.emailHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.email}
        </a>
        . Services remain active through the end of the already-paid period.
      </p>

      <h2>3. Billing Issues &amp; Resolution</h2>
      <p>
        If you notice a duplicate charge or billing discrepancy, reach out within 7 business days
        via{' '}
        <a href={BRAND.emailHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.email}
        </a>{' '}
        or{' '}
        <a href={BRAND.phoneHref} style={{ color: 'var(--purple-600)', fontWeight: 600 }}>
          {BRAND.phoneDisplay}
        </a>{' '}
        and our team will review and resolve it promptly.
      </p>
    </LegalShell>
  );
}
