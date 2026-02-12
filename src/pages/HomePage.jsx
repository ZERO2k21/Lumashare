import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import sampleGalleries, { getPhotoCount } from '../data/sampleGalleries';
import './HomePage.css';

const features = [
    {
        path: '/upload',
        title: 'Upload Photos',
        description: 'Drag, drop, and organize your images into beautiful sets',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
        ),
        gradient: 'linear-gradient(135deg, #c9a84c22, #c9a84c08)',
        accentColor: '#c9a84c',
    },
    {
        path: '/templates',
        title: 'Templates',
        description: 'Six professionally designed themes to get started instantly',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
            </svg>
        ),
        gradient: 'linear-gradient(135deg, #9b87f522, #9b87f508)',
        accentColor: '#9b87f5',
    },
    {
        path: '/customizer',
        title: 'Customize',
        description: 'Fine-tune every detail with a live preview editor',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
        ),
        gradient: 'linear-gradient(135deg, #4ecdc422, #4ecdc408)',
        accentColor: '#4ecdc4',
    },
];

export default function HomePage() {
    return (
        <div className="home-page">
            {/* Hero section */}
            <section className="home-hero">
                <motion.div
                    className="home-hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="home-logo">
                        <div className="home-logo-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round">
                                <rect x="2" y="2" width="20" height="20" rx="4" />
                                <circle cx="8.5" cy="8.5" r="2" />
                                <path d="M21 15l-5-5L5 21" />
                            </svg>
                        </div>
                        <h1 className="home-brand">Lumashare</h1>
                    </div>
                    <p className="home-tagline">Your photos, beautifully delivered.</p>
                </motion.div>
            </section>

            {/* Feature cards */}
            <section className="home-features">
                <div className="home-features-grid">
                    {features.map((feat, idx) => (
                        <motion.div
                            key={feat.path}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.15 + idx * 0.1 }}
                        >
                            <Link to={feat.path} className="feature-card" style={{ background: feat.gradient }}>
                                <div className="feature-card-icon" style={{ color: feat.accentColor }}>
                                    {feat.icon}
                                </div>
                                <h3 className="feature-card-title">{feat.title}</h3>
                                <p className="feature-card-desc">{feat.description}</p>
                                <span className="feature-card-arrow" style={{ color: feat.accentColor }}>→</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Gallery grid */}
            <section className="home-galleries">
                <div className="home-section-header">
                    <span className="label">Your Galleries</span>
                    <h2 className="heading-lg">Collections</h2>
                </div>

                <div className="home-gallery-grid">
                    {sampleGalleries.map((gallery, index) => (
                        <motion.div
                            key={gallery.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Link to={`/gallery/${gallery.id}`} className="gallery-card">
                                <div className="gallery-card-image">
                                    <img src={gallery.coverImage} alt={gallery.title} loading="lazy" />
                                    <div className="gallery-card-overlay">
                                        <span className="gallery-card-view">View Gallery →</span>
                                    </div>
                                </div>
                                <div className="gallery-card-info">
                                    <h3 className="gallery-card-title">{gallery.title}</h3>
                                    <div className="gallery-card-meta">
                                        <span>{gallery.date}</span>
                                        <span className="gallery-card-dot">·</span>
                                        <span>{getPhotoCount(gallery)} photos</span>
                                        <span className="gallery-card-dot">·</span>
                                        <span>{gallery.sets.length} sets</span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <p>
                    <span style={{ color: 'var(--color-accent)' }}>Lumashare</span> — Beautiful photo sharing
                </p>
            </footer>
        </div>
    );
}
