export interface Character {
    id: string;
    name: string;
    assetPath: string; // Path to image in /public
}

export const CHARACTERS: Character[] = [
    { id: 'RYU', name: 'Ryu', assetPath: '/assets/chars/ryu.png' },
    { id: 'KEN', name: 'Ken', assetPath: '/assets/chars/ken.png' },
    { id: 'CHUN', name: 'Chun-Li', assetPath: '/assets/chars/chun.png' },
    { id: 'GUILE', name: 'Guile', assetPath: '/assets/chars/guile.png' },
    { id: 'ZANG', name: 'Zangief', assetPath: '/assets/chars/zang.png' },
    { id: 'DHALSIM', name: 'Dhalsim', assetPath: '/assets/chars/dhalsim.png' },
    { id: 'BLANKA', name: 'Blanka', assetPath: '/assets/chars/blanka.png' },
    { id: 'HONDA', name: 'E. Honda', assetPath: '/assets/chars/honda.png' },
    { id: 'BISON', name: 'M. Bison', assetPath: '/assets/chars/bison.png' },
    { id: 'BALROG', name: 'Balrog', assetPath: '/assets/chars/balrog.png' },
    { id: 'SAGAT', name: 'Sagat', assetPath: '/assets/chars/sagat.png' },
    { id: 'VEGA', name: 'Vega', assetPath: '/assets/chars/vega.png' },
];

export const GRID_COLS = 4;
export const GRID_ROWS = 3;
