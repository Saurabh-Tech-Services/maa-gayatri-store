import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiShield,
  FiCheckCircle,
  FiPackage,
  FiCalendar,
  FiThermometer,
  FiAward,
  FiAlertCircle,
  FiPhoneCall,
  FiMapPin
} from 'react-icons/fi';
import Meta from '../components/Meta';
import StructuredData from '../components/StructuredData';
import './FssaiPage.css';

const SITE = 'https://maa-gayatri-store.vercel.app';
const WA_URL = 'https://wa.me/919006741663';
const TEL_URL = 'tel:+919006741663';

const safetyPillars = [
  {
    icon: <FiAward />,
    title: 'Authorised Brand Sourcing',
    desc: 'All packaged groceries, cooking oils, dairy products, spices, and snacks are procured from verified brand distributors with valid FSSAI marks.',
  },
  {
    icon: <FiCalendar />,
    title: 'Regular Expiry & Batch Checks',
    desc: 'We follow First-In, First-Out (FIFO) shelf rotation and routine date inspections so every item you pick is well within its Best Before / Use By window.',
  },
  {
    icon: <FiPackage />,
    title: 'Intact Factory Seals',
    desc: 'Tamper-evident caps, foil seals, and laminated pouches are checked at inward receiving and on display shelves to ensure zero adulteration.',
  },
  {
    icon: <FiThermometer />,
    title: 'Clean, Dry & Cool Storage',
    desc: 'Pulses, flours, spices, and dry fruits are stored off the floor in dry, pest-protected shelving away from direct sunlight and moisture.',
  },
];

const categoryStandards = [
  {
    category: 'Grains, Atta & Pulses',
    details: 'Stored in moisture-resistant, elevated racks to prevent dampness and weevils. Branded packs carry batch dates, net weight, and FSSAI marks.',
  },
  {
    category: 'Edible Oils & Desi Ghee',
    details: 'Mustard oil, refined oil, groundnut oil, and ghee are kept in cool, shaded shelves away from heat sources with intact bottle and tin seals.',
  },
  {
    category: 'Spices & Blended Masalas',
    details: 'Whole and ground spices from brands like Everest, MDH, Tata Sampann, and Catch are stocked in sealed packs to retain aroma and purity.',
  },
  {
    category: 'Dry Fruits, Nuts & Makhana',
    details: 'Almonds, cashews, raisins, walnuts, pistachios, dates, peanuts, and makhana are handled cleanly and packed hygienically to preserve crunch and nutrition.',
  },
  {
    category: 'Packaged Foods & Beverages',
    details: 'Biscuits, noodles, tea, coffee, juices, and health drinks are rotated regularly with clear MRP, manufacturing dates, and vegetarian/non-vegetarian FSSAI symbols.',
  },
  {
    category: 'Clean Separation from Non-Food Items',
    details: 'Household cleaners, detergents, phenyl, and toiletries are shelved strictly in separate aisles away from all edible groceries and pooja consumables.',
  },
];

const FssaiPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'FSSAI Food Safety', item: `${SITE}/fssai` },
    ],
  };

  return (
    <>
      <Meta
        title="FSSAI Food Safety & Quality Assurance | Maa Gayatri General Store"
        description="Learn about food safety, FSSAI compliance, original brand sourcing, expiry checks, and hygienic storage practices at Maa Gayatri General Store, Tribeniganj, Bihar."
        keywords="FSSAI food safety Maa Gayatri General Store, grocery quality Tribeniganj, food safety Supaul Bihar, genuine groceries Tribeniganj"
        canonical={`${SITE}/fssai`}
      />
      <StructuredData schema={breadcrumbSchema} />

      <div className="fssai-page">
        <header className="fssai-hero">
          <div className="container fssai-hero-inner">
            <span className="fssai-hero-badge">
              <FiShield aria-hidden="true" /> Food Safety &amp; Hygiene Commitment
            </span>
            <h1>FSSAI Food Safety &amp; Quality Standards</h1>
            <p>
              Serving families in Tribeniganj &amp; Supaul since 1992 with genuine, hygienically
              stored, FSSAI-compliant groceries and daily food essentials.
            </p>
          </div>
        </header>

        <main className="container fssai-main">
          {/* Overview */}
          <section className="fssai-overview-card">
            <div className="fssai-overview-content">
              <h2>Our Commitment to Safe &amp; Genuine Food</h2>
              <p>
                At <strong>Maa Gayatri General Store</strong>, food safety starts before a product
                ever reaches our shelves. Every packaged food item sold at our store adheres to the
                standards laid down under the <strong>Food Safety and Standards Authority of India (FSSAI)</strong>,
                ensuring proper labelling, manufacturer traceability, and hygienic retail handling.
              </p>
              <p>
                Customers are always welcome to verify the FSSAI logo, licence details printed on
                manufacturer packs, batch numbers, and Best Before dates right at our store counter
                before completing any purchase.
              </p>
            </div>
            <div className="fssai-store-meta">
              <h3>Food Business Operator</h3>
              <ul>
                <li>
                  <strong>Store Name:</strong> Maa Gayatri General Store
                </li>
                <li>
                  <strong>Proprietor:</strong> Shatrudhna Chaudhari
                </li>
                <li>
                  <strong>Address:</strong> NH 376, High School Road, Tribeniganj, Supaul, Bihar – 852139
                </li>
                <li>
                  <strong>Customer Care:</strong> +91 90067 41663
                </li>
                <li>
                  <strong>Store Hours:</strong> Mon – Sun, 8:00 AM – 10:00 PM
                </li>
              </ul>
            </div>
          </section>

          {/* 4 Pillars */}
          <section className="fssai-section">
            <h2 className="fssai-section-title">How We Maintain Food Safety Every Day</h2>
            <p className="fssai-section-subtitle">
              Practical retail hygiene and stock-control measures followed across our store.
            </p>
            <div className="fssai-pillars-grid">
              {safetyPillars.map((pillar, index) => (
                <article key={index} className="fssai-pillar-card">
                  <div className="fssai-pillar-icon">{pillar.icon}</div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Category Standards */}
          <section className="fssai-section">
            <h2 className="fssai-section-title">Category-Wise Handling &amp; Storage</h2>
            <p className="fssai-section-subtitle">
              Dedicated storage conditions tailored to each grocery category we stock.
            </p>
            <div className="fssai-categories-grid">
              {categoryStandards.map((item, idx) => (
                <div key={idx} className="fssai-category-card">
                  <div className="fssai-category-head">
                    <FiCheckCircle className="fssai-check-icon" aria-hidden="true" />
                    <h3>{item.category}</h3>
                  </div>
                  <p>{item.details}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Consumer Verification & Feedback */}
          <section className="fssai-section fssai-consumer-box">
            <div className="fssai-consumer-header">
              <FiAlertCircle className="fssai-alert-icon" aria-hidden="true" />
              <div>
                <h2>What You Can Check &amp; How to Report a Quality Issue</h2>
                <p>
                  Your vigilance helps us keep standards high. Here is what to look for on every
                  packaged food product and how to reach us immediately if anything looks off.
                </p>
              </div>
            </div>

            <div className="fssai-checklist-grid">
              <div className="fssai-checklist-block">
                <h3>Quick Label Check for Customers</h3>
                <ul>
                  <li>Check the green (vegetarian) or brown (non-vegetarian) FSSAI symbol on the pack.</li>
                  <li>Verify the 14-digit manufacturer FSSAI license number printed on packaged foods.</li>
                  <li>Review the manufacturing date, batch number, and Use By / Best Before date.</li>
                  <li>Ensure outer wrappers, jars, and bottle caps are intact and unpunctured.</li>
                </ul>
              </div>
              <div className="fssai-checklist-block">
                <h3>Immediate Replacement Guarantee</h3>
                <ul>
                  <li>If you ever notice a broken seal, stale pack, or incorrect food item, contact us within 48 hours.</li>
                  <li>Bring the item with its original pack to our counter for immediate replacement or refund.</li>
                  <li>You may also verify food safety advisories anytime on the official FSSAI portal (foscos.fssai.gov.in).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Footer CTA */}
          <section className="fssai-cta">
            <h2>Have a Quality or Product Question?</h2>
            <p>
              Speak directly with our store team or visit us at NH 376, High School Road, Tribeniganj.
            </p>
            <div className="fssai-cta-actions">
              <a href={TEL_URL} className="fssai-btn primary">
                <FiPhoneCall aria-hidden="true" /> Call +91 90067 41663
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="fssai-btn whatsapp"
              >
                WhatsApp Support
              </a>
              <Link to="/help" className="fssai-btn outline">
                Visit Help Centre
              </Link>
              <Link to="/service-areas" className="fssai-btn outline">
                <FiMapPin aria-hidden="true" /> Store Directions
              </Link>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default FssaiPage;
