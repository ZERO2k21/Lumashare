import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './SetNav.css';

export default function SetNav({ sets, activeSet, onSetClick }) {
    const [isSticky, setIsSticky] = useState(false);
    const navRef = useRef(null);
    const sentinelRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsSticky(!entry.isIntersecting),
            { threshold: 0 }
        );
        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div ref={sentinelRef} className="set-nav-sentinel" />
            <nav ref={navRef} className={`set-nav ${isSticky ? 'sticky' : ''}`}>
                <div className="set-nav-inner">
                    <div className="set-nav-scroll">
                        {sets.map((set) => (
                            <button
                                key={set.id}
                                className={`set-nav-item ${activeSet === set.id ? 'active' : ''}`}
                                onClick={() => onSetClick(set.id)}
                            >
                                <span className="set-nav-label">{set.name}</span>
                                <span className="set-nav-count">{set.photos.length}</span>
                                {activeSet === set.id && (
                                    <motion.div
                                        className="set-nav-indicator"
                                        layoutId="setIndicator"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>
        </>
    );
}
