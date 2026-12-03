import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiShoppingBag,
  FiCreditCard,
  FiRefreshCw,
  FiUser,
  FiShield,
  FiMapPin,
  FiPhoneCall,
  FiMail,
  FiMessageCircle,
  FiClock,
  FiArrowRight,
  FiHelpCircle
} from 'react-icons/fi';
import Meta from '../components/Meta';
import StructuredData from '../components/StructuredData';
import './HelpPage.css';

const SITE = 'https://maa-gayatri-store.vercel.app';
const WA_URL = 'https://wa.me/919006741663';
const TEL_URL = 'tel:+919006741663';

const helpTopics = [
  {
    id: 'orders',
    icon: <FiShoppingBag />,
    title: 'Orders & Availability',
    summary: 'Browsing products, checking stock, and visiting our store in Tribeniganj.',
    links: [
      { label: 'View My Orders & Profile', to: '/profile' },
      { label: 'Browse All Categories', to: '/all-categories' },
      { label: 'Check Today\'s Top Offers', to: '/products/offers' },
    ],
    tips: [
      'Use the search bar at the top to check items, pack sizes, and prices before visiting.',
      'For bulk or festival orders (Pooja samagri, dry fruits, ration), call or WhatsApp +91 90067 41663 to confirm stock.',
      'You can view your saved cart, wishlist, and order history anytime from your profile.',
    ],
  },
  {
    id: 'payments',
    icon: <FiCreditCard />,
    title: 'Payments & Billing',
    summary: 'UPI, Google Pay, Paytm, Debit/Credit cards, and cash billing details.',
    links: [
      { label: 'Payment FAQs', to: '/faq' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
    tips: [
      'We accept Cash, UPI (Google Pay, PhonePe, Paytm), and Visa / MasterCard / RuPay cards.',
      'If an online payment is debited without confirmation, wait 30 minutes and contact us with your transaction reference.',
      'All items are billed fairly with transparent MRP and applicable store discounts.',
    ],
  },
  {
    id: 'returns',
    icon: <FiRefreshCw />,
    title: 'Returns, Cancellations & Refunds',
    summary: 'Eligibility windows, damaged/incorrect items, and order cancellations.',
    links: [
      { label: 'Return & Refund Policy', to: '/return-policy' },
      { label: 'Order Cancellation Policy', to: '/cancellation-policy' },
    ],
    tips: [
      'Groceries and perishables are checked for quality at purchase and are eligible for replacement if damaged, defective, or incorrect.',
      'Report any damaged seal or wrong item within 48 hours with your order details or receipt.',
      'Keep the original packaging intact for any return or exchange verification.',
    ],
  },
  {
    id: 'account',
    icon: <FiUser />,
    title: 'Account & Security',
    summary: 'Sign up, password resets, saved addresses, and privacy protection.',
    links: [
      { label: 'Reset Forgot Password', to: '/forgot-password' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Cookie Policy', to: '/cookie-policy' },
    ],
    tips: [
      'Click Login / Signup in the top menu to create an account or sign in.',
      'Use "Forgot Password" on the login page to receive a password reset link by email.',
      'Manage your saved details or request account help via the Contact Us page.',
    ],
  },
  {
    id: 'food-safety',
    icon: <FiShield />,
    title: 'Product Authenticity & FSSAI Safety',
    summary: '100% original FMCG brands, expiry checks, and food storage standards.',
    links: [
      { label: 'FSSAI Food Safety Standards', to: '/fssai' },
      { label: 'Shop Verified Brands', to: '/brands' },
    ],
    tips: [
      'Every packaged food item is sourced from authorised brand distributors.',
      'Stock is rotated regularly so groceries, masalas, oils, and dry fruits stay fresh and within expiry.',
      'Inspect FSSAI marks, batch numbers, and seals freely at the counter.',
    ],
  },
  {
    id: 'location',
    icon: <FiMapPin />,
    title: 'Store Location & Service Areas',
    summary: 'Directions to NH 376, High School Road, store timings, and nearby localities.',
    links: [
      { label: 'Service Areas & Directions', to: '/service-areas' },
      { label: 'About Our Store', to: '/about' },
    ],
    tips: [
      'Located at NH 376, High School Road, Tribeniganj, Supaul, Bihar – 852139.',
      'Open all 7 days (Monday to Sunday), 8:00 AM to 10:00 PM.',
      'Serving walk-in customers from High School Road, Daparkha, Medhiya, Purani Bank Chowk, Bus Stand, Partapur, Patarghatti & Laharniya.',
    ],
  },
];

const HelpPage = () => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredTopics = normalizedQuery
    ? helpTopics.filter(
        (t) =>
          t.title.toLowerCase().includes(normalizedQuery) ||
          t.summary.toLowerCase().includes(normalizedQuery) ||
          t.tips.some((tip) => tip.toLowerCase().includes(normalizedQuery)) ||
          t.links.some((l) => l.label.toLowerCase().includes(normalizedQuery))
      )
    : helpTopics;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Help Centre', item: `${SITE}/help` },
    ],
  };

  return (
    <>
      <Meta
        title="Help Centre | Maa Gayatri General Store, Tribeniganj"
        description="Get help with orders, payments, returns, account issues, FSSAI food safety, and store directions at Maa Gayatri General Store, Tribeniganj, Supaul, Bihar."
        keywords="help centre Maa Gayatri General Store, customer support Tribeniganj, return policy help, grocery support Supaul"
        canonical={`${SITE}/help`}
      />
      <StructuredData schema={breadcrumbSchema} />

      <div className="help-page">
        <header className="help-hero">
          <div className="container help-hero-inner">
            <span className="help-hero-badge">
              <FiHelpCircle aria-hidden="true" /> Customer Support
            </span>
            <h1>How Can We Help You Today?</h1>
            <p>
              Quick answers, store policies, and direct support from Maa Gayatri General Store,
              NH 376, High School Road, Tribeniganj.
            </p>
            <div className="help-search-box">
              <FiSearch className="help-search-icon" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search help topics (e.g. refund, UPI, password, FSSAI, timings)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search help topics"
              />
            </div>
          </div>
        </header>

        <main className="container help-main">
          {/* Quick Support Channels */}
          <section className="help-quick-strip" aria-label="Direct contact channels">
            <a href={TEL_URL} className="help-channel-card">
              <div className="help-channel-icon phone">
                <FiPhoneCall />
              </div>
              <div>
                <strong>Call Store Support</strong>
                <span>+91 90067 41663</span>
              </div>
            </a>

            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="help-channel-card"
            >
              <div className="help-channel-icon whatsapp">
                <FiMessageCircle />
              </div>
              <div>
                <strong>WhatsApp Inquiry</strong>
                <span>Quick stock &amp; price check</span>
              </div>
            </a>

            <a href="mailto:support@maagayatristore.com" className="help-channel-card">
              <div className="help-channel-icon mail">
                <FiMail />
              </div>
              <div>
                <strong>Email Us</strong>
                <span>support@maagayatristore.com</span>
              </div>
            </a>

            <div className="help-channel-card static">
              <div className="help-channel-icon hours">
                <FiClock />
              </div>
              <div>
                <strong>Store Hours</strong>
                <span>Mon – Sun · 8 AM – 10 PM</span>
              </div>
            </div>
          </section>

          {/* Help Topics Grid */}
          <section className="help-topics-section">
            <div className="help-section-heading">
              <h2>Browse Help Topics</h2>
              <p>Select a category below for step-by-step guidance and policy links.</p>
            </div>

            {filteredTopics.length > 0 ? (
              <div className="help-topics-grid">
                {filteredTopics.map((topic) => (
                  <article key={topic.id} className="help-topic-card">
                    <div className="help-topic-top">
                      <div className="help-topic-icon">{topic.icon}</div>
                      <div>
                        <h3>{topic.title}</h3>
                        <p className="help-topic-summary">{topic.summary}</p>
                      </div>
                    </div>

                    <ul className="help-topic-tips">
                      {topic.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>

                    <div className="help-topic-links">
                      {topic.links.map((item) => (
                        <Link key={item.to} to={item.to} className="help-topic-link">
                          <span>{item.label}</span>
                          <FiArrowRight aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="help-empty-state">
                <h3>No matching help topics found for "{query}"</h3>
                <p>Try another keyword, check our full FAQ page, or send us a message directly.</p>
                <div className="help-empty-actions">
                  <button
                    type="button"
                    className="help-btn-secondary"
                    onClick={() => setQuery('')}
                  >
                    Show All Topics
                  </button>
                  <Link to="/faq" className="help-btn-primary">
                    Visit FAQs
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* Bottom Escalation Banner */}
          <section className="help-cta-banner">
            <div className="help-cta-text">
              <h2>Still Need Assistance?</h2>
              <p>
                Visit us at NH 376, High School Road, Tribeniganj, Supaul, Bihar – 852139,
                or submit your query online and our team will respond promptly.
              </p>
            </div>
            <div className="help-cta-actions">
              <Link to="/contact" className="help-btn-primary">
                Send Support Request
              </Link>
              <Link to="/faq" className="help-btn-outline">
                Browse All FAQs
              </Link>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default HelpPage;
