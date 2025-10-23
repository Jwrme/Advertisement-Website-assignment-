import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/howitworks.css';
import heroVideo from '../videos/bg vid header.mp4';
import { 
  Search, 
  MapPin, 
  Heart, 
  MessageCircle, 
  CheckCircle, 
  Home, 
  Camera, 
  FileText, 
  Shield, 
  Star, 
  Users, 
  Clock, 
  Phone, 
  Mail, 
  ChevronDown,
  ChevronUp,
  ArrowRight,
  User,
  X,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react';

const HowItWorks = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  const [expandedFaq, setExpandedFaq] = useState(null);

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

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const tenantSteps = [
    {
      step: 1,
      icon: Search,
      title: "Search & Browse",
      description: "Use our advanced search filters to find the perfect rental near your university or preferred location.",
      details: "Filter by budget, amenities, location, and property type to narrow down your options."
    },
    {
      step: 2,
      icon: Heart,
      title: "Save Favorites",
      description: "Save properties you like to your favorites list for easy comparison and future reference.",
      details: "Create your personal shortlist and compare different options side by side."
    },
    {
      step: 3,
      icon: MessageCircle,
      title: "Contact Owner",
      description: "Reach out directly to property owners through our secure messaging system.",
      details: "Ask questions, schedule viewings, and discuss rental terms with verified property owners."
    },
    {
      step: 4,
      icon: CheckCircle,
      title: "Book & Move In",
      description: "Complete the rental process and move into your new home with confidence.",
      details: "Sign digital contracts, make secure payments, and get support throughout your stay."
    }
  ];

  const ownerSteps = [
    {
      step: 1,
      icon: Home,
      title: "List Your Property",
      description: "Create a detailed listing with photos, amenities, and rental terms.",
      details: "Add high-quality photos, describe your property, and set competitive pricing."
    },
    {
      step: 2,
      icon: Camera,
      title: "Get Verified",
      description: "Complete our verification process to build trust with potential tenants.",
      details: "Submit required documents and get your property verified for increased visibility."
    },
    {
      step: 3,
      icon: Users,
      title: "Connect with Tenants",
      description: "Receive inquiries and connect with qualified tenants through our platform.",
      details: "Review tenant profiles, respond to inquiries, and schedule property viewings."
    },
    {
      step: 4,
      icon: FileText,
      title: "Manage Rentals",
      description: "Handle contracts, payments, and ongoing property management efficiently.",
      details: "Use our tools for digital contracts, rent collection, and maintenance requests."
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Verified Properties",
      description: "All properties are verified for safety and authenticity"
    },
    {
      icon: Star,
      title: "Quality Assurance",
      description: "Rigorous quality checks ensure the best rental experience"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your needs"
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Properties located near top universities and business districts"
    }
  ];

  const faqs = [
    {
      question: "How do I search for rental properties?",
      answer: "Use our search bar to enter your preferred location, then apply filters for budget, amenities, and property type. You can also browse by university or area using our location-based search."
    },
    {
      question: "Are all properties verified?",
      answer: "Yes, all properties on UniLiving go through our verification process. We check property ownership, amenities, and ensure the listing is accurate and up-to-date."
    },
    {
      question: "How do I contact a property owner?",
      answer: "Click on any property listing and use the 'Contact Owner' button. This opens our secure messaging system where you can ask questions and schedule viewings."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept various payment methods including bank transfers, credit cards, and digital wallets. All payments are processed securely through our platform."
    },
    {
      question: "Can I list my property for rent?",
      answer: "Absolutely! Property owners can create an account and list their properties for free. We provide tools for photo uploads, pricing, and tenant management."
    },
    {
      question: "Is there a fee for using UniLiving?",
      answer: "For tenants, browsing and contacting owners is completely free. Property owners pay a small commission only when they successfully rent out their property."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-bold text-xl">ᗺ</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">UniLiving</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/find-rentals" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">Find Rentals</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">About Us</Link>
              <Link to="/how" className="text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">How It Works</Link>
              <Link to="/post" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">Post My Property</Link>
              <Link to="/safety" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">Safety Guidelines</Link>
            </div>
            
            <button 
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
              onClick={() => setShowLoginModal(true)}
            >
              <User className="w-4 h-4" />
              <span>Account</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/70 to-indigo-900/80"></div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              How{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                UniLiving
              </span>{' '}
              Works
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Your complete guide to finding the perfect rental or listing your property
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#for-tenants" className="group flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform">
                <span>For Tenants</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a href="#for-owners" className="group flex items-center justify-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                <span>For Property Owners</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* For Tenants Section */}
      <section id="for-tenants" className="process-section">
        <div className="section-header">
          <h2 className="section-title">For Tenants</h2>
          <p className="section-subtitle">Find your perfect home in 4 simple steps</p>
        </div>
        
        <div className="steps-container">
          {tenantSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="step-card">
                <div className="step-number">{step.step}</div>
                <div className="step-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <p className="step-details">{step.details}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* For Property Owners Section */}
      <section id="for-owners" className="process-section owners-section">
        <div className="section-header">
          <h2 className="section-title">For Property Owners</h2>
          <p className="section-subtitle">List and manage your properties effortlessly</p>
        </div>
        
        <div className="steps-container">
          {ownerSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="step-card">
                <div className="step-number">{step.step}</div>
                <div className="step-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <p className="step-details">{step.details}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose UniLiving?</h2>
          <p className="section-subtitle">Trusted by thousands of students and property owners</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <IconComponent size={40} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Get answers to common questions about UniLiving</p>
        </div>
        
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question"
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                {expandedFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {expandedFaq === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-subtitle">
            Join thousands of students and property owners who trust UniLiving
          </p>
          <div className="cta-buttons">
            <Link to="/" className="cta-btn primary">
              Find Rentals
              <Search size={16} />
            </Link>
            <Link to="/post" className="cta-btn secondary">
              List Your Property
              <Home size={16} />
            </Link>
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
              <li><Link to="/post">Post my Property</Link></li>
            </ul>
          </div>
          
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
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

export default HowItWorks;
