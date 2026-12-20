import SmokeWindFooter from './ui/smoke-wind-footer';
import { BRAND } from '../data/siteData';

const FOOTER_COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'AI Chatbots', to: '/products/ai-website-chatbots' },
      { label: 'WhatsApp Automation', to: '/products/whatsapp-business-automation' },
      { label: 'AI Voice Agents', to: '/products/ai-voice-agents' },
      { label: 'Sales Automation', to: '/products/sales-automation' },
      { label: 'Workflow Automation', to: '/products/workflow-automation' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Customer Support', to: '/solutions#customer-support-teams' },
      { label: 'Lead Generation', to: '/solutions#sales-teams' },
      { label: 'Marketing', to: '/solutions#marketing-agencies' },
      { label: 'Business Operations', to: '/solutions#enterprise' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <SmokeWindFooter
      height={680}
      word="BEUNOW"
      heading="Ready to build your AI workforce?"
      cta="Talk to our team."
      email={BRAND.email}
      columns={FOOTER_COLUMNS}
    />
  );
}
