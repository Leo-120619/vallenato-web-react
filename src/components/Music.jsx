import React, { useState } from 'react';

const Music = () => {
    const [playingState, setPlayingState] = useState({});

    const handlePlayClick = (id, title) => {
        setPlayingState(prev => ({ ...prev, [id]: true }));
        console.log('Playing:', title);
        
        // Simulate playing for 3 seconds then stop
        setTimeout(() => {
            setPlayingState(prev => ({ ...prev, [id]: false }));
        }, 3000);
    };

    const musicData = [
        { id: 1, title: 'La Gota Fría', album: 'Clásico del vallenato', duration: '4:32' },
        { id: 2, title: 'Alicia Adorada', album: 'Tradición Viva (2024)', duration: '3:45' },
        { id: 3, title: 'El Corazón del Vallenato', album: 'Raíces Profundas (2023)', duration: '5:12' },
        { id: 4, title: 'Cumbia de Mi Pueblo', album: 'Raíces Profundas (2023)', duration: '4:18' }
    ];

    return (
        <section id="music" className="music animate-on-scroll">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Nuestra Música</h2>
                    <p className="section-subtitle">Canciones originales y clásicos del vallenato</p>
                </div>
                <div className="music-grid">
                    {musicData.map(track => (
                        <div key={track.id} className="music-card animate-on-scroll">
                            <div className="music-cover" onClick={() => handlePlayClick(track.id, track.title)}>
                                {playingState[track.id] ? (
                                    <i className="fas fa-pause-circle"></i>
                                ) : (
                                    <i className="fas fa-play-circle"></i>
                                )}
                            </div>
                            <h4>{track.title}</h4>
                            <p>{track.album}</p>
                            <div className="music-duration">{track.duration}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Music;
