import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGalleryConfig } from '../hooks/useGalleryConfig';
import { getTemplateById } from '../data/templatePresets';
import templatePresets from '../data/templatePresets';
import './CustomizerPage.css';

const samplePhotos = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80',
    'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&q=80',
    'https://images.unsplash.com/photo-1525772764200-be829a350797?w=400&q=80',
    'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&q=80',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=80',
];

const fontOptions = [
    { label: 'Playfair + Inter', heading: "'Playfair Display', serif", body: "'Inter', sans-serif" },
    { label: 'Inter + Inter', heading: "'Inter', sans-serif", body: "'Inter', sans-serif" },
    { label: 'Georgia + System', heading: "Georgia, serif", body: "-apple-system, sans-serif" },
    { label: 'Outfit + Inter', heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
];

const accentColors = [
    { name: 'Gold', color: '#c9a84c' },
    { name: 'Rose', color: '#e8736f' },
    { name: 'Teal', color: '#4ecdc4' },
    { name: 'Coral', color: '#ff6b6b' },
    { name: 'Lavender', color: '#9b87f5' },
    { name: 'Ember', color: '#f4845f' },
    { name: 'Mint', color: '#6bcb77' },
    { name: 'Ice', color: '#74b9ff' },
];

const coverStyles = [
    { id: 'fullbleed', label: 'Full Bleed', icon: '▓' },
    { id: 'split', label: 'Split', icon: '◧' },
    { id: 'minimal', label: 'Minimal', icon: '◻' },
    { id: 'overlay', label: 'Overlay', icon: '◨' },
];

const navStyles = [
    { id: 'underline', label: 'Underline' },
    { id: 'pills', label: 'Pills' },
    { id: 'tabs', label: 'Tabs' },
    { id: 'dots', label: 'Dots' },
];

const hoverEffects = [
    { id: 'zoom', label: 'Zoom' },
    { id: 'fade', label: 'Fade' },
    { id: 'scale', label: 'Scale' },
    { id: 'slide', label: 'Slide' },
    { id: 'grain', label: 'Film Grain' },
];

// Collapsible control section
function Section({ title, icon, children, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className={`ctrl-section ${open ? 'open' : ''}`}>
            <button className="ctrl-section-header" onClick={() => setOpen(!open)}>
                <span className="ctrl-section-icon">{icon}</span>
                <span className="ctrl-section-title">{title}</span>
                <svg className="ctrl-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="ctrl-section-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <div className="ctrl-section-inner">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Range slider with label
function Slider({ label, value, min, max, step = 1, onChange, unit = '' }) {
    return (
        <div className="ctrl-field">
            <div className="ctrl-field-header">
                <span className="ctrl-label">{label}</span>
                <span className="ctrl-value">{value}{unit}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="ctrl-range"
            />
        </div>
    );
}

// Quick-select chips
function ChipSelect({ options, value, onChange }) {
    return (
        <div className="ctrl-chips">
            {options.map((opt) => (
                <button
                    key={opt.id || opt.label}
                    className={`ctrl-chip ${(value === opt.id || value === opt.label) ? 'active' : ''}`}
                    onClick={() => onChange(opt.id || opt.label)}
                >
                    {opt.icon && <span className="ctrl-chip-icon">{opt.icon}</span>}
                    {opt.label}
                </button>
            ))}
        </div>
    );
}

export default function CustomizerPage() {
    const { templateId } = useParams();
    const navigate = useNavigate();
    const { config, updateConfig, applyTemplate, resetConfig, batchUpdate } = useGalleryConfig();
    const [previewDevice, setPreviewDevice] = useState('desktop');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Apply template on mount if templateId provided
    useEffect(() => {
        if (templateId) applyTemplate(templateId);
    }, [templateId, applyTemplate]);

    const previewWidth = previewDevice === 'mobile' ? 375 : previewDevice === 'tablet' ? 768 : '100%';

    return (
        <div className="customizer-page">
            {/* Top bar */}
            <div className="customizer-topbar glass">
                <div className="topbar-left">
                    <button className="btn btn-ghost topbar-back" onClick={() => navigate(-1)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                    </button>
                    <div className="topbar-title-group">
                        <input
                            className="topbar-title-input"
                            value={config.galleryTitle}
                            onChange={(e) => updateConfig('galleryTitle', e.target.value)}
                            placeholder="Gallery Name"
                        />
                    </div>
                </div>

                <div className="topbar-center">
                    {['desktop', 'tablet', 'mobile'].map(d => (
                        <button
                            key={d}
                            className={`device-btn ${previewDevice === d ? 'active' : ''}`}
                            onClick={() => setPreviewDevice(d)}
                            title={d}
                        >
                            {d === 'desktop' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>}
                            {d === 'tablet' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M12 18h.01" /></svg>}
                            {d === 'mobile' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>}
                        </button>
                    ))}
                </div>

                <div className="topbar-right">
                    <button className="btn btn-ghost" onClick={resetConfig} style={{ fontSize: '0.78rem' }}>
                        Reset
                    </button>
                    <button className="btn btn-primary" style={{ fontSize: '0.78rem' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /></svg>
                        Save
                    </button>
                </div>
            </div>

            <div className="customizer-body">
                {/* Sidebar controls */}
                <motion.aside
                    className={`customizer-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}
                    animate={{ width: sidebarCollapsed ? 48 : 340 }}
                    transition={{ duration: 0.3 }}
                >
                    <button
                        className="sidebar-toggle"
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {sidebarCollapsed
                                ? <polyline points="9 18 15 12 9 6" />
                                : <polyline points="15 18 9 12 15 6" />
                            }
                        </svg>
                    </button>

                    {!sidebarCollapsed && (
                        <div className="sidebar-scroll">
                            {/* Quick templates */}
                            <div className="quick-templates">
                                <span className="ctrl-label">Quick Apply</span>
                                <div className="quick-template-row">
                                    {templatePresets.map((t) => (
                                        <button
                                            key={t.id}
                                            className={`quick-template-btn ${templateId === t.id ? 'active' : ''}`}
                                            onClick={() => { applyTemplate(t.id); navigate(`/customizer/${t.id}`, { replace: true }); }}
                                            title={t.name}
                                        >
                                            <div className="quick-template-swatch" style={{ background: t.config.bgColor, borderColor: t.config.accentColor }}>
                                                <div className="quick-template-accent" style={{ background: t.config.accentColor }} />
                                            </div>
                                            <span>{t.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Layout */}
                            <Section title="Layout" icon="⊞" defaultOpen>
                                <Slider label="Columns" value={config.gridColumns} min={1} max={5} onChange={v => updateConfig('gridColumns', v)} />
                                <Slider label="Gap" value={config.gridGap} min={0} max={40} unit="px" onChange={v => updateConfig('gridGap', v)} />
                                <Slider label="Radius" value={config.borderRadius} min={0} max={24} unit="px" onChange={v => updateConfig('borderRadius', v)} />
                            </Section>

                            {/* Cover style */}
                            <Section title="Cover" icon="◧">
                                <ChipSelect options={coverStyles} value={config.coverStyle} onChange={v => updateConfig('coverStyle', v)} />
                            </Section>

                            {/* Typography */}
                            <Section title="Typography" icon="Aa">
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Font Pair</span>
                                    <div className="font-options">
                                        {fontOptions.map(f => (
                                            <button
                                                key={f.label}
                                                className={`font-option ${config.fontHeading === f.heading ? 'active' : ''}`}
                                                onClick={() => batchUpdate({ fontHeading: f.heading, fontBody: f.body })}
                                            >
                                                <span className="font-preview-heading" style={{ fontFamily: f.heading }}>Aa</span>
                                                <span className="font-name">{f.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </Section>

                            {/* Colors */}
                            <Section title="Colors" icon="◉" defaultOpen>
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Theme</span>
                                    <div className="ctrl-chips" style={{ marginTop: '6px' }}>
                                        <button
                                            className={`ctrl-chip ${config.theme === 'dark' ? 'active' : ''}`}
                                            onClick={() => batchUpdate({ theme: 'dark', bgColor: '#0e0e12', surfaceColor: '#1c1c26', textColor: '#f0ece4', textSecondary: '#a8a4a0' })}
                                        >
                                            ◐ Dark
                                        </button>
                                        <button
                                            className={`ctrl-chip ${config.theme === 'light' ? 'active' : ''}`}
                                            onClick={() => batchUpdate({ theme: 'light', bgColor: '#ffffff', surfaceColor: '#f8f8f6', textColor: '#1a1a1a', textSecondary: '#6b6b6b' })}
                                        >
                                            ◑ Light
                                        </button>
                                    </div>
                                </div>
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Accent Color</span>
                                    <div className="accent-grid">
                                        {accentColors.map(c => (
                                            <button
                                                key={c.color}
                                                className={`accent-swatch ${config.accentColor === c.color ? 'active' : ''}`}
                                                style={{ background: c.color }}
                                                onClick={() => updateConfig('accentColor', c.color)}
                                                title={c.name}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </Section>

                            {/* Navigation */}
                            <Section title="Navigation" icon="☰">
                                <ChipSelect options={navStyles} value={config.navStyle} onChange={v => updateConfig('navStyle', v)} />
                            </Section>

                            {/* Effects */}
                            <Section title="Effects" icon="✦">
                                <ChipSelect options={hoverEffects} value={config.hoverEffect} onChange={v => updateConfig('hoverEffect', v)} />
                                <div className="ctrl-field" style={{ marginTop: '12px' }}>
                                    <label className="ctrl-toggle">
                                        <input type="checkbox" checked={config.showCaptions} onChange={e => updateConfig('showCaptions', e.target.checked)} />
                                        <span className="toggle-track">
                                            <span className="toggle-thumb" />
                                        </span>
                                        <span className="ctrl-label">Show Captions</span>
                                    </label>
                                </div>
                            </Section>

                            {/* Gallery info */}
                            <Section title="Gallery Info" icon="ℹ">
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Title</span>
                                    <input
                                        className="ctrl-input"
                                        value={config.galleryTitle}
                                        onChange={e => updateConfig('galleryTitle', e.target.value)}
                                    />
                                </div>
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Subtitle</span>
                                    <input
                                        className="ctrl-input"
                                        value={config.gallerySubtitle}
                                        onChange={e => updateConfig('gallerySubtitle', e.target.value)}
                                    />
                                </div>
                                <div className="ctrl-field">
                                    <span className="ctrl-label">Photographer</span>
                                    <input
                                        className="ctrl-input"
                                        value={config.photographerName}
                                        onChange={e => updateConfig('photographerName', e.target.value)}
                                    />
                                </div>
                            </Section>
                        </div>
                    )}
                </motion.aside>

                {/* Live preview */}
                <div className="customizer-preview-area">
                    <div
                        className="customizer-preview-frame"
                        style={{ maxWidth: previewWidth }}
                    >
                        <div
                            className="preview-gallery"
                            style={{
                                background: config.bgColor,
                                color: config.textColor,
                                fontFamily: config.fontBody,
                                '--preview-accent': config.accentColor,
                                '--preview-surface': config.surfaceColor,
                                '--preview-text-secondary': config.textSecondary,
                                '--preview-radius': `${config.borderRadius}px`,
                            }}
                        >
                            {/* Preview Cover */}
                            <div className={`preview-cover preview-cover-${config.coverStyle}`}>
                                <img src={samplePhotos[0]} alt="Cover" className="preview-cover-img" />
                                <div className="preview-cover-overlay" />
                                <div className="preview-cover-content">
                                    <h2 className="preview-cover-title" style={{ fontFamily: config.fontHeading }}>{config.galleryTitle}</h2>
                                    <p className="preview-cover-sub">{config.gallerySubtitle}</p>
                                    <p className="preview-cover-photographer" style={{ color: config.accentColor }}>by {config.photographerName}</p>
                                </div>
                            </div>

                            {/* Preview Nav */}
                            <div className={`preview-nav preview-nav-${config.navStyle}`} style={{ background: config.surfaceColor }}>
                                {['Ceremony', 'Portraits', 'Reception'].map((s, i) => (
                                    <button
                                        key={s}
                                        className={`preview-nav-item ${i === 0 ? 'active' : ''}`}
                                        style={{
                                            color: i === 0 ? config.accentColor : config.textSecondary,
                                            '--accent': config.accentColor,
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>

                            {/* Preview Grid */}
                            <div
                                className="preview-grid"
                                style={{
                                    gridTemplateColumns: `repeat(${config.gridColumns}, 1fr)`,
                                    gap: `${config.gridGap}px`,
                                    padding: `${config.gridGap}px`,
                                }}
                            >
                                {samplePhotos.map((src, i) => (
                                    <motion.div
                                        key={src}
                                        className={`preview-grid-item hover-${config.hoverEffect}`}
                                        style={{ borderRadius: `${config.borderRadius}px` }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                        layout
                                    >
                                        <img src={src} alt="" />
                                        {config.showCaptions && (
                                            <div className="preview-caption" style={{ color: config.textSecondary }}>
                                                Photo {i + 1}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
