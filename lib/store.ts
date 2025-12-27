import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type ScreenState = 'MENU' | 'PLAYER_SELECT' | 'CHARACTER_SELECT' | 'VERSUS' | 'FIGHT' | 'RESULT';

export type PlayerSide = 'LEFT' | 'RIGHT';

export interface PlayerState {
    name: string;
    characterId: string | null;
    ready: boolean;
    score: number;
}

export interface MatchState {
    winner: PlayerSide | 'DRAW' | null;
    timestamp: number | null;
}

interface AppState {
    screen: ScreenState;
    leftPlayer: PlayerState;
    rightPlayer: PlayerState;
    match: MatchState;
    eventName: string;
    eventBackground: string | null;
    eventLogo: string | null;

    // Actions
    setScreen: (screen: ScreenState) => void;
    setPlayerName: (side: PlayerSide, name: string) => void;
    setPlayerCharacter: (side: PlayerSide, characterId: string) => void;
    setPlayerReady: (side: PlayerSide, ready: boolean) => void;
    setWinner: (winner: PlayerSide | 'DRAW') => void;
    setEventDetails: (name: string, background: string | null, logo: string | null) => void;
    resetMatch: () => void;
    resetApp: () => void;
}

const initialPlayerState: PlayerState = {
    name: '',
    characterId: null,
    ready: false,
    score: 0,
};

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            screen: 'MENU',
            leftPlayer: { ...initialPlayerState },
            rightPlayer: { ...initialPlayerState },
            match: { winner: null, timestamp: null },
            eventName: 'ARCADE EVENT',
            eventBackground: null,
            eventLogo: '/versuscontroller.png',

            setScreen: (screen) => set({ screen }),

            setPlayerName: (side, name) => set((state) => ({
                [side === 'LEFT' ? 'leftPlayer' : 'rightPlayer']: {
                    ...state[side === 'LEFT' ? 'leftPlayer' : 'rightPlayer'],
                    name,
                }
            })),

            setPlayerCharacter: (side, characterId) => set((state) => ({
                [side === 'LEFT' ? 'leftPlayer' : 'rightPlayer']: {
                    ...state[side === 'LEFT' ? 'leftPlayer' : 'rightPlayer'],
                    characterId,
                }
            })),

            setPlayerReady: (side, ready) => set((state) => ({
                [side === 'LEFT' ? 'leftPlayer' : 'rightPlayer']: {
                    ...state[side === 'LEFT' ? 'leftPlayer' : 'rightPlayer'],
                    ready,
                }
            })),

            setWinner: (winner) => set({
                match: { winner, timestamp: Date.now() },
                screen: 'RESULT',
            }),

            setEventDetails: (name, background, logo) => set({ eventName: name, eventBackground: background, eventLogo: logo }),

            resetMatch: () => set({
                screen: 'MENU',
                leftPlayer: { ...initialPlayerState },
                rightPlayer: { ...initialPlayerState },
                match: { winner: null, timestamp: null },
            }),

            resetApp: () => set({
                screen: 'MENU',
                leftPlayer: { ...initialPlayerState },
                rightPlayer: { ...initialPlayerState },
                match: { winner: null, timestamp: null },
                eventName: 'ARCADE EVENT',
                eventBackground: null,
                eventLogo: '/versuscontroller.png',
            }),
        }),
        {
            name: 'arcade-storage',
            storage: createJSONStorage(() => localStorage),
            skipHydration: true, // We will hydrate manually in StoreSync to avoid hydration mismatch
        }
    )
);
