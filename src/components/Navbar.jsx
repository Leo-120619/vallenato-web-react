import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar" id="navbar" style={{ background: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)' }}>
            <div className="nav-container">
                <div className="nav-logo">
                    <h2>Vallenato <span className="highlight">Plan B</span></h2>
                </div>
                <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="nav-menu">
                    <li className="nav-item">
                        <a href="#home" className="nav-link" onClick={closeMenu}>Inicio</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-link" onClick={closeMenu}>Nosotros</a>
                    </li>
                    <li className="nav-item">
                        <a href="#services" className="nav-link" onClick={closeMenu}>Servicios</a>
                    </li>
                    <li className="nav-item">
                        <a href="#music" className="nav-link" onClick={closeMenu}>Música</a>
                    </li>
                    <li className="nav-item">
                        <a href="#gallery" className="nav-link" onClick={closeMenu}>Galería</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-link" onClick={closeMenu}>Contacto</a>
                    </li>
                </ul>
                <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} id="hamburger" onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
