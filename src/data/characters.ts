// Personagens jogaveis. Dados puros (sem Phaser) para serem testaveis e
// servirem de fonte tanto para as texturas quanto para a selecao.
export interface CharacterDef {
  id: string;
  name: string;
  damage: number;
  range: number;
  // visual (sprite procedural)
  body: number;
  hair: number;
  curly: boolean;
}

export const CHARACTERS: CharacterDef[] = [
  { id: 'padeiro', name: 'Padeiro', damage: 25, range: 90, body: 0x2a9d8f, hair: 0x3a2a1a, curly: false },
  { id: 'confeiteira', name: 'Confeiteira', damage: 18, range: 130, body: 0xe07bb3, hair: 0x6b3f2a, curly: true },
  { id: 'brigadao', name: 'Brigadao', damage: 40, range: 65, body: 0x7b4a2b, hair: 0x2a1a10, curly: false },
  { id: 'garcom', name: 'Garcom', damage: 20, range: 100, body: 0x4361ee, hair: 0x111111, curly: false },
  { id: 'vovo', name: 'Vovo', damage: 32, range: 80, body: 0x8e7cc3, hair: 0xcccccc, curly: true },
];

export function getCharacter(id: string | undefined): CharacterDef {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
}

export function characterTextureKey(id: string): string {
  return `char-${id}`;
}