import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/postmyproperty.css';
import heroVideo from '../videos/bg vid header.mp4';
import { 
  Home, 
  MapPin, 
  Camera, 
  Upload, 
  DollarSign, 
  Bed, 
  Bath, 
  Square, 
  Wifi, 
  Snowflake, 
  Refrigerator, 
  ChefHat, 
  ParkingCircle, 
  ArrowUp, 
  BookOpen, 
  Mic, 
  Waves, 
  User, 
  Users,
  X, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Plus, 
  Trash2,
  Save,
  Send,
  Shield,
  TrendingUp,
  MessageCircle
} from 'lucide-react';

const PostMyProperty = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  // Property form state
  const [propertyForm, setPropertyForm] = useState({
    // Basic Information
    title: '',
    description: '',
    propertyType: '',
    location: '',
    address: '',
    
    // Pricing
    price: '',
    priceType: 'monthly',
    deposit: '',
    advancePayment: '',
    minimumStay: '',
    
    // Property Details
    bedrooms: '',
    bathrooms: '',
    area: '',
    floor: '',
    totalFloors: '',
    furnishing: 'fully-furnished',
    genderPreference: 'all',
    
    // Contact Information
    ownerName: '',
    contactNumber: '',
    email: '',
    
    // Amenities
    amenities: [],
    
    // Images
    images: []
  });

  const [uploadedImages, setUploadedImages] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const propertyTypes = [
    'Studio',
    '1 Bedroom',
    '2 Bedroom', 
    '3 Bedroom',
    'Bedspace',
    'Dormitory',
    'Shared Room',
    'Private Room',
    'Whole Unit'
  ];

  const furnishingOptions = [
    'Fully Furnished',
    'Semi-Furnished', 
    'Unfurnished'
  ];

  const genderOptions = [
    'All Genders',
    'Male Only',
    'Female Only'
  ];

  const priceTypes = [
    'Monthly',
    'Daily',
    'Weekly'
  ];

  const amenitiesList = [
    { id: 'wifi', label: 'WiFi/Internet', icon: Wifi },
    { id: 'aircon', label: 'Air Conditioning', icon: Snowflake },
    { id: 'fridge', label: 'Refrigerator', icon: Refrigerator },
    { id: 'kitchen', label: 'Kitchen Access', icon: ChefHat },
    { id: 'parking', label: 'Parking Space', icon: ParkingCircle },
    { id: 'elevator', label: 'Elevator', icon: ArrowUp },
    { id: 'study', label: 'Study Area', icon: BookOpen },
    { id: 'ktv', label: 'KTV Room', icon: Mic },
    { id: 'pool', label: 'Swimming Pool', icon: Waves },
    { id: 'laundry', label: 'Laundry Area', icon: Home },
    { id: 'security', label: '24/7 Security', icon: Home },
    { id: 'gym', label: 'Gym/Fitness Center', icon: Home }
  ];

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

  // Property form handlers
  const handlePropertyFormChange = (e) => {
    const { name, value } = e.target;
    setPropertyForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmenityToggle = (amenityId) => {
    setPropertyForm(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      preview: URL.createObjectURL(file)
    }));
    setUploadedImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (imageId) => {
    setUploadedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Property listing submitted:', { ...propertyForm, images: uploadedImages });
    alert('Property listing submitted successfully!');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <h3>Basic Information</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Property Title *</label>
                <input
                  type="text"
                  name="title"
                  value={propertyForm.title}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., Cozy Studio near UST with WiFi"
                  required
                />
              </div>
              
              <div className="form-group full-width">
                <label>Property Description *</label>
                <textarea
                  name="description"
                  value={propertyForm.description}
                  onChange={handlePropertyFormChange}
                  placeholder="Describe your property in detail..."
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label>Property Type *</label>
                <select
                  name="propertyType"
                  value={propertyForm.propertyType}
                  onChange={handlePropertyFormChange}
                  required
                >
                  <option value="">Select Property Type</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Location (Area/City) *</label>
                <input
                  type="text"
                  name="location"
                  value={propertyForm.location}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., Malate, Manila"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Complete Address *</label>
                <input
                  type="text"
                  name="address"
                  value={propertyForm.address}
                  onChange={handlePropertyFormChange}
                  placeholder="Street address, building name, etc."
                  required
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <h3>Pricing & Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Rental Price *</label>
                <input
                  type="number"
                  name="price"
                  value={propertyForm.price}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 8000"
                  required
                />
              </div>

              <div className="form-group">
                <label>Price Type *</label>
                <select
                  name="priceType"
                  value={propertyForm.priceType}
                  onChange={handlePropertyFormChange}
                  required
                >
                  {priceTypes.map(type => (
                    <option key={type.toLowerCase()} value={type.toLowerCase()}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Security Deposit</label>
                <input
                  type="number"
                  name="deposit"
                  value={propertyForm.deposit}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 8000"
                />
              </div>

              <div className="form-group">
                <label>Advance Payment</label>
                <input
                  type="number"
                  name="advancePayment"
                  value={propertyForm.advancePayment}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 8000"
                />
              </div>

              <div className="form-group">
                <label>Minimum Stay (months)</label>
                <input
                  type="number"
                  name="minimumStay"
                  value={propertyForm.minimumStay}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 6"
                />
              </div>

              <div className="form-group">
                <label>Bedrooms</label>
                <input
                  type="number"
                  name="bedrooms"
                  value={propertyForm.bedrooms}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 1"
                />
              </div>

              <div className="form-group">
                <label>Bathrooms</label>
                <input
                  type="number"
                  name="bathrooms"
                  value={propertyForm.bathrooms}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 1"
                />
              </div>

              <div className="form-group">
                <label>Area (sqm)</label>
                <input
                  type="number"
                  name="area"
                  value={propertyForm.area}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 25"
                />
              </div>

              <div className="form-group">
                <label>Floor</label>
                <input
                  type="number"
                  name="floor"
                  value={propertyForm.floor}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 5"
                />
              </div>

              <div className="form-group">
                <label>Total Floors</label>
                <input
                  type="number"
                  name="totalFloors"
                  value={propertyForm.totalFloors}
                  onChange={handlePropertyFormChange}
                  placeholder="e.g., 10"
                />
              </div>

              <div className="form-group">
                <label>Furnishing</label>
                <select
                  name="furnishing"
                  value={propertyForm.furnishing}
                  onChange={handlePropertyFormChange}
                >
                  {furnishingOptions.map(option => (
                    <option key={option.toLowerCase().replace(' ', '-')} value={option.toLowerCase().replace(' ', '-')}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Gender Preference</label>
                <select
                  name="genderPreference"
                  value={propertyForm.genderPreference}
                  onChange={handlePropertyFormChange}
                >
                  {genderOptions.map(option => (
                    <option key={option.toLowerCase().replace(' ', '-')} value={option.toLowerCase().replace(' ', '-')}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <h3>Amenities & Features</h3>
            <div className="amenities-grid">
              {amenitiesList.map(amenity => {
                const IconComponent = amenity.icon;
                const isSelected = propertyForm.amenities.includes(amenity.id);
                return (
                  <div
                    key={amenity.id}
                    className={`amenity-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleAmenityToggle(amenity.id)}
                  >
                    <IconComponent size={24} />
                    <span>{amenity.label}</span>
                    {isSelected && <CheckCircle size={16} />}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <h3>Photos & Contact Information</h3>
            
            <div className="photos-section">
              <h4>Property Photos *</h4>
              <div className="upload-area">
                <input
                  type="file"
                  id="image-upload"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                <label htmlFor="image-upload" className="upload-btn">
                  <Upload size={24} />
                  <span>Upload Photos</span>
                  <small>Add at least 3 photos (max 10)</small>
                </label>
              </div>
              
              {uploadedImages.length > 0 && (
                <div className="uploaded-images">
                  {uploadedImages.map(image => (
                    <div key={image.id} className="image-preview">
                      <img src={image.preview} alt="Property" />
                      <button
                        type="button"
                        className="remove-image"
                        onClick={() => removeImage(image.id)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Owner/Landlord Name *</label>
                <input
                  type="text"
                  name="ownerName"
                  value={propertyForm.ownerName}
                  onChange={handlePropertyFormChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Number *</label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={propertyForm.contactNumber}
                  onChange={handlePropertyFormChange}
                  placeholder="09171234567"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={propertyForm.email}
                  onChange={handlePropertyFormChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="postmyproperty-container">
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
            <li><Link to="/post" className="active">Post My Property</Link></li>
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
          <h1 className="hero-title">Post Your Property</h1>
          <p className="hero-subtitle">
            List your property and connect with qualified tenants in minutes
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="form-section">
        <div className="form-container">
          {/* Progress Steps */}
          <div className="progress-steps">
            {[1, 2, 3, 4].map(step => (
              <div
                key={step}
                className={`step ${currentStep >= step ? 'active' : ''} ${currentStep === step ? 'current' : ''}`}
              >
                <div className="step-number">{step}</div>
                <div className="step-label">
                  {step === 1 && 'Basic Info'}
                  {step === 2 && 'Pricing'}
                  {step === 3 && 'Amenities'}
                  {step === 4 && 'Photos & Contact'}
                </div>
              </div>
            ))}
          </div>

          {/* Form Content */}
          <div className="form-content">
            <form onSubmit={handleSubmit}>
              {renderStepContent()}
              
              {/* Navigation Buttons */}
              <div className="form-navigation">
                {currentStep > 1 && (
                  <button
                    type="button"
                    className="nav-btn prev-btn"
                    onClick={handlePrevStep}
                  >
                    <ArrowLeft size={16} />
                    Previous
                  </button>
                )}
                
                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    className="nav-btn next-btn"
                    onClick={handleNextStep}
                  >
                    Next
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button type="submit" className="nav-btn submit-btn">
                    <Send size={16} />
                    Submit Listing
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <h2>Why List with UniLiving?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Users size={32} />
              </div>
              <h3>Reach More Tenants</h3>
              <p>Connect with thousands of students and professionals looking for rentals</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">
                <Shield size={32} />
              </div>
              <h3>Verified Listings</h3>
              <p>Build trust with verified property listings and secure transactions</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">
                <TrendingUp size={32} />
              </div>
              <h3>Maximize Revenue</h3>
              <p>Set competitive prices and get the best returns on your investment</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon">
                <MessageCircle size={32} />
              </div>
              <h3>Easy Management</h3>
              <p>Manage inquiries, viewings, and contracts all in one place</p>
            </div>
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

export default PostMyProperty;
