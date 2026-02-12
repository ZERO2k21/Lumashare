import { useState, useCallback, useEffect } from 'react';
import { getTemplateById } from '../data/templatePresets';

const STORAGE_KEY = 'lumashare_gallery_config';

const defaultConfig = {
    theme: 'dark',
    bgColor: '#0e0e12',
    surfaceColor: '#1c1c26',
    textColor: '#f0ece4',
    textSecondary: '#a8a4a0',
    accentColor: '#c9a84c',
    fontHeading: "'Playfair Display', serif",
    fontBody: "'Inter', sans-serif",
    gridColumns: 3,
    gridGap: 12,
    borderRadius: 12,
    coverStyle: 'fullbleed',
    navStyle: 'pills',
    hoverEffect: 'zoom',
    showCaptions: false,
    galleryTitle: 'My Gallery',
    gallerySubtitle: 'A beautiful collection',
    photographerName: 'Lumashare Studio',
};

function loadConfig() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? { ...defaultConfig, ...JSON.parse(stored) } : { ...defaultConfig };
    } catch {
        return { ...defaultConfig };
    }
}

function saveConfig(config) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch { /* ignore */ }
}

export function useGalleryConfig() {
    const [config, setConfig] = useState(loadConfig);

    useEffect(() => {
        saveConfig(config);
    }, [config]);

    const updateConfig = useCallback((key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    }, []);

    const applyTemplate = useCallback((templateId) => {
        const template = getTemplateById(templateId);
        if (template) {
            setConfig(prev => ({ ...prev, ...template.config }));
        }
    }, []);

    const resetConfig = useCallback(() => {
        setConfig({ ...defaultConfig });
    }, []);

    const batchUpdate = useCallback((updates) => {
        setConfig(prev => ({ ...prev, ...updates }));
    }, []);

    return {
        config,
        updateConfig,
        applyTemplate,
        resetConfig,
        batchUpdate,
    };
}

export { defaultConfig };
