'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, Player } from '@/lib/db';
import { Trash2, Plus, User, Upload, X, Pencil } from 'lucide-react';
import { clsx } from 'clsx';

export default function PlayerManager({ onSelect }: { onSelect?: (player: Player) => void }) {
    const players = useLiveQuery(() => db.players.toArray());
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [nickname, setNickname] = useState('');
    const [avatar, setAvatar] = useState<string>('');

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                if (typeof window !== 'undefined' && (window as any).electron) {
                    const base64Data = reader.result as string;
                    const buffer = base64Data.split(',')[1];
                    const fileName = `${Date.now()}-${file.name}`;

                    try {
                        // @ts-ignore
                        const savedPath = await (window as any).electron.saveImage(fileName, buffer);
                        setAvatar(savedPath);
                    } catch (err) {
                        console.error("Failed to save image", err);
                        alert("Error saving image to disk");
                    }
                } else {
                    setAvatar(reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        if (!nickname) return;

        if (editingId) {
            // Update existing
            await db.players.update(editingId, {
                nickname,
                avatar
            });
        } else {
            // Create new
            await db.players.add({
                nickname,
                avatar,
                wins: 0,
                losses: 0,
                createdAt: new Date()
            });
        }

        resetForm();
    };

    const startEdit = (player: Player) => {
        setEditingId(player.id!);
        setNickname(player.nickname);
        setAvatar(player.avatar || '');
        setIsEditing(true);
    };

    const startCreate = () => {
        resetForm();
        setIsEditing(true);
    };

    const resetForm = () => {
        setEditingId(null);
        setNickname('');
        setAvatar('');
        setIsEditing(false);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this player?')) {
            await db.players.delete(id);
        }
    };

    return (
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                <h3 className="font-bold text-slate-300 flex items-center gap-2">
                    <User className="w-4 h-4" /> Player Database
                </h3>
                {!isEditing && (
                    <button
                        onClick={startCreate}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                        <Plus className="w-3 h-3" /> NEW PLAYER
                    </button>
                )}
            </div>

            {/* Form Overlay (Create/Edit) */}
            {isEditing && (
                <div className="p-4 bg-slate-700/50 border-b border-slate-600 animate-in slide-in-from-top-2">
                    <div className="flex gap-4 items-start">
                        <div className="relative group cursor-pointer w-16 h-16 shrink-0">
                            <div className="w-16 h-16 rounded-full bg-slate-600 border-2 border-dashed border-slate-400 flex items-center justify-center overflow-hidden">
                                {avatar ? (
                                    <img src={avatar} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <Upload className="w-6 h-6 text-slate-400" />
                                )}
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>

                        <div className="flex-1 space-y-2">
                            <input
                                type="text"
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                placeholder="Nickname"
                                className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                                autoFocus
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSave}
                                    disabled={!nickname}
                                    className="flex-1 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-1.5 rounded text-xs font-bold"
                                >
                                    {editingId ? 'UPDATE' : 'SAVE'}
                                </button>
                                <button
                                    onClick={resetForm}
                                    className="px-3 bg-slate-600 hover:bg-slate-500 text-white rounded text-xs"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                {!players?.length && (
                    <div className="text-center py-8 text-slate-500 text-sm italic">
                        No players found. Create one!
                    </div>
                )}

                {players?.map((player) => (
                    <div
                        key={player.id}
                        className="group flex items-center justify-between p-2 hover:bg-slate-700/50 rounded-lg transition-colors border border-transparent hover:border-slate-600"
                    >
                        <div
                            className="flex items-center gap-3 flex-1 cursor-pointer"
                            onClick={() => onSelect?.(player)}
                        >
                            <div className="w-10 h-10 rounded-full bg-slate-600 overflow-hidden border border-slate-500 shrink-0">
                                {player.avatar ? (
                                    <img src={player.avatar} alt={player.nickname} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-full h-full p-2 text-slate-400" />
                                )}
                            </div>
                            <div>
                                <div className="font-bold text-slate-200 text-sm">{player.nickname}</div>
                                <div className="text-[10px] text-slate-500">W: {player.wins} / L: {player.losses}</div>
                            </div>
                        </div>

                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => startEdit(player)}
                                className="p-2 text-slate-500 hover:text-blue-400 transition-all"
                            >
                                <Pencil className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => handleDelete(player.id!)}
                                className="p-2 text-slate-500 hover:text-red-400 transition-all"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
