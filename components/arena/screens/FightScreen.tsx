import { useStore } from '@/lib/store';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';

export default function FightScreen() {
    const { leftPlayer, rightPlayer } = useStore();
    const characters = useLiveQuery(() => db.characters.toArray());

    const p1Char = characters?.find(c => c.id?.toString() === leftPlayer.characterId);
    const p2Char = characters?.find(c => c.id?.toString() === rightPlayer.characterId);

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* Background Overlay for intensity */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40 pointer-events-none z-10"></div>

            {/* Characters Layer */}
            <div className="absolute bottom-0 w-full flex justify-between px-32 items-end z-0">
                {/* P1 Character */}
                <div className="w-[500px] h-[600px] relative animate-in slide-in-from-left duration-700">
                    {p1Char?.poseCombat ? (
                        <img src={p1Char.poseCombat} className="w-full h-full object-contain object-bottom drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]" />
                    ) : (
                        <div className="w-full h-full bg-blue-500/20 blur-xl rounded-full"></div>
                    )}
                </div>

                {/* P2 Character */}
                <div className="w-[500px] h-[600px] relative animate-in slide-in-from-right duration-700">
                    {p2Char?.poseCombat ? (
                        <img src={p2Char.poseCombat} className="w-full h-full object-contain object-bottom drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] transform scale-x-[-1]" />
                    ) : (
                        <div className="w-full h-full bg-red-500/20 blur-xl rounded-full"></div>
                    )}
                </div>
            </div>

            {/* HUD Layer */}
            <div className="absolute top-10 left-10 right-10 flex justify-between items-start z-20">
                {/* P1 Health Bar */}
                <div className="w-1/3">
                    <div className="flex items-end justify-between mb-1 px-2">
                        <span className="text-2xl font-black text-white italic tracking-wider drop-shadow-md">{leftPlayer.name}</span>
                    </div>
                    <div className="h-10 bg-slate-900/80 border-4 border-slate-600 skew-x-12 relative overflow-hidden shadow-lg">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-yellow-400 to-orange-500 w-full shadow-[0_0_20px_rgba(234,179,8,0.5)]"></div>
                        {/* Glare effect */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/30"></div>
                    </div>
                </div>

                {/* Timer */}
                <div className="relative top-[-10px]">
                    <div className="text-8xl font-black text-yellow-400 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)] font-mono tracking-tighter">
                        99
                    </div>
                </div>

                {/* P2 Health Bar */}
                <div className="w-1/3 text-right">
                    <div className="flex items-end justify-between mb-1 px-2 flex-row-reverse">
                        <span className="text-2xl font-black text-white italic tracking-wider drop-shadow-md">{rightPlayer.name}</span>
                    </div>
                    <div className="h-10 bg-slate-900/80 border-4 border-slate-600 -skew-x-12 relative overflow-hidden shadow-lg">
                        <div className="absolute inset-0 bg-gradient-to-l from-yellow-500 via-yellow-400 to-orange-500 w-full shadow-[0_0_20px_rgba(234,179,8,0.5)]"></div>
                        {/* Glare effect */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/30"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
