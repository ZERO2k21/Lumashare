import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import './UploadPage.css';

// Simulated sample photos for demo
const demoPhotos = [
    { id: 'd1', name: 'sunset-portrait.jpg', size: '4.2 MB', thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=300&q=80' },
    { id: 'd2', name: 'ceremony-kiss.jpg', size: '3.8 MB', thumb: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=300&q=80' },
    { id: 'd3', name: 'golden-hour.jpg', size: '5.1 MB', thumb: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=300&q=80' },
    { id: 'd4', name: 'first-dance.jpg', size: '3.5 MB', thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300&q=80' },
    { id: 'd5', name: 'ring-detail.jpg', size: '2.9 MB', thumb: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=300&q=80' },
    { id: 'd6', name: 'bouquet-toss.jpg', size: '4.7 MB', thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=300&q=80' },
    { id: 'd7', name: 'venue-wide.jpg', size: '5.3 MB', thumb: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=300&q=80' },
    { id: 'd8', name: 'couple-walk.jpg', size: '3.2 MB', thumb: 'https://images.unsplash.com/photo-1525772764200-be829a350797?w=300&q=80' },
    { id: 'd9', name: 'table-decor.jpg', size: '4.0 MB', thumb: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=300&q=80' },
    { id: 'd10', name: 'sparkler-exit.jpg', size: '3.6 MB', thumb: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=300&q=80' },
    { id: 'd11', name: 'bridal-portrait.jpg', size: '4.4 MB', thumb: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=300&q=80' },
    { id: 'd12', name: 'party-dance.jpg', size: '3.9 MB', thumb: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=300&q=80' },
];

export default function UploadPage() {
    const [step, setStep] = useState('upload'); // upload | organizing | done
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedPhotos, setUploadedPhotos] = useState([]);
    const [uploadProgress, setUploadProgress] = useState({});
    const [sets, setSets] = useState([{ id: 'set-1', name: 'All Photos', photos: [] }]);
    const [activeSetId, setActiveSetId] = useState('set-1');
    const [newSetName, setNewSetName] = useState('');
    const [showSetModal, setShowSetModal] = useState(false);
    const [selectedPhotos, setSelectedPhotos] = useState([]);
    const fileInputRef = useRef(null);

    // Simulate upload progress
    const simulateUpload = useCallback((photos) => {
        photos.forEach((photo, i) => {
            const duration = 1500 + Math.random() * 2000;
            const startDelay = i * 300;
            const startTime = Date.now() + startDelay;

            const tick = () => {
                const elapsed = Date.now() - startTime;
                if (elapsed < 0) { requestAnimationFrame(tick); return; }
                const progress = Math.min(elapsed / duration, 1);
                setUploadProgress(prev => ({ ...prev, [photo.id]: Math.round(progress * 100) }));
                if (progress < 1) requestAnimationFrame(tick);
                else {
                    setUploadedPhotos(prev => [...prev.filter(p => p.id !== photo.id), { ...photo, uploaded: true }]);
                }
            };
            setUploadProgress(prev => ({ ...prev, [photo.id]: 0 }));
            requestAnimationFrame(tick);
        });
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        // In static mode, use demo photos
        const newPhotos = demoPhotos.filter(p => !uploadedPhotos.find(u => u.id === p.id)).slice(0, 6);
        setUploadedPhotos(prev => [...prev, ...newPhotos.map(p => ({ ...p, uploaded: false }))]);
        simulateUpload(newPhotos);
    }, [uploadedPhotos, simulateUpload]);

    const handleBrowse = useCallback(() => {
        // Simulate adding more demo photos
        const remaining = demoPhotos.filter(p => !uploadedPhotos.find(u => u.id === p.id));
        const batch = remaining.slice(0, 4);
        if (batch.length === 0) return;
        setUploadedPhotos(prev => [...prev, ...batch.map(p => ({ ...p, uploaded: false }))]);
        simulateUpload(batch);
    }, [uploadedPhotos, simulateUpload]);

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = () => setIsDragging(false);

    const moveToOrganize = () => {
        setSets([{ id: 'set-1', name: 'All Photos', photos: uploadedPhotos.filter(p => p.uploaded).map(p => p.id) }]);
        setStep('organizing');
    };

    const handleCreateSet = () => {
        if (!newSetName.trim()) return;
        const newSet = { id: `set-${Date.now()}`, name: newSetName.trim(), photos: [] };
        setSets(prev => [...prev, newSet]);
        setNewSetName('');
        setShowSetModal(false);
        setActiveSetId(newSet.id);
    };

    const movePhotosToSet = (targetSetId) => {
        if (selectedPhotos.length === 0) return;
        setSets(prev => prev.map(s => {
            if (s.id === targetSetId) {
                return { ...s, photos: [...new Set([...s.photos, ...selectedPhotos])] };
            }
            return s;
        }));
        setSelectedPhotos([]);
    };

    const togglePhotoSelection = (photoId) => {
        setSelectedPhotos(prev =>
            prev.includes(photoId)
                ? prev.filter(id => id !== photoId)
                : [...prev, photoId]
        );
    };

    const removePhotoFromSet = (setId, photoId) => {
        setSets(prev => prev.map(s =>
            s.id === setId ? { ...s, photos: s.photos.filter(id => id !== photoId) } : s
        ));
    };

    const allUploaded = uploadedPhotos.length > 0 && uploadedPhotos.every(p => p.uploaded);
    const activeSet = sets.find(s => s.id === activeSetId);
    const activeSetPhotos = activeSet
        ? uploadedPhotos.filter(p => activeSet.photos.includes(p.id))
        : [];

    return (
        <div className="upload-page">
            <div className="upload-container">
                {/* Header */}
                <motion.div
                    className="upload-header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="label">Create Gallery</span>
                    <h1 className="heading-lg">Upload Your Photos</h1>
                    <p className="upload-subtitle">
                        {step === 'upload' ? 'Drag & drop your photos or browse to add them' :
                            step === 'organizing' ? 'Organize photos into sets and collections' :
                                'Your gallery is ready!'}
                    </p>
                </motion.div>

                {/* Progress steps */}
                <div className="upload-steps">
                    {['Upload', 'Organize', 'Done'].map((label, i) => {
                        const stepIndex = ['upload', 'organizing', 'done'].indexOf(step);
                        return (
                            <div key={label} className={`upload-step ${i <= stepIndex ? 'active' : ''} ${i < stepIndex ? 'completed' : ''}`}>
                                <div className="step-circle">
                                    {i < stepIndex ? (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    ) : (
                                        <span>{i + 1}</span>
                                    )}
                                </div>
                                <span className="step-label">{label}</span>
                                {i < 2 && <div className={`step-line ${i < stepIndex ? 'filled' : ''}`} />}
                            </div>
                        );
                    })}
                </div>

                <AnimatePresence mode="wait">
                    {/* Step 1: Upload */}
                    {step === 'upload' && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Drop zone */}
                            <div
                                className={`dropzone ${isDragging ? 'active' : ''} ${uploadedPhotos.length > 0 ? 'has-files' : ''}`}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onClick={() => uploadedPhotos.length === 0 && handleBrowse()}
                            >
                                {uploadedPhotos.length === 0 ? (
                                    <div className="dropzone-empty">
                                        <motion.div
                                            className="dropzone-icon"
                                            animate={{ y: isDragging ? -10 : 0 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                <polyline points="17 8 12 3 7 8" />
                                                <line x1="12" y1="3" x2="12" y2="15" />
                                            </svg>
                                        </motion.div>
                                        <h3 className="dropzone-title">Drop photos here</h3>
                                        <p className="dropzone-text">or click to browse files</p>
                                        <p className="dropzone-hint">Supports JPG, PNG, WEBP • Up to 50MB each</p>
                                    </div>
                                ) : (
                                    <div className="upload-grid">
                                        {uploadedPhotos.map((photo, idx) => (
                                            <motion.div
                                                key={photo.id}
                                                className={`upload-thumb ${photo.uploaded ? 'done' : ''}`}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: idx * 0.05 }}
                                            >
                                                <img src={photo.thumb} alt={photo.name} />
                                                <div className="upload-thumb-overlay">
                                                    {!photo.uploaded ? (
                                                        <div className="upload-progress-ring">
                                                            <svg viewBox="0 0 36 36" className="progress-svg">
                                                                <path
                                                                    className="progress-bg"
                                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                />
                                                                <path
                                                                    className="progress-fill"
                                                                    strokeDasharray={`${uploadProgress[photo.id] || 0}, 100`}
                                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                />
                                                            </svg>
                                                            <span className="progress-text">{uploadProgress[photo.id] || 0}%</span>
                                                        </div>
                                                    ) : (
                                                        <motion.div
                                                            className="upload-check"
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                                                        >
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                                                <polyline points="20 6 9 17 4 12" />
                                                            </svg>
                                                        </motion.div>
                                                    )}
                                                </div>
                                                <div className="upload-thumb-info">
                                                    <span className="upload-thumb-name">{photo.name}</span>
                                                    <span className="upload-thumb-size">{photo.size}</span>
                                                </div>
                                            </motion.div>
                                        ))}

                                        {/* Add more button */}
                                        <motion.button
                                            className="upload-add-more"
                                            onClick={(e) => { e.stopPropagation(); handleBrowse(); }}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                                            </svg>
                                            <span>Add More</span>
                                        </motion.button>
                                    </div>
                                )}
                            </div>

                            {/* Upload stats & action */}
                            {uploadedPhotos.length > 0 && (
                                <motion.div
                                    className="upload-actions"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <div className="upload-stats">
                                        <span>{uploadedPhotos.filter(p => p.uploaded).length} / {uploadedPhotos.length} uploaded</span>
                                        {!allUploaded && (
                                            <div className="upload-total-bar">
                                                <motion.div
                                                    className="upload-total-fill"
                                                    animate={{ width: `${(uploadedPhotos.filter(p => p.uploaded).length / uploadedPhotos.length) * 100}%` }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        className={`btn btn-primary ${!allUploaded ? 'disabled' : ''}`}
                                        onClick={moveToOrganize}
                                        disabled={!allUploaded}
                                    >
                                        Organize Photos →
                                    </button>
                                </motion.div>
                            )}
                        </motion.div>
                    )}

                    {/* Step 2: Organize */}
                    {step === 'organizing' && (
                        <motion.div
                            key="organizing"
                            className="organize-section"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Set tabs */}
                            <div className="organize-sets-bar">
                                <div className="organize-sets-tabs">
                                    {sets.map((s) => (
                                        <button
                                            key={s.id}
                                            className={`organize-set-tab ${activeSetId === s.id ? 'active' : ''}`}
                                            onClick={() => setActiveSetId(s.id)}
                                        >
                                            <span>{s.name}</span>
                                            <span className="organize-set-count">{s.photos.length}</span>
                                        </button>
                                    ))}
                                    <button className="organize-add-set" onClick={() => setShowSetModal(true)}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                                        </svg>
                                        New Set
                                    </button>
                                </div>

                                {selectedPhotos.length > 0 && (
                                    <div className="organize-bulk-actions">
                                        <span className="label">{selectedPhotos.length} selected</span>
                                        {sets.filter(s => s.id !== activeSetId).map(s => (
                                            <button key={s.id} className="btn btn-ghost" onClick={() => movePhotosToSet(s.id)} style={{ fontSize: '0.78rem', padding: '6px 14px' }}>
                                                Move to {s.name}
                                            </button>
                                        ))}
                                        <button className="btn btn-ghost" onClick={() => setSelectedPhotos([])} style={{ fontSize: '0.78rem', padding: '6px 14px' }}>
                                            Deselect
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Photo grid for organizing */}
                            <div className="organize-grid">
                                {activeSetPhotos.length === 0 && activeSetId !== 'set-1' ? (
                                    <div className="organize-empty">
                                        <p>No photos in this set yet</p>
                                        <span className="label">Select photos from "All Photos" and move them here</span>
                                    </div>
                                ) : (
                                    (activeSetId === 'set-1' ? uploadedPhotos.filter(p => p.uploaded) : activeSetPhotos).map((photo, idx) => (
                                        <motion.div
                                            key={photo.id}
                                            className={`organize-item ${selectedPhotos.includes(photo.id) ? 'selected' : ''}`}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: idx * 0.03 }}
                                            onClick={() => togglePhotoSelection(photo.id)}
                                            layout
                                        >
                                            <img src={photo.thumb} alt={photo.name} />
                                            <div className="organize-item-check">
                                                {selectedPhotos.includes(photo.id) && (
                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                                                    </motion.div>
                                                )}
                                            </div>
                                            {activeSetId !== 'set-1' && (
                                                <button className="organize-remove" onClick={(e) => { e.stopPropagation(); removePhotoFromSet(activeSetId, photo.id); }}>
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                                                </button>
                                            )}
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            <div className="organize-actions">
                                <button className="btn btn-ghost" onClick={() => setStep('upload')}>
                                    ← Back
                                </button>
                                <button className="btn btn-primary" onClick={() => setStep('done')}>
                                    Create Gallery →
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Done */}
                    {step === 'done' && (
                        <motion.div
                            key="done"
                            className="upload-done"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div
                                className="done-icon"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
                            >
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </motion.div>
                            <h2 className="heading-lg">Gallery Created!</h2>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-lg)' }}>
                                {uploadedPhotos.filter(p => p.uploaded).length} photos across {sets.length} sets
                            </p>
                            <div className="done-actions">
                                <button className="btn btn-primary" onClick={() => window.location.href = '/customizer'}>
                                    Customize Gallery
                                </button>
                                <button className="btn btn-ghost" onClick={() => window.location.href = '/templates'}>
                                    Choose Template
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* New Set Modal */}
                <AnimatePresence>
                    {showSetModal && (
                        <motion.div
                            className="set-modal-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowSetModal(false)}
                        >
                            <motion.div
                                className="set-modal glass-strong"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <h3 className="heading-md">Create New Set</h3>
                                <input
                                    className="set-modal-input"
                                    type="text"
                                    placeholder="e.g., Ceremony, Portraits, Reception"
                                    value={newSetName}
                                    onChange={(e) => setNewSetName(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleCreateSet()}
                                    autoFocus
                                />
                                <div className="set-modal-actions">
                                    <button className="btn btn-ghost" onClick={() => setShowSetModal(false)}>Cancel</button>
                                    <button className="btn btn-primary" onClick={handleCreateSet}>Create Set</button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
