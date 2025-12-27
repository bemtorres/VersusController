'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store';
import { CHARACTERS, GRID_COLS } from '@/lib/characters';

export default function InputManager() {
    const { screen, leftPlayer, rightPlayer, setPlayerCharacter, setPlayerReady } = useStore();

    useEffect(() => {
        if (screen !== 'CHARACTER_SELECT') return;

        const handleKeyDown = (e: KeyboardEvent) => {
            // Helper to move cursor
            const moveCursor = (currentId: string | null, direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
                const currentIndex = CHARACTERS.findIndex(c => c.id === currentId);
                let nextIndex = currentIndex === -1 ? 0 : currentIndex;

                if (currentIndex === -1) return CHARACTERS[0].id;

                switch (direction) {
                    case 'RIGHT':
                        if ((nextIndex + 1) % GRID_COLS !== 0) nextIndex++;
                        break;
                    case 'LEFT':
                        if (nextIndex % GRID_COLS !== 0) nextIndex--;
                        break;
                    case 'DOWN':
                        if (nextIndex + GRID_COLS < CHARACTERS.length) nextIndex += GRID_COLS;
                        break;
                    case 'UP':
                        if (nextIndex - GRID_COLS >= 0) nextIndex -= GRID_COLS;
                        break;
                }
                return CHARACTERS[nextIndex].id;
            };

            // P1 Controls (WASD)
            if (!leftPlayer.ready) {
                if (e.key === 'w' || e.key === 'W') setPlayerCharacter('LEFT', moveCursor(leftPlayer.characterId, 'UP'));
                if (e.key === 's' || e.key === 'S') setPlayerCharacter('LEFT', moveCursor(leftPlayer.characterId, 'DOWN'));
                if (e.key === 'a' || e.key === 'A') setPlayerCharacter('LEFT', moveCursor(leftPlayer.characterId, 'LEFT'));
                if (e.key === 'd' || e.key === 'D') setPlayerCharacter('LEFT', moveCursor(leftPlayer.characterId, 'RIGHT'));
                if (e.key === 'f' || e.key === 'F') setPlayerReady('LEFT', true); // Confirm
            }

            // P2 Controls (Arrows)
            if (!rightPlayer.ready) {
                if (e.key === 'ArrowUp') setPlayerCharacter('RIGHT', moveCursor(rightPlayer.characterId, 'UP'));
                if (e.key === 'ArrowDown') setPlayerCharacter('RIGHT', moveCursor(rightPlayer.characterId, 'DOWN'));
                if (e.key === 'ArrowLeft') setPlayerCharacter('RIGHT', moveCursor(rightPlayer.characterId, 'LEFT'));
                if (e.key === 'ArrowRight') setPlayerCharacter('RIGHT', moveCursor(rightPlayer.characterId, 'RIGHT'));
                if (e.key === 'Enter' || e.key === '0') setPlayerReady('RIGHT', true); // Confirm
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [screen, leftPlayer, rightPlayer, setPlayerCharacter, setPlayerReady]);

    return null;
}
