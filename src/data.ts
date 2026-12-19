export type CharacterSide = 'Light' | 'Dark';

export interface Character {
  id: number;
  name: string;
  role: string;
  side: CharacterSide;
}

export const characters: Character[] = [
  { id: 1, name: 'Luke Skywalker', role: 'Jedi', side: 'Light' },
  { id: 2, name: 'Darth Vader', role: 'Sith Lord', side: 'Dark' },
  { id: 3, name: 'Han Solo', role: 'Smuggler', side: 'Light' },
  { id: 4, name: 'Yoda', role: 'Jedi Master', side: 'Light' },
  { id: 5, name: 'Palpatine', role: 'Sith Emperor', side: 'Dark' }
];