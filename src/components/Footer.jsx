import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Vallenato Plan B. Todos los derechos reservados.</p>
                <p>El mejor vallenato de Tunja, Boyacá - 100% Parrandero</p>
            </div>
        </footer>
    );
};

export default Footer;
