import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const featuresRef = useRef<HTMLElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to a server
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleGetStarted = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const target = document.getElementById(targetId)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    const target = document.getElementById('contact')
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <div className="logo">My Landing Page</div>
          <ul className="nav-links">
            <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
            <li><a href="#value" onClick={(e) => handleNavClick(e, 'value')}>Value</a></li>
            <li><a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a></li>
            <li><a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')}>How It Works</a></li>
            <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* 1. Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Transform Your Business with Our Solution</h1>
          <p>Experience lightning-fast performance and unparalleled reliability. Join thousands of satisfied customers.</p>
          <button className="cta-button" onClick={handleGetStarted}>Get Started Today</button>
        </div>
        <div className="hero-image">
          {/* Placeholder for image/illustration */}
          <div className="image-placeholder">📊</div>
        </div>
      </section>

      {/* 2. Value Proposition */}
      <section id="value" className="value-prop">
        <div className="container">
          <h2>Why Choose Our Solution?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3>Solves Real Problems</h3>
              <p>Our platform addresses the core challenges your business faces, streamlining operations and boosting productivity.</p>
            </div>
            <div className="value-item">
              <h3>Superior Performance</h3>
              <p>Built with cutting-edge technology, we deliver faster results than traditional solutions.</p>
            </div>
            <div className="value-item">
              <h3>Proven Results</h3>
              <p>Join 10,000+ businesses that have transformed their operations with our platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features or Benefits */}
      <section id="features" ref={featuresRef} className="features">
        <h2>Powerful Features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Experience blazing speed with our optimized performance.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🛡️</div>
            <h3>Enterprise Security</h3>
            <p>Bank-level security to protect your valuable data.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎯</div>
            <h3>Easy Integration</h3>
            <p>Seamlessly integrate with your existing tools.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <h3>Advanced Analytics</h3>
            <p>Get deep insights with comprehensive reporting.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered</h3>
            <p>Leverage artificial intelligence for smarter decisions.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Get help whenever you need it with our expert team.</p>
          </div>
        </div>
      </section>

      {/* 4. Social Proof */}
      <section className="social-proof">
        <div className="container">
          <h2>Trusted by Industry Leaders</h2>
          <div className="testimonials">
            <div className="testimonial">
              <p>"This solution transformed our workflow completely. Highly recommended!"</p>
              <cite>- Sarah Johnson, CEO of TechCorp</cite>
            </div>
            <div className="testimonial">
              <p>"The best investment we've made this year. Outstanding results."</p>
              <cite>- Mike Chen, CTO of InnovateLabs</cite>
            </div>
            <div className="testimonial">
              <p>"Incredible performance and support. Couldn't be happier."</p>
              <cite>- Emily Davis, Founder of StartupXYZ</cite>
            </div>
          </div>
          <div className="stats">
            <div className="stat">
              <h3>10,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>99.9%</h3>
              <p>Uptime</p>
            </div>
            <div className="stat">
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Sign Up</h3>
              <p>Create your account in minutes with our simple registration process.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Choose Your Plan</h3>
              <p>Select the perfect plan that fits your business needs and budget.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Start Using</h3>
              <p>Begin transforming your operations with our powerful platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="faq">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How much does it cost?</h3>
              <p>We offer flexible pricing plans starting from $29/month. Contact us for custom enterprise solutions.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a free trial?</h3>
              <p>Yes! We offer a 14-day free trial with full access to all features.</p>
            </div>
            <div className="faq-item">
              <h3>What kind of support do you provide?</h3>
              <p>We provide 24/7 customer support via chat, email, and phone for all our plans.</p>
            </div>
            <div className="faq-item">
              <h3>Can I cancel anytime?</h3>
              <p>Absolutely. You can cancel your subscription at any time with no penalties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call-to-Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of businesses already using our platform to achieve their goals.</p>
          <button className="cta-button-large" onClick={scrollToContact}>Contact Us Today</button>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <p>Have questions? We'd love to hear from you.</p>
        {isSubmitted && (
          <div className="success-message">
            Thank you for your message! We'll get back to you soon.
          </div>
        )}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleInputChange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* 8. Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>My Landing Page</h3>
            <p>Transforming businesses with innovative solutions.</p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@landingpage.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 My Landing Page. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
