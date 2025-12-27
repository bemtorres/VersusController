import { useStore } from '@/lib/store';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { User } from 'lucide-react';

export default function VersusScreen() {
    const { leftPlayer, rightPlayer } = useStore();
    const characters = useLiveQuery(() => db.characters.toArray());

    const p1Char = characters?.find(c => c.id?.toString() === leftPlayer.characterId);
    const p2Char = characters?.find(c => c.id?.toString() === rightPlayer.characterId);

    return (
        <div className="flex items-center justify-between h-full px-20">
            {/* Left Player */}
            <div className="flex flex-col items-center animate-in slide-in-from-left duration-1000">
                <div className="w-80 h-80 bg-blue-900/50 rounded-full mb-8 border-8 border-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.6)] overflow-hidden relative">
                    {p1Char?.posePresentation ? (
                        <img src={p1Char.posePresentation} className="w-full h-full object-cover scale-110" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-blue-500/50">
                            <User className="w-32 h-32" />
                        </div>
                    )}
                </div>
                <h2 className="text-7xl font-black text-white uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(59,130,246,0.8)] italic transform -skew-x-12">
                    {leftPlayer.name || 'PLAYER 1'}
                </h2>
                {p1Char && <div className="text-3xl font-bold text-blue-400 mt-2 uppercase tracking-widest">{p1Char.name}</div>}
            </div>

            {/* VS */}
            <div className="relative z-10">
                <div className="text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-red-600 italic animate-pulse drop-shadow-[0_0_30px_rgba(239,68,68,0.8)]">
                    VS
                </div>
            </div>

            {/* Right Player */}
            <div className="flex flex-col items-center animate-in slide-in-from-right duration-1000">
                <div className="w-80 h-80 bg-red-900/50 rounded-full mb-8 border-8 border-red-500 shadow-[0_0_80px_rgba(239,68,68,0.6)] overflow-hidden relative">
                    {p2Char?.posePresentation ? (
                        <img src={p2Char.posePresentation} className="w-full h-full object-cover scale-110" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-red-500/50">
                            <User className="w-32 h-32" />
                        </div>
                    )}
                </div>
                <h2 className="text-7xl font-black text-white uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] italic transform -skew-x-12">
                    {rightPlayer.name || 'PLAYER 2'}
                </h2>
                {p2Char && <div className="text-3xl font-bold text-red-400 mt-2 uppercase tracking-widest">{p2Char.name}</div>}
            </div>
        </div>
    );
}
