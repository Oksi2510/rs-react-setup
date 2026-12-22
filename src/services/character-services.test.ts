import { afterEach, expect, it, vi } from 'vitest';
import { getCharacters } from './character-api';
import { getCharacterDetails } from './getCharacterDetails';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('returns data', async () => {
  vi.stubGlobal('fetch', () => Promise.resolve(Response.json({ results: [] })));
  await expect(getCharacters(1)).resolves.toEqual({ results: [] });

  vi.stubGlobal('fetch', () => Promise.resolve(Response.json({ id: 1 })));
  await expect(getCharacterDetails(1)).resolves.toEqual({ id: 1 });
});

it('throws on 404', async () => {
  vi.stubGlobal('fetch', () => Promise.resolve(new Response(null, { status: 404 })));

  await expect(getCharacters(1)).rejects.toThrow('not found');
  await expect(getCharacterDetails(1)).rejects.toThrow('not found');
});
