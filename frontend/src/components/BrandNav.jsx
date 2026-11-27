import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './BrandNav.css';

const BrandNav = () => {
    const [brands, setBrands] = useState([]);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const { data } = await axios.get('/api/brands');
                setBrands(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Failed to fetch brands');
            }
        };
        fetchBrands();
    }, []);

    if (brands.length === 0) return null;

    return (
        <div className="brand-nav-container">
            <h3 className="brand-nav-title">Shop by Brand</h3>
            <div className="brand-nav-list">
                {brands.map(brand => (
                    <Link to={`/brands/${brand.slug}`} key={brand._id} className="brand-nav-item">
                        <div className="brand-nav-logo-wrap">
                            {brand.logo ? (
                                <img src={brand.logo} alt={brand.name} />
                            ) : (
                                <span className="brand-nav-fallback">{brand.name.charAt(0)}</span>
                            )}
                        </div>
                        <p>{brand.name}</p>
                    </Link>
                ))}
                <Link to="/brands" className="brand-nav-item brand-nav-view-all">
                    <div className="brand-nav-logo-wrap brand-nav-all-circle">
                        <span>+</span>
                    </div>
                    <p>All Brands</p>
                </Link>
            </div>
        </div>
    );
};

export default BrandNav;
