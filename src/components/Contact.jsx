import React from 'react';

const Contact = () => {
    const whatsappMessage = encodeURIComponent('¡Hola! Me interesa contratar a Vallenato Plan B para mi evento. ¿Podrían darme más información?');

    return (
        <section id="contact" className="contact animate-on-scroll">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Contáctanos</h2>
                    <p className="section-subtitle">Estamos listos para hacer de tu evento algo especial</p>
                </div>
                <div className="contact-content">
                    <div className="contact-info">
                        <div className="contact-card animate-on-scroll">
                            <div className="contact-icon">
                                <i className="fas fa-phone"></i>
                            </div>
                            <h4>Teléfono</h4>
                            <p><a href="tel:3153499238">315 349 9238</a></p>
                        </div>
                        <div className="contact-card animate-on-scroll">
                            <div className="contact-icon">
                                <i className="fab fa-whatsapp"></i>
                            </div>
                            <h4>WhatsApp</h4>
                            <p><a href={`https://wa.me/573153499238?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Chatea con nosotros</a></p>
                        </div>
                        <div className="contact-card animate-on-scroll">
                            <div className="contact-icon">
                                <i className="fas fa-envelope"></i>
                            </div>
                            <h4>Email</h4>
                            <p><a href="mailto:info@vallenatoplanb.com">info@vallenatoplanb.com</a></p>
                        </div>
                        <div className="contact-card animate-on-scroll">
                            <div className="contact-icon">
                                <i className="fas fa-map-marker-alt"></i>
                            </div>
                            <h4>Ubicación</h4>
                            <p>Tunja, Boyacá - Colombia</p>
                        </div>
                    </div>
                    <div className="contact-cta animate-on-scroll">
                        <h3>¡Contáctanos ahora!</h3>
                        <p>Estamos disponibles 24/7 para cotizar tu evento</p>
                        <div className="contact-buttons">
                            <a href="tel:3153499238" className="btn btn-primary">
                                <i className="fas fa-phone"></i> Llamar Ahora
                            </a>
                            <a href={`https://wa.me/573153499238?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="btn btn-secondary">
                                <i className="fab fa-whatsapp"></i> WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
