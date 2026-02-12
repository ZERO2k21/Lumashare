import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import sampleGalleries, { getAllPhotos } from '../data/sampleGalleries';
import { useFavorites } from '../hooks/useFavorites';
import GalleryCover from '../components/GalleryCover';
import SetNav from '../components/SetNav';
import PhotoGrid from '../components/PhotoGrid';
import Lightbox from '../components/Lightbox';
import FavoritesPanel from '../components/FavoritesPanel';
import ShareModal from '../components/ShareModal';
import './GalleryPage.css';

export default function GalleryPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const gallery = sampleGalleries.find(g => g.id === id);

    const [activeSet, setActiveSet] = useState(null);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [lightboxPhotos, setLightboxPhotos] = useState([]);
    const [favoritesOpen, setFavoritesOpen] = useState(false);
    const [shareOpen, setShareOpen] = useState(false);
    const setRefs = useRef({});

    const { favorites, favoriteCount, toggleFavorite, isFavorite, clearFavorites } = useFavorites(id);

    const allPhotos = useMemo(() => gallery ? getAllPhotos(gallery) : [], [gallery]);

    useEffect(() => {
        if (gallery && gallery.sets.length > 0 && !activeSet) {
            setActiveSet(gallery.sets[0].id);
        }
    }, [gallery, activeSet]);

    // Scroll spy
    useEffect(() => {
        if (!gallery) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSet(entry.target.dataset.setId);
                    }
                });
            },
            { rootMargin: '-100px 0px -60% 0px', threshold: 0 }
        );
        Object.values(setRefs.current).forEach(ref => {
            if (ref) observer.observe(ref);
        });
        return () => observer.disconnect();
    }, [gallery]);

    const handleSetClick = useCallback((setId) => {
        setActiveSet(setId);
        const el = setRefs.current[setId];
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    const openLightbox = useCallback((photo, indexInSet, setPhotos) => {
        setLightboxPhotos(setPhotos);
        setLightboxIndex(indexInSet);
        setLightboxOpen(true);
    }, []);

    if (!gallery) {
        return (
            <div className="gallery-not-found">
                <h2 className="heading-md">Gallery not found</h2>
                <p>The gallery you're looking for doesn't exist.</p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>
                    Go Home
                </button>
            </div>
        );
    }

    return (
        <div className="gallery-page">
            <GalleryCover gallery={gallery} />

            {/* Floating action bar */}
            <motion.div
                className="gallery-fab glass-strong"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 20 }}
            >
                <button className="fab-item" onClick={() => navigate('/')} title="All Galleries">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                </button>
                <div className="fab-divider" />
                <button className="fab-item" onClick={() => setFavoritesOpen(true)} title="Favorites">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {favoriteCount > 0 && <span className="fab-badge">{favoriteCount}</span>}
                </button>
                <button className="fab-item" onClick={() => setShareOpen(true)} title="Share">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                </button>
            </motion.div>

            {/* Gallery content */}
            <div id="gallery-content" className="gallery-content">
                <SetNav
                    sets={gallery.sets}
                    activeSet={activeSet}
                    onSetClick={handleSetClick}
                />

                {gallery.sets.map((set) => (
                    <section
                        key={set.id}
                        className="gallery-set-section"
                        data-set-id={set.id}
                        ref={(el) => { setRefs.current[set.id] = el; }}
                    >
                        <motion.div
                            className="set-header"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="heading-md">{set.name}</h2>
                            {set.description && (
                                <p className="set-description">{set.description}</p>
                            )}
                            <span className="label">{set.photos.length} photos</span>
                        </motion.div>

                        <PhotoGrid
                            photos={set.photos}
                            onPhotoClick={(photo, idx) => openLightbox(photo, idx, set.photos)}
                            isFavorite={isFavorite}
                            onToggleFavorite={toggleFavorite}
                        />
                    </section>
                ))}

                {/* Footer */}
                <footer className="gallery-footer">
                    <div className="gallery-footer-content">
                        <p className="label">Powered by</p>
                        <h3 className="heading-md" style={{ color: 'var(--color-accent)' }}>Lumashare</h3>
                        <p className="gallery-footer-text">Beautiful photo sharing for photographers</p>
                    </div>
                </footer>
            </div>

            {/* Lightbox */}
            <Lightbox
                photos={lightboxPhotos}
                initialIndex={lightboxIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
            />

            {/* Favorites Panel */}
            <FavoritesPanel
                isOpen={favoritesOpen}
                onClose={() => setFavoritesOpen(false)}
                favorites={favorites}
                allPhotos={allPhotos}
                onToggleFavorite={toggleFavorite}
                onPhotoClick={(photo) => {
                    const idx = allPhotos.findIndex(p => p.id === photo.id);
                    setLightboxPhotos(allPhotos);
                    setLightboxIndex(idx);
                    setLightboxOpen(true);
                    setFavoritesOpen(false);
                }}
            />

            {/* Share Modal */}
            <ShareModal
                isOpen={shareOpen}
                onClose={() => setShareOpen(false)}
                galleryTitle={gallery.title}
            />
        </div>
    );
}
