import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Lightbox.css';

export default function Lightbox({ photos, initialIndex = 0, isOpen, onClose, isFavorite, onToggleFavorite }) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [direction, setDirection] = useState(0);
    const [showInfo, setShowInfo] = useState(false);
    const touchStart = useRef(null);
    const touchEnd = useRef(null);

    useEffect(() => {
        setCurrentIndex(initialIndex);
    }, [initialIndex, isOpen]);

    const currentPhoto = photos[currentIndex];

    const goNext = useCallback(() => {
        if (currentIndex < photos.length - 1) {
            setDirection(1);
            setCurrentIndex(i => i + 1);
        }
    }, [currentIndex, photos.length]);

    const goPrev = useCallback(() => {
        if (currentIndex > 0) {
            setDirection(-1);
            setCurrentIndex(i => i - 1);
        }
    }, [currentIndex]);

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') goNext();
            else if (e.key === 'ArrowLeft') goPrev();
            else if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, goNext, goPrev, onClose]);

    // Touch swipe
    const handleTouchStart = (e) => {
        touchStart.current = e.targetTouches[0].clientX;
    };
    const handleTouchMove = (e) => {
        touchEnd.current = e.targetTouches[0].clientX;
    };
    const handleTouchEnd = () => {
        if (!touchStart.current || !touchEnd.current) return;
        const distance = touchStart.current - touchEnd.current;
        if (Math.abs(distance) > 50) {
            if (distance > 0) goNext();
            else goPrev();
        }
        touchStart.current = null;
        touchEnd.current = null;
    };

    if (!isOpen || !currentPhoto) return null;

    const slideVariants = {
        enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
    };

    return (
        <AnimatePresence>
            <motion.div
                className="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                {/* Backdrop */}
                <div className="lightbox-backdrop" onClick={onClose} />

                {/* Top bar */}
                <div className="lightbox-top glass-strong">
                    <span className="lightbox-counter">
                        {currentIndex + 1} / {photos.length}
                    </span>
                    <div className="lightbox-actions">
                        <button
                            className={`btn-icon lightbox-fav ${isFavorite?.(currentPhoto.id) ? 'active' : ''}`}
                            onClick={() => onToggleFavorite?.(currentPhoto.id)}
                            title="Favorite"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite?.(currentPhoto.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </button>
                        <button className="btn-icon" onClick={() => setShowInfo(!showInfo)} title="Info">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4M12 8h.01" />
                            </svg>
                        </button>
                        <a className="btn-icon" href={currentPhoto.full} download title="Download" target="_blank" rel="noreferrer">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                            </svg>
                        </a>
                        <button className="btn-icon" onClick={onClose} title="Close">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Image area */}
                <div
                    className="lightbox-stage"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                        <motion.img
                            key={currentPhoto.id}
                            src={currentPhoto.full || currentPhoto.src}
                            alt={currentPhoto.alt}
                            className="lightbox-image"
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            draggable={false}
                        />
                    </AnimatePresence>
                </div>

                {/* Navigation arrows */}
                {currentIndex > 0 && (
                    <button className="lightbox-nav lightbox-prev" onClick={goPrev} aria-label="Previous">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                )}
                {currentIndex < photos.length - 1 && (
                    <button className="lightbox-nav lightbox-next" onClick={goNext} aria-label="Next">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                    </button>
                )}

                {/* Info panel */}
                <AnimatePresence>
                    {showInfo && (
                        <motion.div
                            className="lightbox-info glass-strong"
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        >
                            <div className="lightbox-info-content">
                                <h4>{currentPhoto.alt || 'Untitled'}</h4>
                                <p className="label">Photo {currentIndex + 1} of {photos.length}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>
    );
}
