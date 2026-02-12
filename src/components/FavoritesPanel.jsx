import { motion, AnimatePresence } from 'framer-motion';
import './FavoritesPanel.css';

export default function FavoritesPanel({ isOpen, onClose, favorites, allPhotos, onToggleFavorite, onPhotoClick }) {
    const favoritePhotos = allPhotos.filter(p => favorites.includes(p.id));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="favorites-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className="favorites-panel glass-strong"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    >
                        <div className="favorites-header">
                            <div>
                                <h3 className="heading-md">Favorites</h3>
                                <p className="label" style={{ marginTop: '4px' }}>{favoritePhotos.length} photos selected</p>
                            </div>
                            <button className="btn-icon" onClick={onClose}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="favorites-grid">
                            {favoritePhotos.length === 0 ? (
                                <div className="favorites-empty">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                    <p>No favorites yet</p>
                                    <span className="label">Click the heart icon on photos to add them</span>
                                </div>
                            ) : (
                                favoritePhotos.map((photo, index) => (
                                    <motion.div
                                        key={photo.id}
                                        className="favorites-item"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                        layout
                                    >
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            onClick={() => onPhotoClick?.(photo)}
                                        />
                                        <button
                                            className="favorites-remove"
                                            onClick={() => onToggleFavorite(photo.id)}
                                            title="Remove from favorites"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                <path d="M18 6L6 18M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {favoritePhotos.length > 0 && (
                            <div className="favorites-footer">
                                <button className="btn btn-ghost" onClick={() => {
                                    favoritePhotos.forEach(p => onToggleFavorite(p.id));
                                }}>
                                    Clear All
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
