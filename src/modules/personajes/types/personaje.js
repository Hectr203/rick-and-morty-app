/**
 * Contratos JSDoc del dominio de personajes (RickAndMortyAPI).
 *
 * @typedef {{ name: string, url: string }} UbicacionReferencia
 *
 * @typedef {Object} Personaje
 * @property {number} id
 * @property {string} name
 * @property {string} status
 * @property {string} species
 * @property {string} type
 * @property {string} gender
 * @property {UbicacionReferencia} origin
 * @property {UbicacionReferencia} location
 * @property {string} image
 * @property {string[]} episode
 * @property {string} url
 * @property {string} created
 *
 * @typedef {{ count: number, pages: number, next: string | null, prev: string | null }} InfoPaginacionApi
 * @typedef {{ info: InfoPaginacionApi, results: Personaje[] }} RespuestaPersonajesApi
 * @typedef {'personajes' | 'favoritos'} VistaActiva
 */

export {};
