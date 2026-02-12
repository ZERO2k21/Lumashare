import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import './PhotoGrid.css';

export default function PhotoGrid({ photos, onPhotoClick, isFavorite, onToggleFavorite }) {
    const [loaded, setLoaded] = useState({});
    const observerRef = useRef(null);

    const handleImageLoad = useCallback((id) => {
        setLoaded(prev => ({ ...prev, [id]: true }));
    }, []);

    // Lazy loading with Intersection Observer
    useEffect(() => {
        const images = document.querySelectorAll('.grid-image[data-src]');
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observerRef.current?.unobserve(img);
                    }
                });
            },
            { rootMargin: '200px' }
        );
        images.forEach(img => observerRef.current?.observe(img));
        return () => observerRef.current?.disconnect();
    }, [photos]);

    return (
        <div className="photo-grid">
            {photos.map((photo, index) => (
                <motion.div
                    key={photo.id}
                    className={`grid-item ${loaded[photo.id] ? 'loaded' : ''}`}
                    style={{
                        '--aspect': photo.height / photo.width,
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: (index % 6) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="grid-item-inner" onClick={() => onPhotoClick?.(photo, index)}>
                        {/* Shimmer placeholder */}
                        <div className="grid-placeholder" />

                        <img
                            className="grid-image"
                            src={photo.src}
                            alt={photo.alt || ''}
                            onLoad={() => handleImageLoad(photo.id)}
                            loading="lazy"
                        />

                        {/* Hover overlay */}
                        <div className="grid-overlay">
                            <button
                                className={`grid-fav-btn ${isFavorite?.(photo.id) ? 'active' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleFavorite?.(photo.id);
                                }}
                                aria-label="Toggle favorite"
                            >
                                <svg width="22" height="22" viewBox="0 0 24 24" fill={isFavorite?.(photo.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
