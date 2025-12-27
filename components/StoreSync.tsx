'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store';

export default function StoreSync() {
    useEffect(() => {
        // Initial hydration
        useStore.persist.rehydrate();

        const handleStorage = (e: StorageEvent) => {
            if (e.key === 'arcade-storage') {
                useStore.persist.rehydrate();
            }
        };

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    return null;
}
