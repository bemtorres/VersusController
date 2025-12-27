'use client';

import { useStore } from '@/lib/store';
import MainMenu from './screens/MainMenu';
import PlayerSelect from './screens/PlayerSelect';
import CharacterSelect from './screens/CharacterSelect';
import VersusScreen from './screens/VersusScreen';
import FightScreen from './screens/FightScreen';
import ResultScreen from './screens/ResultScreen';

export default function ArenaDisplay() {
    const { screen } = useStore();

    const renderScreen = () => {
        switch (screen) {
            case 'MENU': return <MainMenu />;
            case 'PLAYER_SELECT': return <PlayerSelect />;
            case 'CHARACTER_SELECT': return <CharacterSelect />;
            case 'VERSUS': return <VersusScreen />;
            case 'FIGHT': return <FightScreen />;
            case 'RESULT': return <ResultScreen />;
            default: return <MainMenu />;
        }
    };

    return (
        <div className="w-screen h-screen bg-black overflow-hidden relative">
            {/* Background Layer (can be replaced with video/image) */}
            {/* Background Layer */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_200px,#3b82f615,transparent)]"></div>

            {/* Content Layer */}
            <div className="relative z-10 w-full h-full">
                {renderScreen()}
            </div>
        </div>
    );
}
