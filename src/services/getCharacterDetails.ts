import type { Character } from '../types/Character';

export async function getCharacterDetails(id: number): Promise<Character> {
  const respons = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!respons.ok) {
    throw new Error('not found');
  }
  return respons.json();
}
