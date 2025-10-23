import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/findrentals.css';
import heroVideo from '../videos/bg vid header.mp4';
import { 
  Search, 
  MapPin, 
  Filter, 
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
  User,
  X,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Grid3X3,
  List,
  Star,
  CheckCircle,
  Clock,
  Users,
  Bed,
  Bath,
  Square,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Map,
  SortAsc,
  SortDesc
} from 'lucide-react';

const FindRentals = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [propertyType, setPropertyType] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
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
    return <IconComponent size={20} />;
  };

  const locations = [
    'Manila', 'Quezon City', 'Makati', 'Taguig', 'Pasig', 'Mandaluyong',
    'San Juan', 'Marikina', 'Las Piñas', 'Parañaque', 'Muntinlupa',
    'Caloocan', 'Malabon', 'Navotas', 'Valenzuela', 'Pateros'
  ];

  const propertyTypes = [
    'All Types', 'Bedspace', 'Room', 'Studio', '1-Bedroom', '2-Bedroom', '3-Bedroom', 'House'
  ];

  const amenities = [
    { id: 'wifi', label: 'WiFi/Internet', icon: 'wifi' },
    { id: 'aircon', label: 'Air Conditioning', icon: 'aircon' },
    { id: 'fridge', label: 'Refrigerator', icon: 'fridge' },
    { id: 'kitchen', label: 'Kitchen', icon: 'kitchen' },
    { id: 'parking', label: 'Parking', icon: 'parking' },
    { id: 'elevator', label: 'Elevator', icon: 'elevator' },
    { id: 'study', label: 'Study Area', icon: 'study' },
    { id: 'ktv', label: 'KTV Room', icon: 'ktv' },
    { id: 'community', label: 'Community Area', icon: 'community' },
    { id: 'pool', label: 'Swimming Pool', icon: 'pool' }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  const propertyListings = [
    {
      id: 629,
      title: 'Modern Apartment Units for Rent in Alabang near Molito, Alabang Town Center',
      location: '15 Crus Subdivision, Las Piñas',
      price: 24000,
      priceType: 'monthly',
      originalPrice: 40000,
      available: 7,
      verified: true,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Studio',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'parking'],
      description: 'Fully furnished modern apartment with all amenities. Perfect for students and young professionals.',
      bedCount: 1,
      bathCount: 1,
      area: 25,
      // Extended details for property view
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
      fullDescription: 'Modern apartment units located in the heart of Alabang, just minutes away from Molito and Alabang Town Center. These fully furnished units offer the perfect blend of comfort and convenience for students and young professionals. The building features 24/7 security, modern amenities, and easy access to public transportation.',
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
        },
        {
          id: 2,
          title: 'Studio Unit B',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
          price: 26000,
          priceType: 'monthly',
          details: [
            { icon: 'bed', label: 'Fully Furnished' },
            { icon: 'area', label: '28 Sqm' },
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
      price: 4200,
      priceType: 'monthly',
      originalPrice: 5200,
      available: 5,
      verified: true,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Bedspace',
      amenities: ['wifi', 'aircon', 'fridge', 'study'],
      description: 'Clean and secure bedspace in a well-maintained condominium. Female only.',
      bedCount: 1,
      bathCount: 1,
      area: 8
    },
    {
      id: 850,
      title: 'Female units in Malate Manila (Bedspace)',
      location: 'Malate, Manila',
      price: 750,
      priceType: 'daily',
      originalPrice: 1000,
      available: 2,
      verified: true,
      rating: 4.4,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Bedspace',
      amenities: ['wifi', 'aircon', 'fridge'],
      description: 'Affordable daily rental for short-term stays. Clean and comfortable.',
      bedCount: 1,
      bathCount: 1,
      area: 6
    },
    {
      id: 849,
      title: 'Cozy, Stylish & Secured Condo for Rent for Female near DLSU',
      location: 'Malate, Manila',
      price: 7000,
      priceType: 'monthly',
      originalPrice: 9000,
      available: 3,
      verified: true,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Room',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'study', 'elevator'],
      description: 'Beautifully designed room in a secure building. Walking distance to DLSU.',
      bedCount: 1,
      bathCount: 1,
      area: 15
    },
    {
      id: 848,
      title: 'Bedspace for rent in Malate Manila',
      location: 'Malate, Manila',
      price: 700,
      priceType: 'daily',
      originalPrice: 970,
      available: 4,
      verified: true,
      rating: 4.2,
      reviews: 43,
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Bedspace',
      amenities: ['wifi', 'aircon'],
      description: 'Simple and clean bedspace for budget-conscious students.',
      bedCount: 1,
      bathCount: 1,
      area: 5
    },
    {
      id: 847,
      title: 'Mandaluyong Bedspace / Solo room / Condo4sharing',
      location: 'Shaw Boulevard, Mandaluyong city',
      price: 4800,
      priceType: 'monthly',
      originalPrice: 6000,
      available: 4,
      verified: true,
      rating: 4.5,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Room',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'parking'],
      description: 'Spacious room with shared amenities. Great location near business district.',
      bedCount: 1,
      bathCount: 1,
      area: 12
    },
    {
      id: 840,
      title: 'Male Condo Sharing/Bedspace in Vista del Residences (Near DLSU)',
      location: '729, Manila',
      price: 8000,
      priceType: 'monthly',
      originalPrice: 10000,
      available: 3,
      verified: true,
      rating: 4.7,
      reviews: 92,
      image: 'https://images.unsplash.com/photo-1502672260066-6bc0217160ba?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Bedspace',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'study', 'elevator'],
      description: 'Male-only bedspace in premium condominium. Close to universities.',
      bedCount: 1,
      bathCount: 1,
      area: 10
    },
    {
      id: 839,
      title: 'ROBINSONS ADRIATICO 1-Bedroom Condo Unit for Rent',
      location: '669, Manila',
      price: 38000,
      priceType: 'monthly',
      originalPrice: 45000,
      available: 2,
      verified: true,
      rating: 4.8,
      reviews: 134,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: '1-Bedroom',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'parking', 'elevator', 'pool'],
      description: 'Luxury 1-bedroom unit with premium amenities. Perfect for professionals.',
      bedCount: 1,
      bathCount: 1,
      area: 35
    },
    {
      id: 846,
      title: 'Studio Unit for Rent for 4 pax in Paranaque',
      location: 'Moonwalk, Paranaque',
      price: 1300,
      priceType: 'daily',
      originalPrice: 1800,
      available: 3,
      verified: true,
      rating: 4.3,
      reviews: 56,
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Studio',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen'],
      description: 'Spacious studio unit perfect for group stays. Near airport and business areas.',
      bedCount: 1,
      bathCount: 1,
      area: 20
    },
    {
      id: 821,
      title: 'MOA Staycation/Condotel/PASAY',
      location: '1300, Pasay',
      price: 2000,
      priceType: 'daily',
      originalPrice: 2500,
      available: 1,
      verified: true,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Studio',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'pool'],
      description: 'Premium staycation unit near MOA. Perfect for short-term luxury stays.',
      bedCount: 1,
      bathCount: 1,
      area: 28
    },
    {
      id: 1,
      title: 'Female Dormitory Bedspace for Rent near UST and U-BELT',
      location: 'Barangay 465, Manila',
      price: 6500,
      priceType: 'monthly',
      originalPrice: 8000,
      available: 6,
      verified: true,
      rating: 4.5,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Bedspace',
      amenities: ['wifi', 'aircon', 'fridge', 'study', 'community'],
      description: 'Secure female dormitory with study areas. Walking distance to UST.',
      bedCount: 1,
      bathCount: 1,
      area: 8
    },
    {
      id: 836,
      title: 'Fully furnished STUDIO with PARKING in The Camden Place',
      location: 'Malate, Manila',
      price: 25000,
      priceType: 'monthly',
      originalPrice: 30000,
      available: 2,
      verified: true,
      rating: 4.9,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&h=300&fit=crop',
      isFavorite: false,
      propertyType: 'Studio',
      amenities: ['wifi', 'aircon', 'fridge', 'kitchen', 'parking', 'elevator', 'pool'],
      description: 'Premium studio unit with parking space. Fully furnished and move-in ready.',
      bedCount: 1,
      bathCount: 1,
      area: 30
    }
  ];

  const [filteredProperties, setFilteredProperties] = useState(propertyListings);

  // Filter properties based on search criteria
  useEffect(() => {
    let filtered = propertyListings;

    // Search query filter
    if (searchQuery) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Location filter
    if (selectedLocation) {
      filtered = filtered.filter(property =>
        property.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    // Price range filter
    if (priceRange.min || priceRange.max) {
      filtered = filtered.filter(property => {
        const price = property.price;
        const min = priceRange.min ? parseInt(priceRange.min) : 0;
        const max = priceRange.max ? parseInt(priceRange.max) : Infinity;
        return price >= min && price <= max;
      });
    }

    // Property type filter
    if (propertyType && propertyType !== 'All Types') {
      filtered = filtered.filter(property => property.propertyType === propertyType);
    }

    // Amenities filter
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter(property =>
        selectedAmenities.every(amenity => property.amenities.includes(amenity))
      );
    }

    // Sort properties
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredProperties(filtered);
  }, [searchQuery, selectedLocation, priceRange, propertyType, selectedAmenities, sortBy]);

  const handleAmenityToggle = (amenityId) => {
    setSelectedAmenities(prev =>
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedLocation('');
    setPriceRange({ min: '', max: '' });
    setPropertyType('');
    setSelectedAmenities([]);
    setSortBy('relevance');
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
              <Link to="/find-rentals" className="text-blue-600 font-medium transition-colors duration-200 hover:scale-105 transform">Find Rentals</Link>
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/70 to-indigo-900/80"></div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Find Your{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Perfect Home
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover thousands of verified rental properties across the Philippines
            </p>
            
            {/* Main Search Bar */}
            <div className="max-w-4xl mx-auto mb-12">
              <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-2">
                <div className="flex items-center">
                  <Search className="text-gray-400 ml-4" size={24} />
                  <input
                    type="text"
                    placeholder="Search by location, property type, or keywords..."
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

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <span className="stat-number">{propertyListings.length}+</span>
              <span className="stat-label">Properties</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25+</span>
              <span className="stat-label">Cities</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99%</span>
              <span className="stat-label">Verified</span>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Filters and Results Section */}
      <section className="filters-results-section">
        <div className="container">
          <div className="filters-sidebar">
            <div className="filters-header">
              <h3>Filters</h3>
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            {/* Location Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <MapPin size={16} />
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Property Type Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <Home size={16} />
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="filter-select"
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <span>₱</span>
                Price Range
              </label>
              <div className="price-range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                  className="price-input"
                />
                <span className="price-separator">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                  className="price-input"
                />
              </div>
            </div>

            {/* Amenities Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <CheckCircle size={16} />
                Amenities
              </label>
              <div className="amenities-grid">
                {amenities.map(amenity => (
                  <button
                    key={amenity.id}
                    className={`amenity-filter-btn ${selectedAmenities.includes(amenity.id) ? 'active' : ''}`}
                    onClick={() => handleAmenityToggle(amenity.id)}
                  >
                    {getAmenityIcon(amenity.icon)}
                    <span>{amenity.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="results-section">
            <div className="results-header">
              <div className="results-info">
                <h2>Available Properties</h2>
                <p className="results-count">{filteredProperties.length} properties found</p>
              </div>
              
              <div className="results-controls">
                <div className="sort-controls">
                  <label>Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                
                <div className="view-controls">
                  <button
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 size={16} />
                  </button>
                  <button
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Properties Grid/List */}
            <div className={`properties-container ${viewMode}`}>
              {filteredProperties.map((property) => (
                <div key={property.id} className="property-card">
                  <div className="property-image-wrapper">
                    {property.verified && (
                      <div className="verified-badge">
                        <CheckCircle size={12} />
                        <span>Verified</span>
                      </div>
                    )}
                    <button className="favorite-btn">
                      <Heart size={18} fill={property.isFavorite ? "#3b82f6" : "none"} color={property.isFavorite ? "#3b82f6" : "white"} />
                    </button>
                    <div className="dormy-badge">
                      <span className="dormy-icon">ᗺ</span>
                      <span>UniLiving {property.id}</span>
                    </div>
                    <img src={property.image} alt={property.title} />
                  </div>
                  
                  <div className="property-content">
                    <div className="property-header">
                      <h3 className="property-title">{property.title}</h3>
                      <div className="property-rating">
                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                        <span>{property.rating}</span>
                        <span className="reviews-count">({property.reviews})</span>
                      </div>
                    </div>
                    
                    <p className="property-location">
                      <MapPin size={14} />
                      {property.location}
                    </p>
                    
                    <div className="property-details">
                      <div className="detail-item">
                        <Bed size={14} />
                        <span>{property.bedCount} bed{property.bedCount > 1 ? 's' : ''}</span>
                      </div>
                      <div className="detail-item">
                        <Bath size={14} />
                        <span>{property.bathCount} bath{property.bathCount > 1 ? 's' : ''}</span>
                      </div>
                      <div className="detail-item">
                        <Square size={14} />
                        <span>{property.area} sqm</span>
                      </div>
                    </div>
                    
                    <div className="property-amenities">
                      {property.amenities.slice(0, 4).map(amenity => (
                        <div key={amenity} className="amenity-tag">
                          {getAmenityIcon(amenity)}
                        </div>
                      ))}
                      {property.amenities.length > 4 && (
                        <span className="more-amenities">+{property.amenities.length - 4}</span>
                      )}
                    </div>
                    
                    <div className="property-footer">
                      <div className="price-info">
                        <span className="original-price">₱{property.originalPrice.toLocaleString()}</span>
                        <div className="current-price-wrapper">
                          <span className="property-price">₱{property.price.toLocaleString()}</span>
                          <span className="price-type">/{property.priceType}</span>
                        </div>
                      </div>
                      <div className="availability-info">
                        <span className="available-count">{property.available} Available</span>
                      </div>
                    </div>
                    
                    <button 
                      className="view-details-btn"
                      onClick={() => handleViewDetails(property)}
                    >
                      View Details
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="no-results">
                <div className="no-results-content">
                  <Search size={48} />
                  <h3>No properties found</h3>
                  <p>Try adjusting your search criteria or filters to find more properties.</p>
                  <button className="clear-filters-btn" onClick={clearFilters}>
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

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
                    <span className="price-amount">₱{selectedProperty.price.toLocaleString()} {selectedProperty.priceType}</span>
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
              <li><Link to="/safety">Safety Guidelines</Link></li>
              <li><a href="#top">Top Rentals</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 UniLiving. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default FindRentals;
