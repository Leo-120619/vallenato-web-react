import React from 'react';

const Services = () => {
    return (
        <section id="services" className="services animate-on-scroll">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Nuestros Servicios</h2>
                    <p className="section-subtitle">Amenizamos toda clase de eventos</p>
                </div>
                <div className="services-grid">
                    <div className="service-card animate-on-scroll">
                        <div className="service-icon">
                            <i className="fas fa-ring"></i>
                        </div>
                        <h3>Matrimonios</h3>
                        <p>Hacemos de tu día especial un momento inolvidable con la mejor música vallenata</p>
                        <div className="service-price">Desde $800.000</div>
                    </div>
                    <div className="service-card animate-on-scroll">
                        <div className="service-icon">
                            <i className="fas fa-birthday-cake"></i>
                        </div>
                        <h3>Cumpleaños</h3>
                        <p>Celebra tu cumpleaños con la alegría y el sabor del vallenato auténtico</p>
                        <div className="service-price">Desde $600.000</div>
                    </div>
                    <div className="service-card animate-on-scroll">
                        <div className="service-icon">
                            <i className="fas fa-glass-cheers"></i>
                        </div>
                        <h3>Verbenas</h3>
                        <p>Tradición y fiesta se unen en nuestras presentaciones para verbenas populares</p>
                        <div className="service-price">Desde $1.200.000</div>
                    </div>
                    <div className="service-card animate-on-scroll">
                        <div className="service-icon">
                            <i className="fas fa-star"></i>
                        </div>
                        <h3>Todo Tipo de Desorden</h3>
                        <p>¡Cualquier excusa es buena para una parranda! Eventos corporativos, fiestas privadas y más</p>
                        <div className="service-price">Cotización personalizada</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
