import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Meta from '../../components/Meta';
import StructuredData from '../../components/StructuredData';
import blogArticles from '../../data/blogArticles';
import './BlogPostPage.css';

const SITE = 'https://maa-gayatri-store.vercel.app';
const WA = 'https://wa.me/919006741663';
const TEL = 'tel:+919006741663';

const BlogPostPage = () => {
    const { slug } = useParams();
    const article = blogArticles.find(a => a.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!article) {
        return (
            <div className="blog-post-page">
                <h2>Article Not Found</h2>
                <Link to="/blog" className="blog-post-back">← Back to Blog</Link>
            </div>
        );
    }

    const canonical = `${SITE}/blog/${article.slug}`;

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE}/blog` },
            { "@type": "ListItem", "position": 3, "name": article.title, "item": canonical }
        ]
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.metaDescription,
        "datePublished": article.date,
        "author": {
            "@type": "Person",
            "name": "Maa Gayatri General Store"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Maa Gayatri General Store"
        },
        "mainEntityOfPage": canonical
    };

    const moreArticles = blogArticles.filter(a => a.slug !== slug).slice(0, 3);

    return (
        <>
            <Meta
                title={`${article.title} | Maa Gayatri Store`}
                description={article.metaDescription}
                keywords={article.keywords}
                canonical={canonical}
            />
            <StructuredData schema={[breadcrumbSchema, articleSchema]} />

            <div className="blog-post-page">
                <Link to="/blog" className="blog-post-back">← Back to Blog</Link>

                <div className="blog-post-emoji">{article.coverEmoji}</div>
                <h1 className="blog-post-title">{article.title}</h1>
                <div className="blog-post-meta">{article.date} · {article.readTime}</div>

                <div className="blog-post-tags">
                    {article.tags && article.tags.map((tag, index) => (
                        <span key={index} className="blog-post-tag">{tag}</span>
                    ))}
                </div>

                <div
                    className="blog-post-content"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <div className="blog-post-cta">
                    <h3>Visit Maa Gayatri General Store</h3>
                    <p>NH 376, High School Road, Tribeniganj, Supaul, Bihar. Open daily 8 AM - 10 PM.</p>
                    <div className="blog-post-cta-links">
                        <a
                            href={WA}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="blog-post-cta-link whatsapp"
                        >
                            💬 WhatsApp
                        </a>
                        <a href={TEL} className="blog-post-cta-link phone">
                            📞 Call Us
                        </a>
                    </div>
                </div>

                {moreArticles.length > 0 && (
                    <div className="blog-post-more">
                        <h3>More Articles</h3>
                        <div className="blog-post-more-grid">
                            {moreArticles.map(item => (
                                <Link
                                    key={item.slug}
                                    to={`/blog/${item.slug}`}
                                    className="blog-post-more-card"
                                >
                                    <div className="blog-post-more-card-emoji">{item.coverEmoji}</div>
                                    <h4>{item.title}</h4>
                                    <p>
                                        {item.excerpt && item.excerpt.length > 90
                                            ? `${item.excerpt.slice(0, 90)}...`
                                            : item.excerpt}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default BlogPostPage;
