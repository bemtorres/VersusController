'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, Character } from '@/lib/db';
import { Trash2, Plus, User, Upload, X, Pencil, Swords, Trophy, ScanFace } from 'lucide-react';
import { useToast } from '@/lib/toast';

export default function CharacterManager() {
    const characters = useLiveQuery(() => db.characters.toArray());
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState('');

    // 3 Poses
    const [posePresentation, setPosePresentation] = useState<string>('');
    const [poseCombat, setPoseCombat] = useState<string>('');
    const [poseWinner, setPoseWinner] = useState<string>('');

    const { addToast } = useToast();

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'presentation' | 'combat' | 'winner') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                if (typeof window !== 'undefined' && (window as any).electron) {
                    const base64Data = reader.result as string;
                    const buffer = base64Data.split(',')[1];
                    const fileName = `char-${type}-${Date.now()}-${file.name}`;

                    try {
                        // @ts-ignore
                        const savedPath = await (window as any).electron.saveImage(fileName, buffer);
                        if (type === 'presentation') setPosePresentation(savedPath);
                        if (type === 'combat') setPoseCombat(savedPath);
                        if (type === 'winner') setPoseWinner(savedPath);
                        addToast('Image uploaded successfully', 'success');
                    } catch (err) {
                        console.error("Failed to save image", err);
                        addToast("Error saving image", 'error');
                    }
                } else {
                    const res = reader.result as string;
                    if (type === 'presentation') setPosePresentation(res);
                    if (type === 'combat') setPoseCombat(res);
                    if (type === 'winner') setPoseWinner(res);
                    addToast('Image loaded (Memory Only)', 'info');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        if (!name) return;

        if (editingId) {
            await db.characters.update(editingId, {
                name,
                posePresentation,
                poseCombat,
                poseWinner
            });
            addToast('Character updated', 'success');
        } else {
            await db.characters.add({
                name,
                posePresentation,
                poseCombat,
                poseWinner
            });
            addToast('Character created', 'success');
        }

        resetForm();
    };

    const startEdit = (char: Character) => {
        setEditingId(char.id!);
        setName(char.name);
        setPosePresentation(char.posePresentation || '');
        setPoseCombat(char.poseCombat || '');
        setPoseWinner(char.poseWinner || '');
        setIsEditing(true);
    };

    const startCreate = () => {
        resetForm();
        setIsEditing(true);
    };

    const resetForm = () => {
        setEditingId(null);
        setName('');
        setPosePresentation('');
        setPoseCombat('');
        setPoseWinner('');
        setIsEditing(false);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Delete this character?')) {
            await db.characters.delete(id);
            addToast('Character deleted', 'info');
        }
    };

    return (
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                <h3 className="font-bold text-slate-300 flex items-center gap-2">
                    <User className="w-4 h-4" /> Character Roster
                </h3>
                {!isEditing && (
                    <button
                        onClick={startCreate}
                        className="bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                        <Plus className="w-3 h-3" /> NEW CHARACTER
                    </button>
                )}
            </div>

            {/* Form Overlay */}
            {isEditing && (
                <div className="p-4 bg-slate-700/50 border-b border-slate-600 animate-in slide-in-from-top-2 overflow-y-auto max-h-[60vh]">
                    <div className="space-y-4">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Character Name"
                            className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm focus:border-purple-500 outline-none font-bold"
                            autoFocus
                        />

                        <div className="grid grid-cols-3 gap-2">
                            {/* Presentation Pose */}
                            <div className="space-y-1">
                                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                    <ScanFace className="w-3 h-3" /> Presentation
                                </label>
                                <div className="relative group cursor-pointer aspect-[3/4] rounded-lg border-2 border-dashed border-slate-500 hover:border-purple-500 bg-slate-800 overflow-hidden">
                                    {posePresentation ? (
                                        <img src={posePresentation} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-slate-500"><Upload className="w-4 h-4" /></div>
                                    )}
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'presentation')} className="absolute inset-0 opacity-0 cursor-pointer" />
                                </div>
                            </div>

                            {/* Combat Pose */}
                            <div className="space-y-1">
                                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                    <Swords className="w-3 h-3" /> Combat
                                </label>
                                <div className="relative group cursor-pointer aspect-[3/4] rounded-lg border-2 border-dashed border-slate-500 hover:border-purple-500 bg-slate-800 overflow-hidden">
                                    {poseCombat ? (
                                        <img src={poseCombat} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-slate-500"><Upload className="w-4 h-4" /></div>
                                    )}
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'combat')} className="absolute inset-0 opacity-0 cursor-pointer" />
                                </div>
                            </div>

                            {/* Winner Pose */}
                            <div className="space-y-1">
                                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                    <Trophy className="w-3 h-3" /> Winner
                                </label>
                                <div className="relative group cursor-pointer aspect-[3/4] rounded-lg border-2 border-dashed border-slate-500 hover:border-purple-500 bg-slate-800 overflow-hidden">
                                    {poseWinner ? (
                                        <img src={poseWinner} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-slate-500"><Upload className="w-4 h-4" /></div>
                                    )}
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'winner')} className="absolute inset-0 opacity-0 cursor-pointer" />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <button onClick={handleSave} disabled={!name} className="flex-1 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white py-2 rounded text-xs font-bold">
                                {editingId ? 'UPDATE CHARACTER' : 'SAVE CHARACTER'}
                            </button>
                            <button onClick={resetForm} className="px-4 bg-slate-600 hover:bg-slate-500 text-white rounded text-xs">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                {!characters?.length && (
                    <div className="text-center py-8 text-slate-500 text-sm italic">
                        No characters. Add one!
                    </div>
                )}

                {characters?.map((char) => (
                    <div key={char.id} className="group flex items-center justify-between p-2 hover:bg-slate-700/50 rounded-lg transition-colors border border-transparent hover:border-slate-600">
                        <div className="flex items-center gap-3 flex-1">
                            <div className="w-10 h-10 rounded bg-slate-600 overflow-hidden border border-slate-500 shrink-0">
                                {char.posePresentation ? (
                                    <img src={char.posePresentation} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-full h-full p-2 text-slate-400" />
                                )}
                            </div>
                            <div className="font-bold text-slate-200 text-sm">{char.name}</div>
                        </div>

                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => startEdit(char)} className="p-2 text-slate-500 hover:text-blue-400 transition-all">
                                <Pencil className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(char.id!)} className="p-2 text-slate-500 hover:text-red-400 transition-all">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
