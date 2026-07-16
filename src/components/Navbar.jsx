import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">NEXUS<span>TECH</span></div>
      
      <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
        <li><a href="#humanoid" onClick={() => setMobileMenuOpen(false)}>Humanoid Robotics</a></li>
        <li><a href="#rehab" onClick={() => setMobileMenuOpen(false)}>Rehabilitation Devices</a></li>
        <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
      </ul>
      
      <div className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </nav>
  );
};

export default Navbar;
