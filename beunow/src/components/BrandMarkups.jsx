// Crisp brand accent SVG flourishes & integration logo tiles matching reference designs

export function PurpleUnderline({ className = 'underline-swish-svg' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 13.5C58 3.5 142 2.5 216 11"
        stroke="url(#beunow-underline-grad)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="beunow-underline-grad" x1="4" y1="10" x2="216" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9B4DFF" />
          <stop offset="0.55" stopColor="#7619DC" />
          <stop offset="1" stopColor="#5100B5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PurpleCircle({ className = 'circle-highlight-svg' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 380 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M22 24 C86 3, 272 2, 352 24 C382 33, 381 62, 344 72 C276 88, 72 86, 20 68 C-6 58, -4 34, 34 18 C74 4, 152 4, 210 7"
        stroke="url(#beunow-circle-grad)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="beunow-circle-grad" x1="8" y1="43" x2="372" y2="43" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A267FF" />
          <stop offset="0.52" stopColor="#7619DC" />
          <stop offset="1" stopColor="#5100B5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HeroSparkles() {
  return (
    <svg
      className="hero-sparkles"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M8 14L19 5" stroke="#5100B5" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M12 20L29 17" stroke="#7619DC" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M10 26L22 31" stroke="#8B31F5" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function IntegrationBadge({ id, size = 28 }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="WhatsApp">
          <circle cx="16" cy="16" r="14" fill="#25D366" />
          <path
            d="M16 7.5a8.4 8.4 0 0 0-7.2 12.7L7.5 24.5l4.4-1.2A8.4 8.4 0 1 0 16 7.5Zm4.8 11.8c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1a14 14 0 0 1-5.6-4.9c-.4-.6-1-1.6-1-2.5 0-1 .5-1.5.7-1.7.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.5-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.8 2.1 1.2 1 2.2 1.3 2.5 1.5.3.1.5.1.7-.1l.8-.9c.2-.3.4-.2.6-.1l1.8.8c.2.1.4.2.4.3.1.2.1.6-.1 1.1Z"
            fill="#fff"
          />
        </svg>
      );
    case 'gmail':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Gmail">
          <rect x="3" y="6" width="26" height="20" rx="3" fill="#fff" stroke="#E5E7EB" />
          <path d="M4.5 9.5L16 17.8L27.5 9.5" stroke="#EA4335" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 10v14" stroke="#4285F4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M27 10v14" stroke="#34A853" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M27 10l-4.5 3.3" stroke="#FBBC05" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'slack':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Slack">
          <rect x="13" y="4" width="4.5" height="10" rx="2.25" fill="#2EB67D" />
          <circle cx="9" cy="11.75" r="2.25" fill="#36C5F0" />
          <rect x="4" y="14.5" width="10" height="4.5" rx="2.25" fill="#36C5F0" />
          <circle cx="20.25" cy="9" r="2.25" fill="#2EB67D" />
          <rect x="14.5" y="18" width="4.5" height="10" rx="2.25" fill="#E01E5A" />
          <circle cx="23" cy="20.25" r="2.25" fill="#ECB22E" />
          <rect x="18" y="13" width="10" height="4.5" rx="2.25" fill="#ECB22E" />
          <circle cx="11.75" cy="23" r="2.25" fill="#E01E5A" />
        </svg>
      );
    case 'notion':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Notion">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#fff" stroke="#17132B" strokeWidth="2.2" />
          <path d="M11 22V10h2.6l6.2 8.2V10H22v12h-2.5l-6.3-8.4V22H11Z" fill="#17132B" />
        </svg>
      );
    case 'hubspot':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="HubSpot">
          <circle cx="19" cy="15.5" r="5" stroke="#FF7A59" strokeWidth="3" />
          <path d="M19 6v4.5M10.5 11.5l4.2 2M14.5 19l-5 4.2" stroke="#FF7A59" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="19" cy="5.5" r="2.3" fill="#FF7A59" />
          <circle cx="9.2" cy="10.8" r="2.3" fill="#FF7A59" />
          <circle cx="8.2" cy="24" r="2.8" fill="#FF7A59" />
        </svg>
      );
    case 'salesforce':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Salesforce">
          <path
            d="M11.5 23h10.2a4.3 4.3 0 0 0 .8-8.5 5.4 5.4 0 0 0-9.9-2.1 4.2 4.2 0 0 0-5.1 4.1c0 .2 0 .4.1.6A3.7 3.7 0 0 0 11.5 23Z"
            fill="#00A1E0"
          />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Google Calendar">
          <rect x="4" y="5" width="24" height="22" rx="4" fill="#fff" stroke="#4285F4" strokeWidth="2" />
          <path d="M4 11h24" stroke="#4285F4" strokeWidth="2" />
          <rect x="4" y="5" width="24" height="6" rx="3" fill="#4285F4" />
          <text x="16" y="22.5" textAnchor="middle" fill="#17132B" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            31
          </text>
        </svg>
      );
    default:
      return null;
  }
}
