import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'lumashare_favorites';

function loadFavorites() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : {};
    } catch {
        return {};
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
        // localStorage might be full or disabled
    }
}

export function useFavorites(galleryId) {
    const [allFavorites, setAllFavorites] = useState(loadFavorites);

    const favorites = allFavorites[galleryId] || [];

    useEffect(() => {
        saveFavorites(allFavorites);
    }, [allFavorites]);

    const toggleFavorite = useCallback((photoId) => {
        setAllFavorites(prev => {
            const galleryFavs = prev[galleryId] || [];
            const exists = galleryFavs.includes(photoId);
            return {
                ...prev,
                [galleryId]: exists
                    ? galleryFavs.filter(id => id !== photoId)
                    : [...galleryFavs, photoId],
            };
        });
    }, [galleryId]);

    const isFavorite = useCallback((photoId) => {
        return favorites.includes(photoId);
    }, [favorites]);

    const clearFavorites = useCallback(() => {
        setAllFavorites(prev => ({
            ...prev,
            [galleryId]: [],
        }));
    }, [galleryId]);

    return {
        favorites,
        favoriteCount: favorites.length,
        toggleFavorite,
        isFavorite,
        clearFavorites,
    };
}
