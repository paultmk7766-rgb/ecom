import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About ShopHub</h1>
        <p>Your trusted destination for quality products</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2024, ShopHub started with a simple mission: to make quality products 
            accessible to everyone. What began as a small online store has grown into a 
            thriving ecommerce platform serving customers worldwide.
          </p>
          <p>
            We believe that shopping should be easy, enjoyable, and trustworthy. That's why 
            we carefully curate our product selection, ensuring every item meets our high 
            standards for quality and value.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Quality First</h3>
              <p>We only offer products that meet our rigorous quality standards.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💝</div>
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our top priority. We're here to help always.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We're committed to reducing our environmental impact.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Trust & Transparency</h3>
              <p>Honest pricing, clear policies, and open communication.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <div>
                <h4>Premium Quality Products</h4>
                <p>Carefully selected items from trusted brands and artisans.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <div>
                <h4>Fast & Free Shipping</h4>
                <p>Free shipping on orders over $50 with fast delivery options.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <div>
                <h4>Secure Payments</h4>
                <p>Your transactions are protected with industry-leading security.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <div>
                <h4>Easy Returns</h4>
                <p>30-day hassle-free return policy for your peace of mind.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <div>
                <h4>24/7 Customer Support</h4>
                <p>Our dedicated team is always ready to assist you.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section contact-section">
          <h2>Get In Touch</h2>
          <p>Have questions? We'd love to hear from you!</p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <p>support@shophub.com</p>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <p>1-800-SHOP-HUB</p>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <p>123 Commerce Street, Shopping City, SC 12345</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
