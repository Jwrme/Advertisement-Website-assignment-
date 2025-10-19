import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UniHome from './components/unihome';
import HowItWorks from './components/howitworks';
import AboutUs from './components/aboutus';
import FindRentals from './components/findrentals';
import PostMyProperty from './components/postmyproperty';
import SafetyGuide from './components/safetyguide';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<UniHome />} />
          <Route path="/find-rentals" element={<FindRentals />} />
          <Route path="/how" element={<HowItWorks />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/post" element={<PostMyProperty />} />
          <Route path="/safety" element={<SafetyGuide />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
