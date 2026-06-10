import React from 'react';

const About = () => {
    return (
        <section id="about" className="about animate-on-scroll">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Sobre Nosotros</h2>
                    <p className="section-subtitle">Pasión por el vallenato auténtico</p>
                </div>
                <div className="about-content">
                    <div className="about-text">
                        <h3>Vallenato Plan B</h3>
                        <p>
                            Somos un grupo musical especializado en vallenato tradicional y papayera, 
                            con sede en Tunja, Boyacá. Nuestro compromiso es llevar la alegría y el 
                            sabor costeño a cada evento, manteniendo viva la tradición del vallenato 
                            con un toque moderno y fresco.
                        </p>
                        <p>
                            Con más de una década de experiencia, hemos amenizado cientos de eventos 
                            en toda Colombia, desde bodas íntimas hasta grandes festivales, siempre 
                            con la misión de hacer bailar y cantar a nuestro público.
                        </p>
                        <div className="about-features">
                            <div className="feature">
                                <i className="fas fa-music"></i>
                                <span>Música Original</span>
                            </div>
                            <div className="feature">
                                <i className="fas fa-users"></i>
                                <span>Experiencia Profesional</span>
                            </div>
                            <div className="feature">
                                <i className="fas fa-heart"></i>
                                <span>100% Parrandero</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <div className="image-placeholder">
                            <i className="fas fa-guitar"></i>
                            <p>Foto del Grupo</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
