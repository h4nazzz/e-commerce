import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setError(null);
      })
      .catch(err => {
        setError(err.response?.data?.message || err.message || 'Product not found');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleIncrement = () => {
    if (product && quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div>
      {/* Floating Glass Navbar */}
      <header className="navbar">
        <div className="container navbar-container">
          <Link to="/shop" className="brand-logo">
            AURA <span className="brand-logo-accent">LUXE</span>
          </Link>
          <nav>
            <ul className="nav-links">
              <li><Link to="/shop" className="nav-link">Collections</Link></li>
              <li><Link to="/shop" className="nav-link">Electronics</Link></li>
              <li><Link to="/shop" className="nav-link">Apparel</Link></li>
              <li><Link to="/shop" className="nav-link">Living</Link></li>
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

      <main className="container detail-layout">
        {/* Back navigation */}
        <div className="back-btn-container">
          <Link to="/shop" className="back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Catalog
          </Link>
        </div>

        {loading ? (
          <div className="loading-fallback">
            <div className="loading-spinner"></div>
            <p>Revealing product details...</p>
          </div>
        ) : error ? (
          <div className="error-fallback">
            <p>We are unable to show details for this piece.</p>
            <small style={{ color: 'var(--color-gold)' }}>{error}</small>
          </div>
        ) : !product ? (
          <div className="error-fallback">
            <p>Product not found.</p>
          </div>
        ) : (
          <div className="product-detail-grid">
            {/* Left Image Column */}
            <div className="detail-image-wrapper">
              <img className="detail-img" src={product.imageUrl} alt={product.name} />
            </div>

            {/* Right Information Column */}
            <div className="detail-content-panel">
              <span className="detail-category">{product.category}</span>
              <h1 className="detail-title">{product.name}</h1>
              
              <div className="detail-price-stock-row">
                <span className="detail-price">${product.price}</span>
                <span className={`detail-stock-badge ${product.stock < 10 ? 'low-stock' : ''}`}>
                  {product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
                </span>
              </div>

              <div className="detail-description-section">
                <h3 className="detail-section-title">The Design Description</h3>
                <p className="detail-description">{product.description}</p>
              </div>

              {product.stock > 0 && (
                <div className="detail-actions-panel">
                  {/* Quantity selector */}
                  <div className="quantity-picker-row">
                    <span className="quantity-picker-label">Quantity:</span>
                    <div className="quantity-picker">
                      <button className="qty-btn" onClick={handleDecrement} disabled={quantity <= 1}>−</button>
                      <span className="qty-val">{quantity}</span>
                      <button className="qty-btn" onClick={handleIncrement} disabled={quantity >= product.stock}>+</button>
                    </div>
                  </div>

                  {/* Add to Cart CTA */}
                  <button className="add-to-cart-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductDetailPage;
