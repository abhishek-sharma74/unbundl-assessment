import React, { useState, useEffect } from 'react'
import './ProductsSection.css'

// Filter categories
const CATEGORIES = ['All', 'electronics', 'jewelery', "men's clothing", "women's clothing"]

function ProductsSection() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch products')
        }
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Filter logic
  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter)

  return (
    <section className="products-section">
      <div className="products-container">
        <div className="section-header">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            Explore our wide range of products trusted by thousands of customers.
          </p>
        </div>

        {/* Filter Tabs - Task C: Interaction */}
        <div className="filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-container">
            <p className="error-icon">⚠️</p>
            <p className="error-text">Oops! Something went wrong.</p>
            <p className="error-sub">{error}</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <div className="products-grid">
            {filteredProducts.slice(0, 8).map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                  />
                  <div className="product-overlay">
                    <button className="overlay-btn">View Details</button>
                  </div>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <p className="product-title">{product.title}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <div className="product-rating">
                      <span className="star">★</span>
                      <span>{product.rating.rate}</span>
                      <span className="rating-count">({product.rating.count})</span>
                    </div>
                  </div>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="no-products">No products found in this category.</p>
        )}
      </div>
    </section>
  )
}

export default ProductsSection
