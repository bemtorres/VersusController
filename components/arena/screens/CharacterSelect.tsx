import { useStore } from '@/lib/store';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { User } from 'lucide-react';

export default function CharacterSelect() {
    const { leftPlayer, rightPlayer } = useStore();
    const characters = useLiveQuery(() => db.characters.toArray());

    const p1Char = characters?.find(c => c.id?.toString() === leftPlayer.characterId);
    const p2Char = characters?.find(c => c.id?.toString() === rightPlayer.characterId);

    return (
        <div className="flex flex-col items-center justify-center h-full bg-slate-950/80">
            <h2 className="text-5xl font-black text-white mb-12 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] italic">
                Select Your Fighter
            </h2>

            <div className="flex w-full justify-between px-24 items-end">
                {/* P1 Selection */}
                <div className="flex flex-col items-center relative group">
                    <div className="w-80 h-[500px] bg-slate-900/80 border-4 border-blue-500 mb-6 flex items-center justify-center overflow-hidden rounded-xl shadow-[0_0_50px_rgba(59,130,246,0.3)] transition-all duration-300 transform group-hover:scale-105">
                        {p1Char?.posePresentation ? (
                            <img src={p1Char.posePresentation} className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center text-blue-500/50">
                                <User className="w-24 h-24 mb-4" />
                                <span className="text-2xl font-bold">P1 SELECT</span>
                            </div>
                        )}
                        {/* Name Tag */}
                        {p1Char && (
                            <div className="absolute bottom-0 w-full bg-blue-600/90 text-white text-center py-2 font-black text-2xl uppercase tracking-wider">
                                {p1Char.name}
                            </div>
                        )}
                    </div>
                    <div className="text-3xl font-black text-blue-500 italic tracking-tighter">PLAYER 1</div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-4 gap-4 mb-12 mx-8">
                    {characters?.map((char) => (
                        <div
                            key={char.id}
                            className={`w-28 h-28 bg-slate-800 border-2 flex items-center justify-center overflow-hidden relative transition-all duration-200
                                ${leftPlayer.characterId === char.id?.toString() ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-110 z-10' : ''}
                                ${rightPlayer.characterId === char.id?.toString() ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.6)] scale-110 z-10' : ''}
                                ${leftPlayer.characterId !== char.id?.toString() && rightPlayer.characterId !== char.id?.toString() ? 'border-slate-600 opacity-70' : ''}
                            `}
                        >
                            {char.posePresentation ? (
                                <img src={char.posePresentation} className="w-full h-full object-cover" />
                            ) : (
                                <User className="text-slate-500" />
                            )}
                            <div className="absolute bottom-0 w-full bg-black/60 text-white text-[10px] text-center py-0.5 font-bold truncate px-1">
                                {char.name}
                            </div>
                        </div>
                    ))}
                    {/* Fillers if empty */}
                    {!characters?.length && Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="w-28 h-28 bg-slate-900/50 border border-slate-800 rounded-lg animate-pulse"></div>
                    ))}
                </div>

                {/* P2 Selection */}
                <div className="flex flex-col items-center relative group">
                    <div className="w-80 h-[500px] bg-slate-900/80 border-4 border-red-500 mb-6 flex items-center justify-center overflow-hidden rounded-xl shadow-[0_0_50px_rgba(239,68,68,0.3)] transition-all duration-300 transform group-hover:scale-105">
                        {p2Char?.posePresentation ? (
                            <img src={p2Char.posePresentation} className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center text-red-500/50">
                                <User className="w-24 h-24 mb-4" />
                                <span className="text-2xl font-bold">P2 SELECT</span>
                            </div>
                        )}
                        {/* Name Tag */}
                        {p2Char && (
                            <div className="absolute bottom-0 w-full bg-red-600/90 text-white text-center py-2 font-black text-2xl uppercase tracking-wider">
                                {p2Char.name}
                            </div>
                        )}
                    </div>
                    <div className="text-3xl font-black text-red-500 italic tracking-tighter">PLAYER 2</div>
                </div>
            </div>
        </div>
    );
}
