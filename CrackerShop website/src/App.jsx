import { useState, useEffect } from 'react'
import './App.css'

// Image imports
import sparklersImg from './assets/sparklers_1775907545422.png'
import rocketsImg from './assets/rockets_1775907563023.png'
import flowerPotsImg from './assets/flower_pots_1775907579051.png'

const products = [
  { id: 1, name: 'Premium Sparklers Box', price: '₹250', image: sparklersImg, tag: 'Best Seller' },
  { id: 2, name: 'Sky Rockets 10 Pack', price: '₹400', image: rocketsImg, tag: 'Loud' },
  { id: 3, name: 'Golden Flower Pots', price: '₹350', image: flowerPotsImg, tag: 'New' },
]

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo">
            <span className="logo-icon">✨</span>
            <span className="logo-text">Cosmic Crackers</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Shop</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="nav-actions">
            <button className="cart-btn">
              Cart <span className="cart-count">0</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="animate-fade-up">Illuminate the Night Sky</h1>
          <p className="animate-fade-up delay-1">Premium fireworks and crackers for unforgettable celebrations. Quality, safety, and spectacular visuals.</p>
          <div className="hero-buttons animate-fade-up delay-2">
            <a href="#products" className="btn-primary">Shop Collection</a>
            <a href="#about" className="btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="section-header">
          <h2>Featured Fireworks</h2>
          <p>Handpicked selections for your brightest moments</p>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card group">
              <div className="product-img-wrapper">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <div className="product-overlay">
                  <button className="quick-view-btn">Quick View</button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-footer">
                  <span className="price">{product.price}</span>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner Section */}
      <section className="banner-section">
        <div className="banner-content">
          <h2>Diwali Mega Sale is Live!</h2>
          <p>Get up to 40% off on all combo packs. Limited time offer.</p>
          <button className="btn-primary banner-btn">Grab the Deal</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <div className="logo">
              <span className="logo-icon">✨</span>
              <span className="logo-text">Cosmic Crackers</span>
            </div>
            <p className="footer-desc">Delivering joy and spectacular skies across the country since 2010.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Safety Guidelines</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>Email: hello@cosmiccrackers.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Cosmic Crackers. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
