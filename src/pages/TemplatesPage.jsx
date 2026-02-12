import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import templatePresets, { templateCategories } from '../data/templatePresets';
import './TemplatesPage.css';

// Mini-preview gallery layout renderer
function MiniPreview({ config }) {
    const cols = config.gridColumns;
    const gap = Math.max(config.gridGap / 4, 1);
    const r = Math.min(config.borderRadius / 3, 6);

    // Generate layout blocks
    const blocks = Array.from({ length: 8 }, (_, i) => {
        const heights = [50, 70, 40, 60, 55, 65, 45, 75];
        return { h: heights[i % heights.length] };
    });

    return (
        <div
            className="mini-preview"
            style={{
                background: config.bgColor,
                borderRadius: '8px',
            }}
        >
            {/* Mini nav */}
            <div className="mini-nav" style={{ background: config.surfaceColor, borderColor: `${config.textSecondary}22` }}>
                <div className="mini-logo" style={{ background: config.accentColor, borderRadius: r || 2 }} />
                <div className="mini-nav-items">
                    {[40, 32, 38].map((w, i) => (
                        <div
                            key={i}
                            className="mini-nav-item"
                            style={{
                                width: w,
                                background: i === 0 ? config.accentColor : `${config.textSecondary}40`,
                                borderRadius: config.navStyle === 'pills' ? 8 : 2,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Mini hero */}
            <div className="mini-hero" style={{ background: `${config.accentColor}15` }}>
                <div className="mini-title" style={{ background: config.textColor, width: '60%' }} />
                <div className="mini-subtitle" style={{ background: `${config.textSecondary}60`, width: '40%' }} />
            </div>

            {/* Mini grid */}
            <div
                className="mini-grid"
                style={{
                    gridTemplateColumns: `repeat(${Math.min(cols, 4)}, 1fr)`,
                    gap: gap,
                    padding: gap,
                }}
            >
                {blocks.map((b, i) => (
                    <div
                        key={i}
                        className="mini-block"
                        style={{
                            height: b.h,
                            borderRadius: r,
                            background: `${config.accentColor}${20 + (i % 3) * 8}`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

// Template card with hover live preview
function TemplateCard({ template, index, onSelect }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            className="template-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            layout
        >
            <div className="template-card-visual">
                {/* Background image */}
                <div className="template-card-image">
                    <img src={template.preview} alt={template.name} loading="lazy" />
                    <div className="template-card-gradient" style={{ background: `linear-gradient(135deg, ${template.config.bgColor}ee, ${template.config.bgColor}88)` }} />
                </div>

                {/* Mini preview on hover */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            className="template-card-preview"
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.25 }}
                        >
                            <MiniPreview config={template.config} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Overlay badge */}
                <div className="template-card-badge" style={{ background: template.config.accentColor, color: template.config.bgColor }}>
                    {template.config.theme === 'dark' ? '◐' : '◑'} {template.config.theme}
                </div>
            </div>

            <div className="template-card-body">
                <div className="template-card-info">
                    <h3 className="template-card-title">{template.name}</h3>
                    <p className="template-card-desc">{template.description}</p>
                </div>

                {/* Config chips */}
                <div className="template-card-chips">
                    <span className="config-chip">
                        <span className="config-chip-dot" style={{ background: template.config.accentColor }} />
                        {template.config.gridColumns}-col
                    </span>
                    <span className="config-chip">{template.config.navStyle}</span>
                    <span className="config-chip">{template.config.hoverEffect}</span>
                </div>

                {/* Action */}
                <motion.button
                    className="btn btn-primary template-use-btn"
                    onClick={() => onSelect(template)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    Use Template
                </motion.button>
            </div>
        </motion.div>
    );
}

export default function TemplatesPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const navigate = useNavigate();

    const filtered = activeCategory === 'all'
        ? templatePresets
        : templatePresets.filter(t => t.category === activeCategory);

    const handleSelect = (template) => {
        navigate(`/customizer/${template.id}`);
    };

    return (
        <div className="templates-page">
            <div className="templates-container">
                {/* Header */}
                <motion.div
                    className="templates-header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="label">Gallery Themes</span>
                    <h1 className="heading-lg">Choose a Template</h1>
                    <p className="templates-subtitle">
                        Start with a professionally designed theme, then customize every detail
                    </p>
                </motion.div>

                {/* Category filter */}
                <motion.div
                    className="templates-filter"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {templateCategories.map((cat) => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </motion.div>

                {/* Grid */}
                <motion.div className="templates-grid" layout>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((t, i) => (
                            <TemplateCard
                                key={t.id}
                                template={t}
                                index={i}
                                onSelect={handleSelect}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    className="templates-bottom"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <p className="templates-bottom-text">
                        Or start from scratch with a blank canvas
                    </p>
                    <button className="btn btn-ghost" onClick={() => navigate('/customizer')}>
                        Open Customizer →
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
