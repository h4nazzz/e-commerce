import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProduct';
import './page.css';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home'];

const ProductsPage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const { products, loading, error } = useProducts({
    search,
    category: category === 'All' ? '' : category,
  });

  return (
    <div>
      {/* Floating Glass Navbar */}
      <header className="navbar">
        <div className="container navbar-container">
          <Link to="/shop" className="brand-logo" style={{ textDecoration: 'none' }}>
            AURA <span className="brand-logo-accent" style={{ textDecoration: 'none' }}>LUXE</span>
          </Link>
          <nav>
            <ul className="nav-links">
              <li><a href="#"  style={{ textDecoration: 'none' }} className="nav-link" onClick={() => setCategory('All')}>Collections</a></li>
              <li><a href="#" style={{ textDecoration: 'none' }}className="nav-link" onClick={() => setCategory('Electronics')}>Electronics</a></li>
              <li><a href="#" style={{ textDecoration: 'none' }} className="nav-link" onClick={() => setCategory('Clothing')}>Apparel</a></li>
              <li><a href="#" style={{ textDecoration: 'none' }} className="nav-link" onClick={() => setCategory('Home')}>Living</a></li>
            </ul>
          </nav>
          <div className="navbar-actions">
            <button className="cart-btn" aria-label="Shopping Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Brand Hero Section */}
      <section className="hero-section">
        <div className="container">
          <p className="hero-subtitle">Bespoke Living & Style</p>
          <h1 className="hero-title">Elevate Your <span>Lifestyle</span></h1>
          <p className="hero-description">
            Explore a curated selection of premium electronics, signature apparel, luxury books, and high-end living space essentials.
          </p>
          <button className="hero-cta" onClick={() => {
            const el = document.getElementById('catalog');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Explore Catalog
          </button>
        </div>
      </section>

      {/* Catalog & Shop Section */}
      <main id="catalog" className="container products-grid-section">
        <div className="catalog-toolbar">
          {/* Custom Sleek Search Input */}
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search products by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <svg className="search-icon-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>

          {/* Luxury Filter Pills */}
          <div className="category-filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'All' ? 'All Collections' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Error States & Content Grid */}
        {loading ? (
          <div className="loading-fallback">
            <div className="loading-spinner"></div>
            <p>Gathering the collection...</p>
          </div>
        ) : error ? (
          <div className="error-fallback">
            <p>Unable to retrieve the collection. Please try again later.</p>
            <small style={{ color: 'var(--color-gold)' }}>{error}</small>
          </div>
        ) : products.length === 0 ? (
          <div className="loading-fallback" style={{ minHeight: '30vh' }}>
            <p>No matches found in this collection.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductsPage;
