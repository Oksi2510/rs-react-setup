import type { CharactersResponse } from '../types/Character';

export async function getCharacters(page: number): Promise<CharactersResponse> {
  const respons = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
  if (!respons.ok) {
    throw new Error('not found');
  }
  return respons.json();
}
