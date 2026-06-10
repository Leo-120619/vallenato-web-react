import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">
                    <span className="hero-subtitle">Grupo Musical</span>
                    Vallenato Plan B
                </h1>
                <p className="hero-description">
                    El mejor vallenato de Tunja, Boyacá<br />
                    <strong>100% Parrandero</strong> - Amenizamos toda clase de eventos
                </p>
                <div className="hero-buttons">
                    <a href="#contact" className="btn btn-primary">
                        <i className="fas fa-phone"></i> Contratar Ahora
                    </a>
                    <a href="#music" className="btn btn-secondary">
                        <i className="fas fa-play"></i> Escuchar Música
                    </a>
                </div>
            </div>
            <div className="hero-scroll" onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}>
                <i className="fas fa-chevron-down"></i>
            </div>
        </section>
    );
};

export default Hero;
