'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore, ScreenState } from '@/lib/store';
import { useToast } from '@/lib/toast';
import { db, Player } from '@/lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import PlayerManager from './PlayerManager';
import CharacterManager from './CharacterManager';
import MainMenu from '@/components/arena/screens/MainMenu';
import { Users, Swords, Trophy, Monitor, Settings, History as HistoryIcon, Play, Square, Upload, Gamepad2, User } from 'lucide-react';
import { clsx } from 'clsx';

// Helper component for scaling the preview
function ScaledPreview({ children }: { children: React.ReactNode }) {
    const [scale, setScale] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const updateScale = () => {
            if (containerRef.current) {
                const { width } = containerRef.current.getBoundingClientRect();
                // Target width is 1920px (Full HD)
                setScale(width / 1920);
            }
        };

        updateScale();
        window.addEventListener('resize', updateScale);
        return () => window.removeEventListener('resize', updateScale);
    }, []);

    return (
        <div ref={containerRef} className="w-full aspect-video bg-black relative overflow-hidden">
            <div
                style={{
                    width: '1920px',
                    height: '1080px',
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left'
                }}
                className="absolute top-0 left-0 pointer-events-none"
            >
                {children}
            </div>
        </div>
    );
}

export default function AdminDashboard() {
    const {
        screen, leftPlayer, rightPlayer, match, eventName, eventBackground, eventLogo,
        setScreen, setPlayerName, setPlayerReady, setWinner, resetMatch, resetApp, setEventDetails, setPlayerCharacter
    } = useStore();
    const { addToast } = useToast();

    const [activeTab, setActiveTab] = useState<'PLAYERS' | 'CHARACTERS' | 'BATTLE' | 'HISTORY' | 'SETTINGS'>('BATTLE');

    // Settings State
    const [tempEventName, setTempEventName] = useState(eventName);

    // Battle Setup State
    const [selectedP1, setSelectedP1] = useState<Player | null>(null);
    const [selectedP2, setSelectedP2] = useState<Player | null>(null);

    // Character Selection State
    const characters = useLiveQuery(() => db.characters.toArray());

    const startBattle = () => {
        if (selectedP1) setPlayerName('LEFT', selectedP1.nickname);
        if (selectedP2) setPlayerName('RIGHT', selectedP2.nickname);

        // Reset state and go to Char Select
        resetMatch();
        // Re-apply names after reset
        setTimeout(() => {
            if (selectedP1) setPlayerName('LEFT', selectedP1.nickname);
            if (selectedP2) setPlayerName('RIGHT', selectedP2.nickname);
            setScreen('CHARACTER_SELECT');
            addToast('New battle started!', 'success');
        }, 100);
    };

    const nextStage = () => {
        if (screen === 'CHARACTER_SELECT') setScreen('VERSUS');
        else if (screen === 'VERSUS') setScreen('FIGHT');
    };

    const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                if (typeof window !== 'undefined' && (window as any).electron) {
                    const base64Data = reader.result as string;
                    const buffer = base64Data.split(',')[1];
                    const fileName = `bg-${Date.now()}-${file.name}`;

                    try {
                        // @ts-ignore
                        const savedPath = await (window as any).electron.saveImage(fileName, buffer);
                        setEventDetails(eventName, savedPath, eventLogo);
                        addToast('Background uploaded successfully', 'success');
                    } catch (err) {
                        console.error("Failed to save image", err);
                        addToast("Error saving image to disk", 'error');
                    }
                } else {
                    setEventDetails(eventName, reader.result as string, eventLogo);
                    addToast('Background updated (Memory Only)', 'info');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                if (typeof window !== 'undefined' && (window as any).electron) {
                    const base64Data = reader.result as string;
                    const buffer = base64Data.split(',')[1];
                    const fileName = `logo-${Date.now()}-${file.name}`;

                    try {
                        // @ts-ignore
                        const savedPath = await (window as any).electron.saveImage(fileName, buffer);
                        setEventDetails(eventName, eventBackground, savedPath);
                        addToast('Logo uploaded successfully', 'success');
                    } catch (err) {
                        console.error("Failed to save image", err);
                        addToast("Error saving image to disk", 'error');
                    }
                } else {
                    setEventDetails(eventName, eventBackground, reader.result as string);
                    addToast('Logo updated (Memory Only)', 'info');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const saveSettings = () => {
        setEventDetails(tempEventName, eventBackground, eventLogo);
        addToast('Settings saved successfully!', 'success');
    };

    const openSimulator = async () => {
        if (typeof window !== 'undefined') {
            const isElectron = (window as any).electron;
            const isElectronUA = navigator.userAgent.toLowerCase().includes('electron');

            if (isElectron) {
                try {
                    await (window as any).electron.openArena();
                    addToast('Simulator window opened', 'success');
                } catch (error) {
                    console.error("Failed to open arena", error);
                    addToast('Failed to open simulator', 'error');
                }
            } else if (isElectronUA) {
                // User is in Electron but bridge is missing
                addToast('Error: Electron bridge failed to load. Check console.', 'error');
            } else {
                // User is in Browser
                addToast('Feature unavailable in Browser. Use the Desktop App.', 'info');
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold text-blue-500 tracking-tight">ARCADE ADMIN</h1>
                    <div className="text-xs text-slate-500 mt-1">Control Center v2.0</div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('BATTLE')}
                        className={clsx("w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all", activeTab === 'BATTLE' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-slate-800 text-slate-400")}
                    >
                        <Swords className="w-5 h-5" /> Battle Control
                    </button>
                    <button
                        onClick={() => setActiveTab('PLAYERS')}
                        className={clsx("w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all", activeTab === 'PLAYERS' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-slate-800 text-slate-400")}
                    >
                        <Users className="w-5 h-5" /> Players DB
                    </button>
                    <button
                        onClick={() => setActiveTab('CHARACTERS')}
                        className={clsx("w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all", activeTab === 'CHARACTERS' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-slate-800 text-slate-400")}
                    >
                        <Gamepad2 className="w-5 h-5" /> Characters
                    </button>
                    <button
                        onClick={() => setActiveTab('HISTORY')}
                        className={clsx("w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all", activeTab === 'HISTORY' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-slate-800 text-slate-400")}
                    >
                        <HistoryIcon className="w-5 h-5" /> History
                    </button>
                    <button
                        onClick={() => setActiveTab('SETTINGS')}
                        className={clsx("w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all", activeTab === 'SETTINGS' ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-slate-800 text-slate-400")}
                    >
                        <Settings className="w-5 h-5" /> Settings
                    </button>
                </nav>

                <div className="p-4 border-t border-slate-800 space-y-2">
                    <button
                        onClick={openSimulator}
                        className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 transition-all"
                    >
                        <Monitor className="w-4 h-4" /> OPEN SIMULATOR
                    </button>

                    <div className="bg-black/40 rounded p-3">
                        <div className="text-xs text-slate-500 uppercase font-bold mb-1">Live Status</div>
                        <div className="flex items-center gap-2 text-green-400 font-mono text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            {screen}
                        </div>
                    </div>
                    <button onClick={resetApp} className="w-full py-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 text-xs rounded border border-red-900/50 transition-colors">
                        EMERGENCY RESET
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden flex flex-col">
                {activeTab === 'PLAYERS' && (
                    <div className="h-full p-6">
                        <PlayerManager />
                    </div>
                )}

                {activeTab === 'CHARACTERS' && (
                    <div className="h-full p-6">
                        <CharacterManager />
                    </div>
                )}

                {activeTab === 'BATTLE' && (
                    <div className="h-full p-6 overflow-y-auto">
                        {/* Setup Phase - Only show if NOT in active battle flow or if manually resetting */}
                        {screen === 'MENU' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                {/* P1 Selection */}
                                <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
                                    <h3 className="text-blue-400 font-bold mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> PLAYER 1 (Left)</h3>
                                    <PlayerManager onSelect={setSelectedP1} />
                                    {selectedP1 && (
                                        <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800/50 rounded flex items-center gap-3">
                                            {selectedP1.avatar && <img src={selectedP1.avatar} className="w-10 h-10 rounded-full object-cover" />}
                                            <span className="font-bold text-lg">{selectedP1.nickname}</span>
                                        </div>
                                    )}
                                </div>

                                {/* P2 Selection */}
                                <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
                                    <h3 className="text-red-400 font-bold mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> PLAYER 2 (Right)</h3>
                                    <PlayerManager onSelect={setSelectedP2} />
                                    {selectedP2 && (
                                        <div className="mt-4 p-3 bg-red-900/20 border border-red-800/50 rounded flex items-center gap-3">
                                            {selectedP2.avatar && <img src={selectedP2.avatar} className="w-10 h-10 rounded-full object-cover" />}
                                            <span className="font-bold text-lg">{selectedP2.nickname}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Action Bar */}
                        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-slate-300 mb-1">Simulation Control</h3>
                                <p className="text-sm text-slate-500">Manage the flow of the event</p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={startBattle}
                                    disabled={!selectedP1 || !selectedP2}
                                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg flex items-center gap-2 shadow-lg shadow-blue-900/20"
                                >
                                    <Play className="w-5 h-5" /> START NEW BATTLE
                                </button>

                                {(screen === 'CHARACTER_SELECT' || screen === 'VERSUS') && (
                                    <button
                                        onClick={nextStage}
                                        className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg flex items-center gap-2 shadow-lg shadow-green-900/20 animate-pulse"
                                    >
                                        NEXT STAGE <Play className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Character Selection UI (Active during CHARACTER_SELECT) */}
                        {screen === 'CHARACTER_SELECT' && (
                            <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 mb-6 animate-in fade-in slide-in-from-top-4">
                                <h3 className="font-bold text-purple-400 mb-4 flex items-center gap-2"><Gamepad2 className="w-4 h-4" /> Character Selection</h3>

                                <div className="grid grid-cols-2 gap-8">
                                    {/* Left Player Char Select */}
                                    <div className="space-y-2">
                                        <div className="text-sm font-bold text-blue-400">P1: {leftPlayer.name}</div>
                                        <div className="grid grid-cols-4 gap-2 max-h-60 overflow-y-auto custom-scrollbar p-1">
                                            {characters?.map(char => (
                                                <button
                                                    key={char.id}
                                                    onClick={() => setPlayerCharacter('LEFT', char.id!.toString())}
                                                    className={clsx(
                                                        "aspect-square rounded-lg border-2 overflow-hidden relative group transition-all",
                                                        leftPlayer.characterId === char.id?.toString()
                                                            ? "border-blue-500 ring-2 ring-blue-500/50 scale-105"
                                                            : "border-slate-700 hover:border-blue-400 opacity-70 hover:opacity-100"
                                                    )}
                                                >
                                                    {char.posePresentation ? (
                                                        <img src={char.posePresentation} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full bg-slate-800 flex items-center justify-center"><User className="w-4 h-4" /></div>
                                                    )}
                                                    <div className="absolute bottom-0 w-full bg-black/70 text-[8px] text-white truncate px-1 py-0.5">
                                                        {char.name}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right Player Char Select */}
                                    <div className="space-y-2">
                                        <div className="text-sm font-bold text-red-400">P2: {rightPlayer.name}</div>
                                        <div className="grid grid-cols-4 gap-2 max-h-60 overflow-y-auto custom-scrollbar p-1">
                                            {characters?.map(char => (
                                                <button
                                                    key={char.id}
                                                    onClick={() => setPlayerCharacter('RIGHT', char.id!.toString())}
                                                    className={clsx(
                                                        "aspect-square rounded-lg border-2 overflow-hidden relative group transition-all",
                                                        rightPlayer.characterId === char.id?.toString()
                                                            ? "border-red-500 ring-2 ring-red-500/50 scale-105"
                                                            : "border-slate-700 hover:border-red-400 opacity-70 hover:opacity-100"
                                                    )}
                                                >
                                                    {char.posePresentation ? (
                                                        <img src={char.posePresentation} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full bg-slate-800 flex items-center justify-center"><User className="w-4 h-4" /></div>
                                                    )}
                                                    <div className="absolute bottom-0 w-full bg-black/70 text-[8px] text-white truncate px-1 py-0.5">
                                                        {char.name}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Manual Screen Control */}
                        <div className="mt-6 bg-slate-900 rounded-xl p-6 border border-slate-800">
                            <h3 className="font-bold text-slate-300 mb-4 flex items-center gap-2">
                                <Monitor className="w-4 h-4" /> Manual Screen Control
                            </h3>
                            <div className="grid grid-cols-3 gap-3">
                                {['MENU', 'CHARACTER_SELECT', 'VERSUS', 'FIGHT', 'RESULT'].map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setScreen(s as ScreenState)}
                                        className={clsx(
                                            "px-4 py-2 rounded text-xs font-bold transition-all border",
                                            screen === s
                                                ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                                                : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
                                        )}
                                    >
                                        {s.replace('_', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Live Controls (Only visible when active) */}
                        {screen === 'FIGHT' && (
                            <div className="mt-6 grid grid-cols-2 gap-6 animate-in slide-in-from-bottom-4">
                                <button
                                    onClick={() => setWinner('LEFT')}
                                    className="h-32 bg-blue-900/30 hover:bg-blue-900/50 border-2 border-blue-600 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group"
                                >
                                    <Trophy className="w-12 h-12 text-blue-500 group-hover:scale-110 transition-transform" />
                                    <span className="text-2xl font-black text-blue-400">P1 WINS</span>
                                </button>
                                <button
                                    onClick={() => setWinner('RIGHT')}
                                    className="h-32 bg-red-900/30 hover:bg-red-900/50 border-2 border-red-600 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group"
                                >
                                    <Trophy className="w-12 h-12 text-red-500 group-hover:scale-110 transition-transform" />
                                    <span className="text-2xl font-black text-red-400">P2 WINS</span>
                                </button>
                            </div>
                        )}

                        {screen === 'RESULT' && (
                            <div className="mt-6 text-center">
                                <button onClick={resetMatch} className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-bold text-xl">
                                    BACK TO LOBBY
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'HISTORY' && (
                    <div className="h-full p-6 flex items-center justify-center text-slate-500">
                        History Module Coming Soon...
                    </div>
                )}

                {activeTab === 'SETTINGS' && (
                    <div className="h-full p-6 w-full">
                        <h2 className="text-2xl font-bold mb-6 text-slate-200">Event Settings</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                            {/* Left Column: Controls */}
                            <div className="space-y-6">
                                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Event Name</label>
                                    <input
                                        type="text"
                                        value={tempEventName}
                                        onChange={(e) => setTempEventName(e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-lg focus:border-blue-500 outline-none transition-colors"
                                        placeholder="e.g. SUMMER TOURNAMENT 2024"
                                    />
                                </div>

                                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Main Screen Background</label>
                                    <div className="relative group cursor-pointer h-48 rounded-lg border-2 border-dashed border-slate-700 hover:border-blue-500 transition-colors flex flex-col items-center justify-center overflow-hidden bg-slate-950">
                                        {eventBackground ? (
                                            <img src={eventBackground} alt="Event BG" className="w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity" />
                                        ) : (
                                            <div className="text-center text-slate-500">
                                                <Upload className="w-8 h-8 mx-auto mb-2" />
                                                <span>Click to upload background</span>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleBackgroundUpload}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Event Logo</label>
                                    <div className="relative group cursor-pointer h-48 rounded-lg border-2 border-dashed border-slate-700 hover:border-blue-500 transition-colors flex flex-col items-center justify-center overflow-hidden bg-slate-950">
                                        {eventLogo ? (
                                            <img src={eventLogo} alt="Event Logo" className="h-full w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                                        ) : (
                                            <div className="text-center text-slate-500">
                                                <Upload className="w-8 h-8 mx-auto mb-2" />
                                                <span>Click to upload logo</span>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleLogoUpload}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={saveSettings}
                                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all"
                                >
                                    SAVE SETTINGS
                                </button>
                            </div>

                            {/* Right Column: Preview */}
                            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col">
                                <h3 className="font-bold text-slate-300 mb-4 flex items-center gap-2">
                                    <Monitor className="w-4 h-4" /> Live Preview
                                </h3>
                                <div className="w-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
                                    <ScaledPreview>
                                        <MainMenu previewName={tempEventName} />
                                    </ScaledPreview>
                                </div>
                                <p className="text-xs text-slate-500 mt-4 text-center">
                                    Simulating 1920x1080 Projector View
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
