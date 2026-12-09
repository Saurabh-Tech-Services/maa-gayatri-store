import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  FiHome,
  FiSearch,
  FiArrowLeft,
  FiGrid,
  FiTag,
  FiShoppingBag,
  FiChevronRight,
  FiHelpCircle
} from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Meta from '../components/Meta';
import ProductCard from '../components/ProductCard';
import './NotFound.css';

const NotFound = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchDiscoveryData = async () => {
      setLoading(true);
      try {
        const [catRes, brandRes, offersRes, productsRes] = await Promise.allSettled([
          axios.get('/api/categories'),
          axios.get('/api/brands'),
          axios.get('/api/products/top-offers'),
          axios.get('/api/products'),
        ]);

        if (catRes.status === 'fulfilled' && Array.isArray(catRes.value.data)) {
          setCategories(catRes.value.data);
        }

        if (brandRes.status === 'fulfilled' && Array.isArray(brandRes.value.data)) {
          setBrands(brandRes.value.data);
        }

        const offersList =
          offersRes.status === 'fulfilled' && Array.isArray(offersRes.value.data)
            ? offersRes.value.data
            : [];
        const allProductsList =
          productsRes.status === 'fulfilled' && Array.isArray(productsRes.value.data)
            ? productsRes.value.data
            : [];

        const combinedProducts = offersList.length > 0 ? offersList : allProductsList;
        setProducts(combinedProducts.slice(0, 8));
      } catch (err) {
        console.error('Failed to load 404 discovery data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDiscoveryData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <>
      <Meta
        title="404 - Page Not Found | Maa Gayatri General Store"
        description="The requested page could not be found. Browse categories, brands, and popular groceries at Maa Gayatri General Store."
        noIndex={true}
      />
      <Header />

      <main className="nf-page">
        {/* Hero / Error Card */}
        <section className="nf-hero">
          <div className="container nf-hero-inner">
            <div className="nf-code-badge" aria-hidden="true">
              <span>404</span>
              <small>Page Not Found</small>
            </div>

            <h1>We couldn&apos;t find that aisle</h1>
            <p>
              The link may be outdated or the item may have moved. Search our store below or
              jump straight into our categories, brands, and popular products.
            </p>

            <form className="nf-search-form" onSubmit={handleSearch}>
              <FiSearch className="nf-search-icon" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search groceries, dal, spices, dry fruits, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search store products"
              />
              <button type="submit">Search</button>
            </form>

            <div className="nf-actions">
              <Link to="/" className="nf-btn nf-btn-primary">
                <FiHome aria-hidden="true" /> Back to Home
              </Link>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="nf-btn nf-btn-secondary"
              >
                <FiArrowLeft aria-hidden="true" /> Go Back
              </button>
              <Link to="/help" className="nf-btn nf-btn-outline">
                <FiHelpCircle aria-hidden="true" /> Help Centre
              </Link>
            </div>
          </div>
        </section>

        {/* Storefront Recovery: Categories, Aside Brands & Products */}
        <section className="container nf-discovery">
          {/* Categories List */}
          {categories.length > 0 && (
            <div className="nf-categories-panel">
              <div className="nf-section-header">
                <div className="nf-section-title">
                  <FiGrid aria-hidden="true" />
                  <h2>Shop by Category</h2>
                </div>
                <Link to="/all-categories" className="nf-view-all">
                  All Categories <FiChevronRight aria-hidden="true" />
                </Link>
              </div>

              <div className="nf-categories-grid">
                {categories.map((cat) => (
                  <Link
                    key={cat._id}
                    to={`/category/${cat.slug || cat._id}`}
                    className="nf-category-card"
                  >
                    {cat.image ? (
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="nf-category-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="nf-category-fallback">
                        {cat.name?.charAt(0)}
                      </div>
                    )}
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Two-Column Discovery: Products + Aside Brands */}
          <div className="nf-main-layout">
            {/* Popular Products */}
            <div className="nf-products-section">
              <div className="nf-section-header">
                <div className="nf-section-title">
                  <FiShoppingBag aria-hidden="true" />
                  <h2>Popular Products</h2>
                </div>
                <Link to="/products/offers" className="nf-view-all">
                  View Top Offers <FiChevronRight aria-hidden="true" />
                </Link>
              </div>

              {loading ? (
                <div className="nf-loading">Loading store suggestions...</div>
              ) : products.length > 0 ? (
                <div className="nf-products-grid">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="nf-empty-card">
                  <p>Explore our catalogue by category or search for any daily essential.</p>
                  <Link to="/all-categories" className="nf-btn nf-btn-primary">
                    Browse Categories
                  </Link>
                </div>
              )}
            </div>

            {/* Aside: Brands */}
            <aside className="nf-aside" aria-label="Popular Brands">
              <div className="nf-aside-card">
                <div className="nf-section-header">
                  <div className="nf-section-title">
                    <FiTag aria-hidden="true" />
                    <h2>Brands</h2>
                  </div>
                  <Link to="/brands" className="nf-view-all">
                    All <FiChevronRight aria-hidden="true" />
                  </Link>
                </div>

                {loading ? (
                  <div className="nf-loading">Loading brands...</div>
                ) : brands.length > 0 ? (
                  <ul className="nf-brands-list">
                    {brands.map((brand) => (
                      <li key={brand._id}>
                        <Link to={`/brands/${brand.slug}`} className="nf-brand-item">
                          <div className="nf-brand-logo-box">
                            {brand.logo ? (
                              <img src={brand.logo} alt={brand.name} loading="lazy" />
                            ) : (
                              <span>{brand.name?.charAt(0)}</span>
                            )}
                          </div>
                          <span className="nf-brand-name">{brand.name}</span>
                          <FiChevronRight className="nf-brand-arrow" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="nf-aside-empty">
                    Visit our <Link to="/brands">Brands Directory</Link> to shop trusted FMCG brands.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default NotFound;
