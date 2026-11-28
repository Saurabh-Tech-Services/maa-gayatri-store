import React from 'react';
import { Link } from 'react-router-dom';
import Meta from '../../components/Meta';
import StructuredData from '../../components/StructuredData';
import blogArticles from '../../data/blogArticles';
import '../seo/SeoPage.css';
import './BlogListPage.css';

const SITE = 'https://maa-gayatri-store.vercel.app';

const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE}/blog` }
    ]
};

const BlogListPage = () => (
    <>
        <Meta
            title="Grocery & Kitchen Blog | Maa Gayatri General Store Tribeniganj"
            description="Tips, checklists and guides for groceries, cooking, pooja samagri and dry fruits from Maa Gayatri General Store, Tribeniganj."
            keywords="grocery blog Tribeniganj, kitchen guide Supaul, pooja samagri checklist, dry fruits guide, Maa Gayatri General Store blog"
            canonical={`${SITE}/blog`}
        />
        <StructuredData schema={breadcrumb} />

        <div className="seo-page">
            <section
                className="seo-hero"
                style={{ background: 'linear-gradient(135deg, #1b5e20 0%, #388e3c 60%, #1b5e20 100%)' }}
            >
                <div className="seo-hero-inner">
                    <div className="seo-hero-badges">
                        <span className="seo-badge">Kitchen Tips</span>
                        <span className="seo-badge">Shopping Checklists</span>
                        <span className="seo-badge">Tribeniganj, Supaul</span>
                    </div>
                    <h1>Kitchen &amp; Grocery Guide</h1>
                    <p className="seo-hero-desc">
                        Helpful checklists, storage tips and buying guides for daily groceries,
                        cooking staples, pooja samagri and dry fruits from Maa Gayatri General Store.
                    </p>
                </div>
            </section>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
                <div className="blog-grid">
                    {blogArticles.map((article) => (
                        <Link
                            key={article.slug}
                            to={`/blog/${article.slug}`}
                            className="blog-card"
                        >
                            <div className="blog-card-emoji">{article.coverEmoji}</div>
                            <div className="blog-card-body">
                                <div className="blog-card-meta">
                                    {article.date} · {article.readTime}
                                </div>
                                <h3>{article.title}</h3>
                                <p className="blog-card-excerpt">{article.excerpt}</p>
                                <div className="blog-card-tags">
                                    {(article.tags || []).map((tag) => (
                                        <span key={tag} className="blog-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    </>
);

export default BlogListPage;
