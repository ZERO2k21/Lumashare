import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './GalleryCover.css';

export default function GalleryCover({ gallery, onEnter }) {
    const [loaded, setLoaded] = useState(false);
    const coverRef = useRef(null);

    useEffect(() => {
        const img = new Image();
        img.onload = () => setLoaded(true);
        img.src = gallery.coverImage;
    }, [gallery.coverImage]);

    const handleEnter = () => {
        onEnter?.();
        const el = document.getElementById('gallery-content');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="gallery-cover" ref={coverRef}>
            <div className={`cover-image-wrapper ${loaded ? 'loaded' : ''}`}>
                <div
                    className="cover-image"
                    style={{ backgroundImage: `url(${gallery.coverImage})` }}
                />
                <div className="cover-gradient" />
            </div>

            <motion.div
                className="cover-content"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
                <span className="cover-label">{gallery.date}</span>
                <h1 className="cover-title heading-display">{gallery.title}</h1>
                {gallery.subtitle && (
                    <p className="cover-subtitle">{gallery.subtitle}</p>
                )}
                <div className="cover-photographer">
                    <span>by {gallery.photographer.name}</span>
                </div>

                <motion.button
                    className="cover-enter-btn"
                    onClick={handleEnter}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <span>View Gallery</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </motion.button>
            </motion.div>

            <div className="cover-scroll-indicator">
                <div className="scroll-line" />
            </div>
        </section>
    );
}
