import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/unihome.css';
import heroVideo from '../videos/bg vid header.mp4';

// Import all images from picture school folder
import ustImage from '../picture school/ust.jpg';
import dlsuImage from '../picture school/dlsu.png';
import feuImage from '../picture school/feu pic.jpg';
import upmImage from '../picture school/upm.png';
import pupImage from '../picture school/pup.png';
import numImage from '../picture school/num.jpg';
import admuImage from '../picture school/admu.png';
import upddImage from '../picture school/updd.jpg';
import csbImage from '../picture school/csb.jpg';
import { 
  Search, 
  TrendingUp, 
  MapPin, 
  Heart, 
  Wifi, 
  Snowflake, 
  Refrigerator, 
  ChefHat, 
  ParkingCircle, 
  ArrowUp, 
  BookOpen, 
  Mic, 
  Home, 
  Waves, 
  ChevronLeft, 
  ChevronRight,
  User,
  X,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Square
} from 'lucide-react';

const UniHome = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [registerForm, setRegisterForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPropertyDetails, setShowPropertyDetails] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [inquiryTab, setInquiryTab] = useState('inquire'); // 'inquire' or 'schedule'
  const [inquiryForm, setInquiryForm] = useState({
    subunit: '',
    moveIn: '',
    moveOut: '',
    message: ''
  });

  const getAmenityIcon = (iconType) => {
    const iconMap = {
      'wifi': Wifi,
      'aircon': Snowflake,
      'fridge': Refrigerator,
      'kitchen': ChefHat,
      'parking': ParkingCircle,
      'elevator': ArrowUp,
      'study': BookOpen,
      'ktv': Mic,
      'community': Home,
      'pool': Waves
    };
    const IconComponent = iconMap[iconType] || Home;
    return <IconComponent size={24} />;
  };

  const priceFilters = [
    { icon: '₱', label: 'Below ₱5,000' },
    { icon: '₱₱', label: '₱5,001 to ₱10,000' },
    { icon: '₱₱₱', label: '₱10,001 to ₱20,000' },
    { icon: '₱₱₱₱', label: 'Above ₱20,000' }
  ];

  const amenities = [
    { icon: 'wifi', label: 'Wifi / Internet' },
    { icon: 'aircon', label: 'Aircon' },
    { icon: 'fridge', label: 'Refrigerator' },
    { icon: 'kitchen', label: 'Kitchen' },
    { icon: 'parking', label: 'Parking' },
    { icon: 'elevator', label: 'Elevator' },
    { icon: 'study', label: 'Study Hub' },
    { icon: 'ktv', label: 'KTV Room' },
    { icon: 'community', label: 'Community Area' },
    { icon: 'pool', label: 'Swimming Pool' }
  ];

  // Combine price filters and amenities into a single horizontal list
  const combinedItems = [
    ...priceFilters.map((p) => ({ type: 'price', icon: p.icon, label: p.label })),
    ...amenities.map((a) => ({ type: 'amenity', icon: a.icon, label: a.label }))
  ];

  const ITEMS_PER_PAGE = 8;
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = Math.max(0, combinedItems.length - ITEMS_PER_PAGE);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(maxIndex, prevIndex + 1));
  };

  const universities = [
    {
      name: 'Bonifacio High Street - BGC, Taguig',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
      label: 'Explore Shopping Mall'
    },
    {
      name: 'Far Eastern University (FEU)',
      image: feuImage,
      label: 'Explore University'
    },
    {
      name: 'De La Salle University - Manila',
      image: dlsuImage,
      label: 'Explore University'
    },
    {
      name: 'University Of Santo Tomas (UST)',
      image: ustImage,
      label: 'Explore University'
    },
    {
      name: 'University Of The Philippines - Manila (UPM)',
      image: upmImage,
      label: 'Explore University'
    },
    {
      name: 'Polytechnic University Of The Philippines (PUP)',
      image: pupImage,
      label: 'Explore University'
    },
    {
      name: 'National University - Manila',
      image: numImage,
      label: 'Explore University'
    },
    {
      name: 'Ateneo de Manila University',
      image: admuImage,
      label: 'Explore University'
    },
    {
      name: 'University of the Philippines - Diliman',
      image: upddImage,
      label: 'Explore University'
    }
  ];

  // University carousel state
  const [uniCurrentIndex, setUniCurrentIndex] = useState(0);
  
  // Calculate cards per view based on screen size
  const getCardsPerView = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1200) return 2;
    return 3;
  };
  
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView());
  const uniMaxIndex = Math.max(0, universities.length - cardsPerView);

  const handleUniNext = () => {
    setUniCurrentIndex((prevIndex) => Math.min(uniMaxIndex, prevIndex + 1));
  };

  // Update cards per view on window resize
  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView());
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleUniPrev = () => {
    setUniCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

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
    // Handle login logic here
    console.log('Login attempt:', loginForm);
    setShowLoginModal(false);
  };

  const handleCloseModal = () => {
    setShowLoginModal(false);
    setLoginForm({ email: '', password: '' });
    setShowPassword(false);
  };

  const handleCloseForgotPasswordModal = () => {
    setShowForgotPasswordModal(false);
    setForgotPasswordEmail('');
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    // Handle forgot password logic here
    console.log('Password reset requested for:', forgotPasswordEmail);
    setShowForgotPasswordModal(false);
    setForgotPasswordEmail('');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const handleForgotPasswordBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseForgotPasswordModal();
    }
  };

  const handleForgotPasswordLinkClick = (e) => {
    e.preventDefault();
    setShowLoginModal(false);
    setShowForgotPasswordModal(true);
  };

  const handleBackToLogin = () => {
    setShowForgotPasswordModal(false);
    setShowLoginModal(true);
  };

  // Register modal handlers
  const handleRegisterFormChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Basic client-side check; real validation can be added later
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    console.log('Register attempt:', registerForm);
    setShowRegisterModal(false);
    setRegisterForm({ firstName: '', lastName: '', mobile: '', email: '', password: '', confirmPassword: '' });
  };

  const handleCloseRegisterModal = () => {
    setShowRegisterModal(false);
  };

  const handleRegisterBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCloseRegisterModal();
    }
  };

  const handleGoToRegister = (e) => {
    e.preventDefault();
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const handleBackToLoginFromRegister = (e) => {
    e.preventDefault();
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  // Property details handlers
  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setShowPropertyDetails(true);
  };

  const handleClosePropertyDetails = () => {
    setShowPropertyDetails(false);
    setSelectedProperty(null);
    setInquiryTab('inquire');
    setInquiryForm({ subunit: '', moveIn: '', moveOut: '', message: '' });
  };

  const handlePropertyDetailsBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClosePropertyDetails();
    }
  };

  const handleInquiryFormChange = (e) => {
    const { name, value } = e.target;
    setInquiryForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    console.log('Inquiry submitted:', inquiryForm);
    // Handle inquiry submission here
    alert('Inquiry sent successfully!');
    handleClosePropertyDetails();
  };

  const propertyListings = [
    {
      id: 629,
      title: 'Apartment Units for Rent in Alabang near Molito, Alabang Town Center',
      location: '15 Crus Subdivision, Las Piñas',
      price: '₱24,000',
      priceType: 'monthly',
      originalPrice: '₱40,000',
      available: 7,
      verified: true,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      isFavorite: false,
      // Extended details for property modal
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop'
      ],
      highlights: [
        { icon: 'verified', label: 'Verified Listing', color: 'green' },
        { icon: 'deposit', label: '1 Month Deposit', color: 'blue' },
        { icon: 'pets', label: 'Pets Allowed', color: 'purple' },
        { icon: 'gender', label: 'All Genders', color: 'orange' }
      ],
      fullDescription: 'Modern apartment units located in the heart of Alabang, just minutes away from Molito and Alabang Town Center. These fully furnished units offer the perfect blend of comfort and convenience for students and young professionals.',
      features: [
        { icon: 'community', label: 'Community Area' },
        { icon: 'commercial', label: 'Commercial Spaces' },
        { icon: 'study', label: 'Study Hub' }
      ],
      paymentTerms: [
        { icon: 'advance', label: 'Advance Payments: 1 month' },
        { icon: 'deposit', label: 'Security Deposit: 1 month' },
        { icon: 'minimum', label: 'Minimum Stay: 6 months' }
      ],
      availableRooms: [
        {
          id: 1,
          title: 'Studio Unit A',
          image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
          price: 24000,
          priceType: 'monthly',
          details: [
            { icon: 'bed', label: 'Fully Furnished' },
            { icon: 'area', label: '25 Sqm' },
            { icon: 'gender', label: 'All Genders' },
            { icon: 'bath', label: 'Private Bathroom' }
          ]
        }
      ],
      ownerActive: '3 days ago',
      lastUpdated: '7 days ago'
    },
    {
      id: 408,
      title: 'VICTORIA DE MANILA 2: Condo Bed Space for Female',
      location: 'Barangay 689, Malate',
      price: '₱4,200',
      priceType: 'monthly',
      originalPrice: '₱5,200',
      available: 5,
      verified: true,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      isFavorite: false,
      // Extended details for property modal
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop'
      ],
      highlights: [
        { icon: 'verified', label: 'Verified Listing', color: 'green' },
        { icon: 'deposit', label: '1 Month Deposit', color: 'blue' },
        { icon: 'pets', label: 'No Pets', color: 'purple' },
        { icon: 'gender', label: 'Female Only', color: 'orange' }
      ],
      fullDescription: 'Clean and secure bedspace in a well-maintained condominium located in the heart of Malate. Perfect for female students and professionals looking for a safe and comfortable living space.',
      features: [
        { icon: 'community', label: 'Community Area' },
        { icon: 'study', label: 'Study Hub' },
        { icon: 'security', label: '24/7 Security' }
      ],
      paymentTerms: [
        { icon: 'advance', label: 'Advance Payments: 1 month' },
        { icon: 'deposit', label: 'Security Deposit: 1 month' },
        { icon: 'minimum', label: 'Minimum Stay: 3 months' }
      ],
      availableRooms: [
        {
          id: 1,
          title: 'Bedspace A',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
          price: 4200,
          priceType: 'monthly',
          details: [
            { icon: 'bed', label: 'Fully Furnished' },
            { icon: 'area', label: '8 Sqm' },
            { icon: 'gender', label: 'Female Only' },
            { icon: 'bath', label: 'Shared Bathroom' }
          ]
        }
      ],
      ownerActive: '2 days ago',
      lastUpdated: '5 days ago'
    },
    {
      id: 850,
      title: 'Female units in Malate Manila (Bedspace)',
      location: 'Malate, Manila',
      price: '₱750',
      priceType: 'daily',
      originalPrice: '₱1,000',
      available: 2,
      verified: true,
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop',
      isFavorite: false,
      // Extended details for property modal
      images: [
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop'
      ],
      highlights: [
        { icon: 'verified', label: 'Verified Listing', color: 'green' },
        { icon: 'deposit', label: 'No Deposit', color: 'blue' },
        { icon: 'pets', label: 'No Pets', color: 'purple' },
        { icon: 'gender', label: 'Female Only', color: 'orange' }
      ],
      fullDescription: 'Affordable daily rental for short-term stays in Malate, Manila. Clean and comfortable bedspace perfect for students or professionals on temporary assignments.',
      features: [
        { icon: 'wifi', label: 'Free WiFi' },
        { icon: 'security', label: '24/7 Security' },
        { icon: 'study', label: 'Study Area' }
      ],
      paymentTerms: [
        { icon: 'advance', label: 'Advance Payments: None' },
        { icon: 'deposit', label: 'Security Deposit: None' },
        { icon: 'minimum', label: 'Minimum Stay: 1 day' }
      ],
      availableRooms: [
        {
          id: 1,
          title: 'Daily Bedspace',
          image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop',
          price: 750,
          priceType: 'daily',
          details: [
            { icon: 'bed', label: 'Basic Furnished' },
            { icon: 'area', label: '6 Sqm' },
            { icon: 'gender', label: 'Female Only' },
            { icon: 'bath', label: 'Shared Bathroom' }
          ]
        }
      ],
      ownerActive: '1 day ago',
      lastUpdated: '3 days ago'
    },
    {
      id: 849,
      title: 'Cozy, Stylish & Secured Condo for Rent for Female near DLSU',
      location: 'Malate, Manila',
      price: '₱7,000',
      priceType: 'monthly',
      originalPrice: '₱9,000',
      available: 3,
      verified: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      isFavorite: false,
      // Extended details for property modal
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop'
      ],
      highlights: [
        { icon: 'verified', label: 'Verified Listing', color: 'green' },
        { icon: 'deposit', label: '1 Month Deposit', color: 'blue' },
        { icon: 'pets', label: 'No Pets', color: 'purple' },
        { icon: 'gender', label: 'Female Only', color: 'orange' }
      ],
      fullDescription: 'Beautifully designed room in a secure building walking distance to DLSU. This cozy and stylish space offers modern amenities and a comfortable living environment for female students.',
      features: [
        { icon: 'community', label: 'Community Area' },
        { icon: 'study', label: 'Study Hub' },
        { icon: 'security', label: '24/7 Security' }
      ],
      paymentTerms: [
        { icon: 'advance', label: 'Advance Payments: 1 month' },
        { icon: 'deposit', label: 'Security Deposit: 1 month' },
        { icon: 'minimum', label: 'Minimum Stay: 6 months' }
      ],
      availableRooms: [
        {
          id: 1,
          title: 'Private Room A',
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
          price: 7000,
          priceType: 'monthly',
          details: [
            { icon: 'bed', label: 'Fully Furnished' },
            { icon: 'area', label: '15 Sqm' },
            { icon: 'gender', label: 'Female Only' },
            { icon: 'bath', label: 'Private Bathroom' }
          ]
        }
      ],
      ownerActive: '4 days ago',
      lastUpdated: '6 days ago'
    },
    {
      id: 848,
      title: 'Bedspace for rent in Malate Manila',
      location: 'Malate, Manila',
      price: '₱700',
      priceType: 'daily',
      originalPrice: '₱970',
      available: 4,
      verified: true,
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 847,
      title: 'Mandaluyong Bedspace / Solo room / Condo4sharing',
      location: 'Shaw Boulevard, Mandaluyong city',
      price: '₱4,800',
      priceType: 'monthly',
      originalPrice: '₱6,000',
      available: 4,
      verified: true,
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 840,
      title: 'Male Condo Sharing/Bedspace in Vista del Residences (Near DLSU)',
      location: '729, Manila',
      price: '₱8,000',
      priceType: 'monthly',
      originalPrice: '₱10,000',
      available: 3,
      verified: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 839,
      title: 'ROBINSONS ADRIATICO 1-Bedroom Condo Unit for Rent',
      location: '669, Manila',
      price: '₱38,000',
      priceType: 'monthly',
      originalPrice: '₱45,000',
      available: 2,
      verified: true,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 846,
      title: 'Studio Unit for Rent for 4 pax in Paranaque',
      location: 'Moonwalk, Paranaque',
      price: '₱1,300',
      priceType: 'daily',
      originalPrice: '₱1,800',
      available: 3,
      verified: true,
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 821,
      title: 'MOA Staycation/Condotel/PASAY',
      location: '1300, Pasay',
      price: '₱2,000',
      priceType: 'daily',
      originalPrice: '₱2,500',
      available: 1,
      verified: true,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 1,
      title: 'Female Dormitory Bedspace for Rent near UST and U-BELT',
      location: 'Barangay 465, Manila',
      price: '₱6,500',
      priceType: 'monthly',
      originalPrice: '₱8,000',
      available: 6,
      verified: true,
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=300&fit=crop',
      isFavorite: false
    },
    {
      id: 836,
      title: 'Fully furnished STUDIO with PARKING in The Camden Place',
      location: 'Malate, Manila',
      price: '₱25,000',
      priceType: 'monthly',
      originalPrice: '₱30,000',
      available: 2,
      verified: true,
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&h=300&fit=crop',
      isFavorite: false
    }
  ];

  return (
    <div className="unihome-container">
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
              <Link to="/how" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">How It Works</Link>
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

      {/* Hero + Filters block with shared video background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-purple-900/60 to-indigo-900/70"></div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          {/* Hero Section */}
          <section className="text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                Find rooms for rent with{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                UniLiving
                </span>
              </h1>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-2">
                  <div className="flex items-center">
                    <Search className="search-icon text-gray-400 ml-4" size={24} />
                    <input
                      type="text"
                      placeholder="Where do you want to stay?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 px-4 py-4 text-lg bg-transparent border-none outline-none placeholder-gray-500"
                    />
                    <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform">
                      <Search size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Quick Links */}
              <div className="flex flex-wrap justify-center gap-6">
                <a href="#trending" className="group flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                  <TrendingUp size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">Trending Rentals</span>
                </a>
                <a href="#advanced" className="group flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                  <Search size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">Advanced Search</span>
                </a>
                <a href="#maps" className="group flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                  <MapPin size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">View Maps</span>
                </a>
                <Link to="/safety" className="group flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                  <Heart size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">Safety Guidelines</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Combined Price Filters + Amenities Horizontal with Arrows */}
          <section className="mt-16 mb-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Filter by Budget and Amenities</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            
            <div className="relative max-w-6xl mx-auto">
              <button 
                onClick={handlePrev} 
                disabled={currentIndex === 0} 
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                <ChevronLeft size={24} />
              </button>
              
              <div className="overflow-hidden mx-16">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ 
                    transform: `translateX(-${currentIndex * (160 + 20)}px)`
                  }}
                >
                  {combinedItems.map((item, index) => (
                    <button 
                      key={index} 
                      className={`flex-shrink-0 w-40 h-32 mx-2.5 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 transform ${
                        item.type === 'price' 
                          ? 'bg-gradient-to-br from-blue-500/30 to-purple-600/30 border border-white/20 hover:from-blue-500/40 hover:to-purple-600/40' 
                          : 'bg-gradient-to-br from-green-500/30 to-teal-600/30 border border-white/20 hover:from-green-500/40 hover:to-teal-600/40'
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center h-full p-4">
                        <div className={`text-3xl mb-3 ${item.type === 'price' ? 'text-blue-300' : 'text-green-300'}`}>
                          {item.type === 'price' ? item.icon : getAmenityIcon(item.icon)}
                        </div>
                        <span className="text-white font-medium text-sm text-center leading-tight">
                          {item.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={handleNext} 
                disabled={currentIndex >= maxIndex} 
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </section>
        </div>
      </section>

      {/* Universities/Locations */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular Universities & Locations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover amazing accommodations near your favorite universities and prime locations
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="relative">
            <button 
              onClick={handleUniPrev} 
              disabled={uniCurrentIndex === 0} 
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg text-gray-700 p-3 rounded-full hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>
          
          <div className="overflow-hidden mx-16">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${uniCurrentIndex * (380 + 24)}px)`
              }}
            >
              <div className="flex-shrink-0 w-96 h-80 mx-3 rounded-3xl overflow-hidden shadow-2xl group">
                <video 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-purple-900/70"></div>
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <span className="text-2xl font-bold">ᗺ</span>
                    </div>
                    <span className="text-2xl font-bold">UniLiving</span>
                  </div>
                  <div className="text-center mb-8">
                    <p className="text-2xl font-light mb-2">building for</p>
                    <p className="text-2xl font-light">the future</p>
                  </div>
                  <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 hover:scale-105 transform">
                    Learn More
                  </button>
                </div>
              </div>

              {universities.map((uni, index) => (
                <div key={index} className="flex-shrink-0 w-96 h-80 mx-3 rounded-3xl overflow-hidden shadow-2xl group hover:shadow-3xl transition-all duration-300 hover:scale-105 transform">
                  <div className="relative w-full h-full">
                    <img src={uni.image} alt={uni.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-4">{uni.name}</h3>
                      <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform">
                        {uni.label}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleUniNext} 
            disabled={uniCurrentIndex >= uniMaxIndex} 
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white shadow-lg text-gray-700 p-3 rounded-full hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
          </div>
        </div>
      </section>

      {/* Property Listings */}
      <section className="listings-section">
        <h2 className="section-title">Explore Rentals</h2>
        <div className="listings-grid">
          {propertyListings.map((property, index) => (
            <div key={index} className="property-card" onClick={() => handleViewDetails(property)}>
              <div className="property-image-wrapper">
                {property.verified && (
                  <div className="verified-badge">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill="white"/>
                      <path d="M6 8L7.5 9.5L10 6.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Verified</span>
                  </div>
                )}
                <button className="favorite-btn">
                  <Heart size={20} fill={property.isFavorite ? "#3b82f6" : "none"} color={property.isFavorite ? "#3b82f6" : "white"} />
                </button>
                <div className="dormy-badge">
                  <span className="dormy-icon">ᗺ</span>
                  <span>UniLiving {property.id}</span>
                </div>
                <img src={property.image} alt={property.title} />
              </div>
              <div className="property-content">
                <h3 className="property-title">{property.title}</h3>
                <p className="property-location">{property.location}</p>
                <div className="property-footer">
                  <div className="price-info">
                    <span className="original-price">{property.originalPrice}</span>
                    <div className="current-price-wrapper">
                      <span className="property-price">{property.price}</span>
                      <span className="price-type">{property.priceType}</span>
                    </div>
                  </div>
                  <div className="availability-info">
                    <span className="available-count">{property.available} Available</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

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
              
              <div className="forgot-password">
                <a href="#forgot" onClick={handleForgotPasswordLinkClick}>Forgot Password?</a>
              </div>
              
              <button type="submit" className="login-btn">
                Log In
              </button>
            </form>
            
            <div className="modal-footer">
              <p>Not registered yet? <a href="#register" onClick={handleGoToRegister}>Create an account here</a></p>
            </div>
          </div>
        </div>
      )}

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="modal-backdrop" onClick={handleForgotPasswordBackdropClick}>
          <div className="forgot-password-modal">
            <div className="modal-header">
              <div className="modal-logo">
                <span className="modal-logo-icon">ᗺ</span>
                <span className="modal-logo-text">UniLiving</span>
              </div>
            </div>
            
            <form className="forgot-password-form" onSubmit={handleForgotPasswordSubmit}>
              <div className="form-group">
                <label htmlFor="forgot-email">Email Address</label>
                <input
                  type="email"
                  id="forgot-email"
                  name="email"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  placeholder="Type your email address here"
                  required
                />
                <p className="instruction-text">
                  Please provide the email address of the account you would like to recover.
                </p>
              </div>
              
              <button type="submit" className="reset-password-btn">
                Reset Password
              </button>
            </form>
            
            <div className="modal-footer-navigation">
              <button className="nav-link-btn" onClick={handleBackToLogin}>
                <ArrowLeft size={16} />
                Login
              </button>
              <button className="nav-link-btn" onClick={() => window.open('#register', '_blank')}>
                Create an Account
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="modal-backdrop" onClick={handleRegisterBackdropClick}>
          <div className="login-modal">
            <div className="modal-header">
              <div className="modal-logo">
                <span className="modal-logo-icon">ᗺ</span>
                <span className="modal-logo-text">UniLiving</span>
              </div>
              <button className="close-btn" onClick={handleCloseRegisterModal}>
                <X size={20} />
              </button>
            </div>

            <form className="login-form" onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label htmlFor="firstName">Firstname</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={registerForm.firstName}
                  onChange={handleRegisterFormChange}
                  placeholder="Juan"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Lastname</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={registerForm.lastName}
                  onChange={handleRegisterFormChange}
                  placeholder="Dela Cruz"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="mobile">Mobile Number</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={registerForm.mobile}
                  onChange={handleRegisterFormChange}
                  placeholder="09171234567"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="reg-email">Email Address</label>
                <input
                  type="email"
                  id="reg-email"
                  name="email"
                  value={registerForm.email}
                  onChange={handleRegisterFormChange}
                  placeholder="Type your email address here"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="reg-password">Password</label>
                <input
                  type="password"
                  id="reg-password"
                  name="password"
                  value={registerForm.password}
                  onChange={handleRegisterFormChange}
                  placeholder="Type your strong password here"
                  required
                  minLength={6}
                />
                <p className="instruction-text">Password must be at least 6 characters in length.</p>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Retype Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={registerForm.confirmPassword}
                  onChange={handleRegisterFormChange}
                  placeholder="Retype your password here"
                  required
                />
              </div>

              <p className="instruction-text" style={{ marginTop: '4px' }}>
                By signing up for a UniLiving Account, you agree to our <a href="#tos" onClick={(e)=>e.preventDefault()}>Terms of Service</a> and <a href="#privacy" onClick={(e)=>e.preventDefault()}>Privacy Policy</a>
              </p>

              <button type="submit" className="login-btn">
                Create Account
              </button>
            </form>

            <div className="modal-footer">
              <p>Already have an account? <a href="#login" onClick={handleBackToLoginFromRegister}>Log in here</a></p>
            </div>
          </div>
        </div>
      )}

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

      {/* Property Details Modal */}
      {showPropertyDetails && selectedProperty && (
        <div className="property-details-backdrop" onClick={handlePropertyDetailsBackdropClick}>
          <div className="property-details-modal">
            <div className="property-details-header">
              <div className="property-details-nav">
                <button className="back-btn" onClick={handleClosePropertyDetails}>
                  <ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} />
                  Back to Search
                </button>
                <div className="property-details-actions">
                  <button className="share-btn">
                    <Square size={20} />
                  </button>
                  <button className="favorite-btn">
                    <Heart size={20} fill={selectedProperty.isFavorite ? "#3b82f6" : "none"} color={selectedProperty.isFavorite ? "#3b82f6" : "#64748b"} />
                  </button>
                </div>
              </div>
            </div>

            <div className="property-details-content">
              <div className="property-details-main">
                {/* Main Image */}
                <div className="property-main-image">
                  <img src={selectedProperty.images ? selectedProperty.images[0] : selectedProperty.image} alt={selectedProperty.title} />
                </div>

                {/* Image Gallery */}
                {selectedProperty.images && selectedProperty.images.length > 1 && (
                  <div className="property-image-gallery">
                    {selectedProperty.images.slice(1, 5).map((image, index) => (
                      <div key={index} className="gallery-thumbnail">
                        <img src={image} alt={`${selectedProperty.title} ${index + 2}`} />
                      </div>
                    ))}
                  </div>
                )}

                {/* Property Info */}
                <div className="property-info-section">
                  <div className="property-badge">
                    <span className="dormy-icon">ᗺ</span>
                    <span>UniLiving {selectedProperty.id}</span>
                    {selectedProperty.verified && (
                      <div className="verified-badge">
                        <CheckCircle size={12} />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  <h1 className="property-title">{selectedProperty.title}</h1>
                  <p className="property-location">
                    <MapPin size={16} />
                    {selectedProperty.location}
                  </p>

                  {/* Highlights */}
                  {selectedProperty.highlights && (
                    <div className="property-highlights">
                      {selectedProperty.highlights.map((highlight, index) => (
                        <div key={index} className={`highlight-badge ${highlight.color}`}>
                          <CheckCircle size={14} />
                          <span>{highlight.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <div className="property-description">
                    <h3>DESCRIPTION</h3>
                    <p>{selectedProperty.fullDescription || selectedProperty.description}</p>
                  </div>

                  {/* Features & Amenities */}
                  {selectedProperty.features && (
                    <div className="property-features">
                      <h3>FEATURES & AMENITIES</h3>
                      <div className="features-grid">
                        {selectedProperty.features.map((feature, index) => (
                          <div key={index} className="feature-item">
                            {getAmenityIcon(feature.icon)}
                            <span>{feature.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Payment Terms */}
                  {selectedProperty.paymentTerms && (
                    <div className="payment-terms">
                      <h3>PAYMENT TERMS</h3>
                      <div className="payment-terms-list">
                        {selectedProperty.paymentTerms.map((term, index) => (
                          <div key={index} className="payment-term-item">
                            <CheckCircle size={16} />
                            <span>{term.label}</span>
                          </div>
                        ))}
                      </div>
                      <p className="payment-note">
                        Exact payment terms are available on the details page of rentals below. Click More Details for more information.
                      </p>
                    </div>
                  )}

                  {/* Available Rooms */}
                  {selectedProperty.availableRooms && (
                    <div className="available-rooms">
                      <h3>AVAILABLE ROOMS</h3>
                      <div className="rooms-grid">
                        {selectedProperty.availableRooms.map((room) => (
                          <div key={room.id} className="room-card">
                            <div className="room-image">
                              <img src={room.image} alt={room.title} />
                            </div>
                            <div className="room-details">
                              <h4>{room.title}</h4>
                              <div className="room-features">
                                {room.details.map((detail, index) => (
                                  <div key={index} className="room-feature">
                                    {getAmenityIcon(detail.icon)}
                                    <span>{detail.label}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="room-price">
                                ₱{room.price.toLocaleString()} /{room.priceType}
                              </div>
                              <button className="more-details-btn">
                                More Details
                                <ArrowRight size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="property-details-sidebar">
                {/* Price */}
                <div className="property-price-section">
                  <div className="price-display">
                    <span className="price-label">starts at</span>
                    <span className="price-amount">₱{selectedProperty.price.replace('₱', '').replace(',', '')} {selectedProperty.priceType}</span>
                  </div>
                  <div className="property-actions">
                    <button className="share-btn">
                      <Square size={20} />
                    </button>
                    <button className="favorite-btn">
                      <Heart size={20} fill={selectedProperty.isFavorite ? "#3b82f6" : "none"} color={selectedProperty.isFavorite ? "#3b82f6" : "#64748b"} />
                    </button>
                  </div>
                </div>

                {/* Activity Info */}
                <div className="activity-info">
                  <p>Owner of this listing was active {selectedProperty.ownerActive || '3 days ago'}. This listing was updated {selectedProperty.lastUpdated || '7 days ago'}.</p>
                  <Link to="/safety" className="safety-link">Learn more about our Safety Guidelines.</Link>
                </div>

                {/* Compare */}
                <div className="compare-section">
                  <div className="compare-box">
                    <div className="compare-content">
                      <img src={selectedProperty.image} alt="Compare" />
                      <div className="compare-arrows">
                        <ArrowRight size={16} />
                        <div className="plus-icon">+</div>
                      </div>
                    </div>
                    <div className="compare-text">
                      <h4>Compare This Listing</h4>
                      <p>Find the best deal for you!</p>
                    </div>
                  </div>
                </div>

                {/* Reserve */}
                <div className="reserve-section">
                  <div className="reserve-box">
                    <div className="reserve-content">
                      <div className="reserve-icons">
                        <Square size={20} />
                        <Search size={20} />
                        <Home size={20} />
                      </div>
                      <div className="reserve-text">
                        <h4>Reserve Now Here!</h4>
                        <p>Secure your perfect property instantly with our hassle-free reservation option.</p>
                      </div>
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </div>

                {/* Inquiry Form */}
                <div className="inquiry-section">
                  <div className="inquiry-tabs">
                    <button 
                      className={`inquiry-tab ${inquiryTab === 'inquire' ? 'active' : ''}`}
                      onClick={() => setInquiryTab('inquire')}
                    >
                      Inquire
                    </button>
                    <button 
                      className={`inquiry-tab ${inquiryTab === 'schedule' ? 'active' : ''}`}
                      onClick={() => setInquiryTab('schedule')}
                    >
                      Schedule a Visit
                    </button>
                  </div>

                  {inquiryTab === 'inquire' && (
                    <form className="inquiry-form" onSubmit={handleInquirySubmit}>
                      <div className="inquiry-header">
                        <h4>Send an Inquiry</h4>
                        <p>Need clarifications about this listing?</p>
                      </div>

                      <div className="form-group">
                        <label>Select Subunit</label>
                        <select 
                          name="subunit" 
                          value={inquiryForm.subunit}
                          onChange={handleInquiryFormChange}
                          className="form-select"
                        >
                          <option value="">Select a Subunit</option>
                          {selectedProperty.availableRooms?.map(room => (
                            <option key={room.id} value={room.id}>{room.title}</option>
                          ))}
                        </select>
                      </div>

                      <div className="date-range">
                        <div className="form-group">
                          <label>Move-In</label>
                          <input 
                            type="date" 
                            name="moveIn" 
                            value={inquiryForm.moveIn}
                            onChange={handleInquiryFormChange}
                            className="form-input"
                          />
                        </div>
                        <div className="date-separator">
                          <ArrowRight size={16} />
                        </div>
                        <div className="form-group">
                          <label>Move-Out</label>
                          <input 
                            type="date" 
                            name="moveOut" 
                            value={inquiryForm.moveOut}
                            onChange={handleInquiryFormChange}
                            className="form-input"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Your Message to the Landlord</label>
                        <textarea 
                          name="message" 
                          value={inquiryForm.message}
                          onChange={handleInquiryFormChange}
                          placeholder="ex.: Do you offer discounts to students?"
                          className="form-textarea"
                          rows="4"
                        />
                      </div>

                      <div className="form-checkbox">
                        <input type="checkbox" id="terms" required />
                        <label htmlFor="terms">
                          I have read and agreed to the <a href="#terms">Terms</a>, <a href="#privacy">Privacy Policy</a>, and <Link to="/safety">Safety Guidelines</Link>.
                        </label>
                      </div>

                      <button type="submit" className="send-message-btn">
                        Send Message
                      </button>

                      <button type="button" className="schedule-visit-link" onClick={() => setInquiryTab('schedule')}>
                        Schedule a Visit
                      </button>
                    </form>
                  )}

                  {inquiryTab === 'schedule' && (
                    <div className="schedule-visit-form">
                      <div className="inquiry-header">
                        <h4>Schedule a Visit</h4>
                        <p>Book a viewing appointment with the property owner.</p>
                      </div>
                      <p>Schedule visit form would go here...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniHome;

