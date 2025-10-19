import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/safetyguide.css';
import heroVideo from '../videos/bg vid header.mp4';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  User,
  X,
  Eye,
  EyeOff,
  Lock,
  Users,
  Home,
  CreditCard,
  FileText,
  Clock,
  Camera,
  MessageCircle,
  Star,
  Heart,
  Globe,
  Award
} from 'lucide-react';

const SafetyGuide = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  // Login modal handlers
  const handleLoginFormChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', loginForm);
    setShowLoginModal(false);
  };

  const handleCloseModal = () => {
    setShowLoginModal(false);
    setLoginForm({ email: '', password: '' });
    setShowPassword(false);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const safetyTips = [
    {
      icon: Shield,
      title: "Verify Before You Rent",
      description: "Always verify property listings through our platform. Look for the verified badge and read reviews from previous tenants.",
      tips: [
        "Check for verified property badges",
        "Read tenant reviews and ratings",
        "Verify property owner identity",
        "Ask for property documentation"
      ]
    },
    {
      icon: Users,
      title: "Meet in Safe Locations",
      description: "When meeting property owners or viewing properties, always choose safe, public locations for initial meetings.",
      tips: [
        "Meet in public places first",
        "Bring a friend or family member",
        "Inform someone about your location",
        "Trust your instincts"
      ]
    },
    {
      icon: CreditCard,
      title: "Secure Payment Practices",
      description: "Use our secure payment system and never send money through unverified channels or to personal accounts.",
      tips: [
        "Use only official payment methods",
        "Never pay in cash without receipts",
        "Keep all payment records",
        "Report suspicious payment requests"
      ]
    },
    {
      icon: FileText,
      title: "Read All Documentation",
      description: "Carefully review all rental agreements, terms, and conditions before signing any documents.",
      tips: [
        "Read contracts thoroughly",
        "Ask questions about unclear terms",
        "Keep copies of all documents",
        "Understand your rights and obligations"
      ]
    },
    {
      icon: Camera,
      title: "Document Everything",
      description: "Take photos and videos of the property condition before moving in and keep records of all communications.",
      tips: [
        "Photograph property condition",
        "Save all communication records",
        "Document any issues immediately",
        "Keep receipts for all payments"
      ]
    },
    {
      icon: Phone,
      title: "Emergency Contacts",
      description: "Always have emergency contacts ready and know how to reach local authorities if needed.",
      tips: [
        "Save emergency numbers",
        "Share your location with trusted contacts",
        "Know local police and medical services",
        "Have a backup communication plan"
      ]
    }
  ];

  const redFlags = [
    {
      icon: AlertTriangle,
      title: "Too Good to Be True",
      description: "Extremely low prices compared to market rates often indicate scams."
    },
    {
      icon: AlertTriangle,
      title: "Pressure to Act Fast",
      description: "Scammers often create urgency to prevent you from thinking clearly."
    },
    {
      icon: AlertTriangle,
      title: "Payment Before Viewing",
      description: "Legitimate owners will allow property viewing before requiring payment."
    },
    {
      icon: AlertTriangle,
      title: "Vague Property Details",
      description: "Lack of specific information about the property or location is suspicious."
    },
    {
      icon: AlertTriangle,
      title: "Unusual Payment Methods",
      description: "Requests for wire transfers, gift cards, or cryptocurrency are red flags."
    },
    {
      icon: AlertTriangle,
      title: "No Physical Address",
      description: "Refusal to provide a physical address or meet in person is suspicious."
    }
  ];

  const reportingSteps = [
    {
      step: "1",
      title: "Document the Incident",
      description: "Take screenshots, save messages, and gather all relevant information about the suspicious activity."
    },
    {
      step: "2", 
      title: "Contact UniLiving Support",
      description: "Report the incident through our official support channels with all documentation."
    },
    {
      step: "3",
      title: "Contact Local Authorities",
      description: "If you've been a victim of fraud, report to local police and relevant authorities."
    },
    {
      step: "4",
      title: "Protect Your Information",
      description: "Change passwords, monitor accounts, and take steps to protect your personal information."
    }
  ];

  const emergencyContacts = [
    {
      icon: Phone,
      title: "UniLiving Safety Hotline",
      number: "+63 2 1234 5678",
      description: "24/7 support for safety concerns"
    },
    {
      icon: Phone,
      title: "National Emergency",
      number: "911",
      description: "Police, Fire, Medical emergencies"
    },
    {
      icon: Phone,
      title: "Philippine National Police",
      number: "117",
      description: "Crime reporting and assistance"
    },
    {
      icon: Mail,
      title: "Safety Email",
      email: "safety@uniliving.ph",
      description: "Report safety concerns via email"
    }
  ];

  return (
    <div className="safetyguide-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-content">
          <Link to="/" className="logo">
            <span className="logo-icon">ᗺ</span>
            <span className="logo-text">UniLiving</span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/find-rentals">Find Rentals</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/how">How It Works</Link></li>
            <li><a href="#post">Post My Property</a></li>
            <li><Link to="/safety" className="active">Safety Guidelines</Link></li>
            <li className="account-link">
              <a href="#account" onClick={(e) => { e.preventDefault(); setShowLoginModal(true); }}>
                Account
                <User className="account-icon" size={20} />
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Safety Guidelines</h1>
          <p className="hero-subtitle">
            Your safety is our priority. Learn how to protect yourself while finding your perfect home
          </p>
          <div className="hero-buttons">
            <a href="#safety-tips" className="hero-btn primary">
              Safety Tips
              <ArrowRight size={16} />
            </a>
            <a href="#emergency" className="hero-btn secondary">
              Emergency Contacts
              <Phone size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Safety Overview */}
      <section className="safety-overview">
        <div className="section-content">
          <div className="overview-text">
            <h2 className="section-title">Your Safety Matters</h2>
            <p className="overview-description">
              At UniLiving, we're committed to providing a safe and secure platform for finding your perfect home. 
              Our comprehensive safety guidelines help protect you from scams, fraud, and unsafe situations while 
              ensuring you have the best possible rental experience.
            </p>
            <div className="safety-stats">
              <div className="stat-item">
                <div className="stat-number">99.8%</div>
                <div className="stat-label">Verified Properties</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Safety Support</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">0</div>
                <div className="stat-label">Tolerance for Scams</div>
              </div>
            </div>
          </div>
          <div className="overview-image">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop" alt="Safe home environment" />
          </div>
        </div>
      </section>

      {/* Safety Tips Section */}
      <section id="safety-tips" className="safety-tips-section">
        <div className="section-header">
          <h2 className="section-title">Essential Safety Tips</h2>
          <p className="section-subtitle">Follow these guidelines to ensure a safe rental experience</p>
        </div>
        <div className="safety-tips-grid">
          {safetyTips.map((tip, index) => {
            const IconComponent = tip.icon;
            return (
              <div key={index} className="safety-tip-card">
                <div className="tip-icon">
                  <IconComponent size={40} />
                </div>
                <h3 className="tip-title">{tip.title}</h3>
                <p className="tip-description">{tip.description}</p>
                <ul className="tip-list">
                  {tip.tips.map((item, tipIndex) => (
                    <li key={tipIndex} className="tip-item">
                      <CheckCircle size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Red Flags Section */}
      <section className="red-flags-section">
        <div className="section-header">
          <h2 className="section-title">Warning Signs to Watch For</h2>
          <p className="section-subtitle">Be aware of these common red flags that may indicate scams or unsafe situations</p>
        </div>
        <div className="red-flags-grid">
          {redFlags.map((flag, index) => {
            const IconComponent = flag.icon;
            return (
              <div key={index} className="red-flag-card">
                <div className="flag-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="flag-title">{flag.title}</h3>
                <p className="flag-description">{flag.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reporting Section */}
      <section className="reporting-section">
        <div className="section-header">
          <h2 className="section-title">How to Report Safety Concerns</h2>
          <p className="section-subtitle">If you encounter suspicious activity, follow these steps to report it</p>
        </div>
        <div className="reporting-steps">
          {reportingSteps.map((step, index) => (
            <div key={index} className="reporting-step">
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Contacts Section */}
      <section id="emergency" className="emergency-contacts-section">
        <div className="section-header">
          <h2 className="section-title">Emergency Contacts</h2>
          <p className="section-subtitle">Keep these important numbers handy for your safety</p>
        </div>
        <div className="emergency-contacts-grid">
          {emergencyContacts.map((contact, index) => {
            const IconComponent = contact.icon;
            return (
              <div key={index} className="emergency-contact-card">
                <div className="contact-icon">
                  <IconComponent size={32} />
                </div>
                <div className="contact-info">
                  <h3 className="contact-title">{contact.title}</h3>
                  {contact.number && (
                    <a href={`tel:${contact.number}`} className="contact-number">
                      {contact.number}
                    </a>
                  )}
                  {contact.email && (
                    <a href={`mailto:${contact.email}`} className="contact-email">
                      {contact.email}
                    </a>
                  )}
                  <p className="contact-description">{contact.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Need Help or Have Questions?</h2>
          <p className="cta-subtitle">
            Our safety team is here to help. Don't hesitate to reach out if you have any concerns or questions about your safety.
          </p>
          <div className="cta-buttons">
            <a href="mailto:safety@uniliving.ph" className="cta-btn primary">
              Contact Safety Team
              <MessageCircle size={16} />
            </a>
            <a href="tel:+63212345678" className="cta-btn secondary">
              Call Safety Hotline
              <Phone size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">ᗺ</span>
              <span className="logo-text">UniLiving</span>
            </div>
            <p className="footer-description">
              Welcome to the #1 residential rental platform in the Philippines!
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Renting</h4>
            <ul>
              <li><Link to="/find-rentals">Browse Rentals</Link></li>
              <li><Link to="/how">How it Works</Link></li>
              <li><a href="#post">Post my Property</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><a href="#safety" className="active">Safety Guidelines</a></li>
              <li><a href="#top">Top Rentals</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 UniLiving. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-backdrop" onClick={handleBackdropClick}>
          <div className="login-modal">
            <div className="modal-header">
              <div className="modal-logo">
                <span className="modal-logo-icon">ᗺ</span>
                <span className="modal-logo-text">UniLiving</span>
              </div>
              <button className="close-btn" onClick={handleCloseModal}>
                <X size={20} />
              </button>
            </div>
            
            <form className="login-form" onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginFormChange}
                  placeholder="Type your email address here"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={loginForm.password}
                    onChange={handleLoginFormChange}
                    placeholder="Type your password here"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              
              <button type="submit" className="login-btn">
                Log In
              </button>
            </form>
            
            <div className="modal-footer">
              <p>Not registered yet? <a href="#register">Create an account here</a></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyGuide;
