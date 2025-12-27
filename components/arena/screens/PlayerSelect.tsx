import { useStore } from '@/lib/store';

export default function PlayerSelect() {
    const { leftPlayer, rightPlayer } = useStore();

    return (
        <div className="flex items-center justify-around h-full px-20">
            <div className={`flex flex-col items-center transition-opacity ${leftPlayer.ready ? 'opacity-100' : 'opacity-50'}`}>
                <h2 className="text-4xl font-bold text-blue-400 mb-4">PLAYER 1</h2>
                <div className="text-6xl font-black text-white uppercase">{leftPlayer.name || 'WAITING...'}</div>
                {leftPlayer.ready && <div className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded">READY</div>}
            </div>

            <div className={`flex flex-col items-center transition-opacity ${rightPlayer.ready ? 'opacity-100' : 'opacity-50'}`}>
                <h2 className="text-4xl font-bold text-red-400 mb-4">PLAYER 2</h2>
                <div className="text-6xl font-black text-white uppercase">{rightPlayer.name || 'WAITING...'}</div>
                {rightPlayer.ready && <div className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded">READY</div>}
            </div>
        </div>
    );
}
