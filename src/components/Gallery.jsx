import React from 'react';

const Gallery = () => {
    return (
        <section id="gallery" className="gallery animate-on-scroll">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Galería</h2>
                    <p className="section-subtitle">Momentos especiales de nuestras presentaciones</p>
                </div>
                    
                <div className="gallery-grid">
                    <div className="gallery-item">
                        <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop" alt="Plan B en concierto" />
                        <div className="gallery-overlay">
                            <h4>Festival Vallenato 2023</h4>
                            <p>Valledupar, Cesar</p>
                        </div>
                    </div>
                    <div className="gallery-item">
                        <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop" alt="Acordeón vallenato" />
                        <div className="gallery-overlay">
                            <h4>Acordeón Tradicional</h4>
                            <p>Instrumento principal</p>
                        </div>
                    </div>
                    <div className="gallery-item">
                        <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop" alt="Presentación en vivo" />
                        <div className="gallery-overlay">
                            <h4>En Vivo</h4>
                            <p>Boda en Cartagena</p>
                        </div>
                    </div>
                    <div className="gallery-item">
                        <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop" alt="Grupo completo" />
                        <div className="gallery-overlay">
                            <h4>Grupo Completo</h4>
                            <p>Formación tradicional</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
