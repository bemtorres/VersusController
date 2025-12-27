import Dexie, { Table } from 'dexie';

export interface Player {
    id?: number;
    nickname: string;
    avatar?: string; // Base64 string or blob URL
    wins: number;
    losses: number;
    createdAt: Date;
}

export interface Character {
    id?: number;
    name: string;
    posePresentation?: string; // Face/Select screen
    poseCombat?: string;      // VS/Idle
    poseWinner?: string;      // Result screen
}

export class ArcadeDatabase extends Dexie {
    players!: Table<Player>;
    characters!: Table<Character>;

    constructor() {
        super('ArcadeDB');
        this.version(1).stores({
            players: '++id, nickname, wins, createdAt'
        });
        this.version(2).stores({
            players: '++id, nickname, wins, createdAt',
            characters: '++id, name'
        });
    }
}

export const db = new ArcadeDatabase();
