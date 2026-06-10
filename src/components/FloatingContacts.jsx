import React from 'react';

const FloatingContacts = () => {
    const whatsappMessage = encodeURIComponent('¡Hola! Me interesa contratar a Vallenato Plan B para mi evento. ¿Podrían darme más información?');
    
    return (
        <div className="floating-contacts">
            <div className="contact-bubble phone-bubble">
                <div className="bubble-icon">
                    <i className="fas fa-phone"></i>
                </div>
                <div className="bubble-content">
                    <span className="bubble-label">Llámanos</span>
                    <a href="tel:3153499238" className="bubble-link">315 349 9238</a>
                </div>
            </div>
            
            <div className="contact-bubble whatsapp-bubble">
                <div className="bubble-icon">
                    <i className="fab fa-whatsapp"></i>
                </div>
                <div className="bubble-content">
                    <span className="bubble-label">WhatsApp</span>
                    <a href={`https://wa.me/573153499238?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="bubble-link">Chatea Ahora</a>
                </div>
            </div>
            
            <div className="contact-bubble email-bubble">
                <div className="bubble-icon">
                    <i className="fas fa-envelope"></i>
                </div>
                <div className="bubble-content">
                    <span className="bubble-label">Email</span>
                    <a href="mailto:info@vallenatoplanb.com" className="bubble-link">Escríbenos</a>
                </div>
            </div>
        </div>
    );
};

export default FloatingContacts;
