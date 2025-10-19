import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/aboutus.css';
import heroVideo from '../videos/bg vid header.mp4';
import ceoPic from '../picofboss/ceo pic.jpg';
import ctoPic from '../picofboss/cto.png';
import headOpsPic from '../picofboss/Head ops.png';
import headCustomerSuccessPic from '../picofboss/Head of Customer Success.png';
import { 
  Users, 
  Target, 
  Heart, 
  Shield, 
  Award, 
  Globe, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  User,
  X,
  Eye,
  EyeOff,
  CheckCircle,
  Star,
  TrendingUp,
  MessageCircle
} from 'lucide-react';

const AboutUs = () => {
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

  const teamMembers = [
    {
      name: "Jerome Ayaton",
      role: "CEO & Founder",
      image: ceoPic,
      description: "Passionate about revolutionizing student housing with 10+ years in real estate."
    },
    {
      name: "Valentino Sativa",
      role: "CTO",
      image: ctoPic,
      description: "Tech innovator building the future of rental platforms with cutting-edge solutions."
    },
    {
      name: "Eiman Delacruz",
      role: "Head of Operations",
      image: headOpsPic,
      description: "Ensuring seamless experiences for both tenants and property owners nationwide."
    },
    {
      name: "Aaron Jord",
      role: "Head of Customer Success",
      image: headCustomerSuccessPic,
      description: "Dedicated to providing exceptional support and building lasting relationships."
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "We prioritize the safety and security of all our users with verified properties and secure transactions."
    },
    {
      icon: Heart,
      title: "Student-First",
      description: "Every decision we make is centered around improving the student living experience."
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Making quality housing accessible to students from all backgrounds and financial situations."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality service and continuously improving our platform."
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Students" },
    { number: "15,000+", label: "Verified Properties" },
    { number: "25+", label: "Cities Covered" },
    { number: "99%", label: "Satisfaction Rate" }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Founded",
      description: "UniLiving was born from a vision to solve student housing challenges."
    },
    {
      year: "2021",
      title: "First 1,000 Users",
      description: "Reached our first milestone with students across 5 major cities."
    },
    {
      year: "2022",
      title: "Series A Funding",
      description: "Secured funding to expand our platform and reach more students."
    },
    {
      year: "2023",
      title: "National Expansion",
      description: "Launched in 20+ cities with 10,000+ verified properties."
    },
    {
      year: "2024",
      title: "AI Integration",
      description: "Introduced smart matching and predictive pricing features."
    },
    {
      year: "2025",
      title: "Future Vision",
      description: "Continuing to innovate and improve the student housing experience."
    }
  ];

  return (
    <div className="aboutus-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-content">
          <Link to="/" className="logo">
            <span className="logo-icon">ᗺ</span>
            <span className="logo-text">UniLiving</span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/find-rentals">Find Rentals</Link></li>
            <li><Link to="/about" className="active">About Us</Link></li>
            <li><Link to="/how">How It Works</Link></li>
            <li><a href="#post">Post My Property</a></li>
            <li><Link to="/safety">Safety Guidelines</Link></li>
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
          <h1 className="hero-title">About UniLiving</h1>
          <p className="hero-subtitle">
            Empowering students to find their perfect home while helping property owners connect with the right tenants
          </p>
          <div className="hero-buttons">
            <a href="#our-story" className="hero-btn primary">
              Our Story
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="hero-btn secondary">
              Get In Touch
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story Section */}
      <section id="our-story" className="story-section">
        <div className="section-content">
          <div className="story-text">
            <h2 className="section-title">Our Story</h2>
            <p className="story-description">
              UniLiving was founded in 2020 by a team of former students who experienced firsthand the challenges of finding quality, affordable housing near universities. We understand the stress, uncertainty, and time-consuming process that comes with searching for the perfect place to call home during your academic journey.
            </p>
            <p className="story-description">
              What started as a simple idea to connect students with verified property owners has grown into the Philippines' leading student housing platform. Today, we serve thousands of students across 25+ cities, helping them find safe, comfortable, and affordable accommodations that support their academic success.
            </p>
            <div className="story-features">
              <div className="feature-item">
                <CheckCircle size={20} />
                <span>Verified Properties Only</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={20} />
                <span>24/7 Customer Support</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={20} />
                <span>Secure Payment Processing</span>
              </div>
            </div>
          </div>
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop" alt="Students studying together" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="section-header">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">The principles that guide everything we do</p>
        </div>
        <div className="values-grid">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <IconComponent size={40} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="section-header">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">The passionate people behind UniLiving</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-description">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="section-header">
          <h2 className="section-title">Our Journey</h2>
          <p className="section-subtitle">Key milestones in our growth story</p>
        </div>
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-year">{milestone.year}</div>
              </div>
              <div className="timeline-content">
                <h3 className="timeline-title">{milestone.title}</h3>
                <p className="timeline-description">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Join Our Community?</h2>
          <p className="cta-subtitle">
            Whether you're a student looking for housing or a property owner wanting to list your space, we're here to help.
          </p>
          <div className="cta-buttons">
            <Link to="/" className="cta-btn primary">
              Find Your Home
              <TrendingUp size={16} />
            </Link>
            <Link to="/" className="cta-btn secondary">
              List Your Property
              <Users size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">We'd love to hear from you</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <Phone size={24} />
              <div>
                <h4>Phone</h4>
                <p>+63 2 1234 5678</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={24} />
              <div>
                <h4>Email</h4>
                <p>hello@uniliving.ph</p>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={24} />
              <div>
                <h4>Office</h4>
                <p>123 University Ave, Quezon City, Metro Manila</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
              </div>
              <div className="form-group">
                <input type="text" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Send Message
                <ArrowRight size={16} />
              </button>
            </form>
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
              <li><a href="#about">About Us</a></li>
              <li><Link to="/safety">Safety Guidelines</Link></li>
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

export default AboutUs;
