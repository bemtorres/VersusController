'use client';
import { useToast } from '@/lib/toast';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { clsx } from 'clsx';

export default function ToastContainer() {
    const { toasts, removeToast } = useToast();

    return (
        <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={clsx(
                        "pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border min-w-[320px] max-w-[400px] animate-in slide-in-from-right-full fade-in duration-300 transition-all backdrop-blur-md",
                        toast.type === 'success' && "bg-slate-900/90 border-green-500/30 text-green-400 shadow-green-900/20",
                        toast.type === 'error' && "bg-slate-900/90 border-red-500/30 text-red-400 shadow-red-900/20",
                        toast.type === 'info' && "bg-slate-900/90 border-blue-500/30 text-blue-400 shadow-blue-900/20"
                    )}
                >
                    <div className={clsx(
                        "p-2 rounded-full",
                        toast.type === 'success' && "bg-green-500/10",
                        toast.type === 'error' && "bg-red-500/10",
                        toast.type === 'info' && "bg-blue-500/10"
                    )}>
                        {toast.type === 'success' && <CheckCircle className="w-5 h-5" />}
                        {toast.type === 'error' && <AlertCircle className="w-5 h-5" />}
                        {toast.type === 'info' && <Info className="w-5 h-5" />}
                    </div>

                    <div className="flex-1">
                        <h4 className="font-bold text-sm uppercase tracking-wider opacity-80 mb-0.5">
                            {toast.type === 'success' ? 'Success' : toast.type === 'error' ? 'Error' : 'Info'}
                        </h4>
                        <p className="font-medium text-sm text-slate-200 leading-tight">{toast.message}</p>
                    </div>

                    <button
                        onClick={() => removeToast(toast.id)}
                        className="p-1 hover:bg-white/10 rounded transition-colors text-slate-500 hover:text-slate-300"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
