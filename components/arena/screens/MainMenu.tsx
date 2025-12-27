import { useStore } from '@/lib/store';

interface MainMenuProps {
    previewName?: string;
    previewBg?: string | null;
    previewLogo?: string | null;
}

export default function MainMenu({ previewName, previewBg, previewLogo }: MainMenuProps) {
    const { eventName, eventBackground, eventLogo } = useStore();

    const nameToShow = previewName ?? eventName;
    const bgToShow = previewBg !== undefined ? previewBg : eventBackground;
    const logoToShow = previewLogo !== undefined ? previewLogo : eventLogo;

    return (
        <div className="relative flex flex-col items-center justify-center h-full overflow-hidden">
            {/* Background */}
            {bgToShow && (
                <div className="absolute inset-0 z-0">
                    <img src={bgToShow} alt="Background" className="w-full h-full object-cover opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950/80" />
                </div>
            )}

            <div className="relative z-10 text-center flex flex-col items-center gap-6">
                {logoToShow && (
                    <img src={logoToShow} alt="Event Logo" className="h-48 w-auto object-contain drop-shadow-2xl animate-in zoom-in duration-700" />
                )}

                <h1 className="text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 to-red-600 drop-shadow-2xl uppercase italic tracking-tighter leading-none max-w-[90vw] mx-auto break-words text-wrap">
                    {nameToShow}
                </h1>
            </div>
        </div>
    );
}
