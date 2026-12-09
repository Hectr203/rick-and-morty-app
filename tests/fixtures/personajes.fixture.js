export const RICK_MOCK = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['ep1', 'ep2', 'ep3'],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

export const MORTY_MOCK = {
  ...RICK_MOCK,
  id: 2,
  name: 'Morty Smith',
  origin: { name: 'unknown', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
};

export const BIRDPERSON_MOCK = {
  id: 47,
  name: 'Birdperson',
  status: 'Dead',
  species: 'Alien',
  type: 'Bird-Person',
  gender: 'Male',
  origin: { name: 'Bird World', url: '' },
  location: { name: 'Planet Squanch', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
  episode: ['ep1'],
  url: '',
  created: '2017-11-05T10:00:00.000Z',
};

export function crearRespuestaPersonajes(results, overrides = {}) {
  return {
    info: {
      count: results.length,
      pages: results.length > 0 ? 1 : 0,
      next: null,
      prev: null,
      ...overrides,
    },
    results,
  };
}
