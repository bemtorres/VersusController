import { useStore } from '@/lib/store';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';

export default function ResultScreen() {
    const { match, leftPlayer, rightPlayer } = useStore();
    const characters = useLiveQuery(() => db.characters.toArray());

    const winnerName = match.winner === 'LEFT' ? leftPlayer.name : match.winner === 'RIGHT' ? rightPlayer.name : 'DRAW';
    const colorClass = match.winner === 'LEFT' ? 'text-blue-500' : match.winner === 'RIGHT' ? 'text-red-500' : 'text-white';

    const winnerId = match.winner === 'LEFT' ? leftPlayer.characterId : match.winner === 'RIGHT' ? rightPlayer.characterId : null;
    const winnerChar = characters?.find(c => c.id?.toString() === winnerId);

    return (
        <div className="flex flex-col items-center justify-center h-full bg-black/90 relative overflow-hidden">
            {/* Winner Background Effect */}
            <div className={`absolute inset-0 opacity-20 bg-gradient-to-t ${match.winner === 'LEFT' ? 'from-blue-900' : 'from-red-900'} to-transparent animate-pulse`}></div>

            <div className="z-10 flex flex-col items-center">
                <h2 className="text-5xl text-white font-bold uppercase tracking-[1em] mb-8 drop-shadow-lg animate-in fade-in slide-in-from-top duration-1000">WINNER</h2>

                {/* Winner Pose */}
                <div className="h-[500px] mb-8 animate-in zoom-in duration-500">
                    {winnerChar?.poseWinner ? (
                        <img src={winnerChar.poseWinner} className="h-full object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]" />
                    ) : (
                        <div className="h-full w-64 bg-slate-800/50 rounded-lg animate-pulse"></div>
                    )}
                </div>

                <h1 className={`text-[10rem] leading-none font-black uppercase italic tracking-tighter drop-shadow-[0_0_50px_rgba(255,255,255,0.4)] ${colorClass} animate-pulse`}>
                    {winnerName}
                </h1>
            </div>
        </div>
    );
}
