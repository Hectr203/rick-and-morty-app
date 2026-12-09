/**
 * Utilidad reutilizable de internacionalización (ES / EN) para UI y valores de RickAndMortyAPI.
 * Traduce exclusivamente en la capa de presentación sin alterar los valores originales de la API.
 */

export const ESTADOS_ES = {
  alive: 'Vivo',
  dead: 'Muerto',
  unknown: 'Desconocido',
};

export const ESTADOS_EN = {
  alive: 'Alive',
  dead: 'Dead',
  unknown: 'Unknown',
};

export const GENEROS_ES = {
  male: 'Masculino',
  female: 'Femenino',
  genderless: 'Sin género',
  unknown: 'Desconocido',
};

export const ESPECIES_ES = {
  human: 'Humano',
  alien: 'Alienígena',
  humanoid: 'Humanoide',
  robot: 'Robot',
  animal: 'Animal',
  disease: 'Enfermedad',
  'mythological creature': 'Criatura mitológica',
  unknown: 'Desconocido',
};

export const UBICACIONES_ES = {
  unknown: 'Desconocido',
  'citadel of ricks': 'Ciudadela de Ricks',
  'earth (c-137)': 'Tierra (C-137)',
  'earth (replacement dimension)': 'Tierra (Dimensión de reemplazo)',
  "earth (evil rick's target dimension)":
    'Tierra (Dimensión objetivo de Rick Malvado)',
  'anatomy park': 'Parque de la Anatomía',
  'interdimensional cable': 'Cable Interdimensional',
  'post-apocalyptic earth': 'Tierra postapocalíptica',
  "worldender's lair": 'Guarida de Worldender',
};

export const TEXTOS_UI = {
  es: {
    subtitulo: 'Base de datos de personajes de Rick y Morty',
    buscarPlaceholder: 'Buscar personaje por nombre...',
    buscarAria: 'Buscar personajes por nombre',
    limpiarBusqueda: 'Limpiar búsqueda',
    catalogo: 'Catálogo',
    misFavoritos: 'Mis favoritos',
    todos: 'Todos',
    filtrarEstadoAria: 'Filtrar por estado',
    consultando: 'Consultando multiverso...',
    personajeSingular: 'personaje',
    personajePlural: 'personajes',
    favoritoSingular: 'favorito',
    favoritoPlural: 'favoritos',
    favoritoGuardadoSingular: '1 favorito guardado',
    favoritosGuardadosPlural: (n) => `${n} favoritos guardados`,
    listaPrincipalAria: 'Lista principal de personajes',
    listaFavoritosAria: 'Lista de personajes favoritos',
    cargandoAria: 'Cargando personajes',
    reintentar: 'Reintentar',
    errorCarga:
      'No se pudieron cargar los personajes. Verifica tu conexión e intenta nuevamente.',
    sinFavoritosTitulo: 'Aún no tienes personajes en tus favoritos.',
    sinFavoritosDescripcion:
      'Marca la estrella en cualquier personaje del catálogo para guardarlo en tu colección personal.',
    explorarPersonajes: 'Explorar personajes',
    sinResultadosTitulo: 'No se encontraron personajes con los filtros actuales.',
    sinResultadosDescripcion:
      'Prueba con otro nombre o restablece el filtro de estado.',
    limpiarFiltros: 'Limpiar filtros',
    verDetallesDe: (name) => `Ver detalles de ${name}`,
    anadirAFavoritosDe: (name) => `Añadir a ${name} a favoritos`,
    eliminarDeFavoritosDe: (name) => `Eliminar a ${name} de favoritos`,
    anadirAFavoritos: 'Añadir a favoritos',
    eliminarDeFavoritos: 'Eliminar de favoritos',
    quitarDeFavoritos: 'Quitar de favoritos',
    cerrar: 'CERRAR',
    estadoLabel: 'Estado:',
    generoLabel: 'Género:',
    especieLabel: 'Especie:',
    origenLabel: 'Origen',
    ubicacionLabel: 'Ubicación',
    episodiosLabel: 'Episodios:',
    aparicionSingular: 'aparición',
    aparicionPlural: 'apariciones',
    paginacionAria: 'Paginación de personajes',
    paginaAnterior: 'Página anterior',
    paginaSiguiente: 'Página siguiente',
    paginaNumero: (n) => `Página ${n}`,
    paginaDeTotal: (actual, total) => `Página ${actual} de ${total}`,
    deshacer: 'Deshacer',
    cerrarNotificacion: 'Cerrar notificación',
    avisoGuardado: (name) => `${name} guardado en favoritos`,
    avisoEliminado: (name) => `${name} eliminado de favoritos`,
    idiomaAria: 'Seleccionar idioma',
    paletaAria: 'Seleccionar paleta de colores',
    temaAria: 'Seleccionar tema visual',
    temaSistema: 'Sistema',
    temaClaro: 'Claro',
    temaOscuro: 'Oscuro',
    desplegarControles: 'Desplegar controles',
    contraerControles: 'Contraer controles',
  },
  en: {
    subtitulo: 'Rick and Morty Character Database',
    buscarPlaceholder: 'Search character by name...',
    buscarAria: 'Search characters by name',
    limpiarBusqueda: 'Clear search',
    catalogo: 'Catalog',
    misFavoritos: 'My favorites',
    todos: 'All',
    filtrarEstadoAria: 'Filter by status',
    consultando: 'Querying multiverse...',
    personajeSingular: 'character',
    personajePlural: 'characters',
    favoritoSingular: 'favorite',
    favoritoPlural: 'favorites',
    favoritoGuardadoSingular: '1 saved favorite',
    favoritosGuardadosPlural: (n) => `${n} saved favorites`,
    listaPrincipalAria: 'Main characters list',
    listaFavoritosAria: 'Favorite characters list',
    cargandoAria: 'Loading characters',
    reintentar: 'Retry',
    errorCarga:
      'Could not load characters. Check your connection and try again.',
    sinFavoritosTitulo: 'You have no favorite characters yet.',
    sinFavoritosDescripcion:
      'Click the star on any character in the catalog to save them to your collection.',
    explorarPersonajes: 'Explore characters',
    sinResultadosTitulo: 'No characters matched the current filters.',
    sinResultadosDescripcion:
      'Try a different name or reset the status filter.',
    limpiarFiltros: 'Clear filters',
    verDetallesDe: (name) => `View details for ${name}`,
    anadirAFavoritosDe: (name) => `Add ${name} to favorites`,
    eliminarDeFavoritosDe: (name) => `Remove ${name} from favorites`,
    anadirAFavoritos: 'Add to favorites',
    eliminarDeFavoritos: 'Remove from favorites',
    quitarDeFavoritos: 'Remove from favorites',
    cerrar: 'CLOSE',
    estadoLabel: 'Status:',
    generoLabel: 'Gender:',
    especieLabel: 'Species:',
    origenLabel: 'Origin',
    ubicacionLabel: 'Location',
    episodiosLabel: 'Episodes:',
    aparicionSingular: 'appearance',
    aparicionPlural: 'appearances',
    paginacionAria: 'Characters pagination',
    paginaAnterior: 'Previous page',
    paginaSiguiente: 'Next page',
    paginaNumero: (n) => `Page ${n}`,
    paginaDeTotal: (actual, total) => `Page ${actual} of ${total}`,
    deshacer: 'Undo',
    cerrarNotificacion: 'Close notification',
    avisoGuardado: (name) => `${name} saved to favorites`,
    avisoEliminado: (name) => `${name} removed from favorites`,
    idiomaAria: 'Select language',
    paletaAria: 'Select color palette',
    temaAria: 'Select color theme',
    temaSistema: 'System',
    temaClaro: 'Light',
    temaOscuro: 'Dark',
    desplegarControles: 'Expand controls',
    contraerControles: 'Collapse controls',
  },
};

export function obtenerTextos(idioma = 'es') {
  return TEXTOS_UI[idioma] ?? TEXTOS_UI.es;
}

/**
 * Busca una clave normalizada en un diccionario y devuelve la traducción o el valor original.
 * @param {Record<string, string>} diccionario
 * @param {string | null | undefined} valor
 * @param {string} [respaldo]
 * @returns {string}
 */
export function traducirValor(diccionario, valor, respaldo = 'Desconocido') {
  if (typeof valor !== 'string' || !valor.trim()) return respaldo;
  const limpio = valor.trim();
  const clave = limpio.toLowerCase();
  return diccionario[clave] ?? limpio;
}

export function traducirEstado(status, idioma = 'es') {
  if (idioma === 'en') {
    return traducirValor(ESTADOS_EN, status, 'Unknown');
  }
  return traducirValor(ESTADOS_ES, status, 'Desconocido');
}

export function traducirGenero(gender, idioma = 'es') {
  if (idioma === 'en') {
    return typeof gender === 'string' && gender.trim()
      ? gender.trim()
      : 'Unknown';
  }
  return traducirValor(GENEROS_ES, gender, 'Desconocido');
}

export function traducirEspecie(species, idioma = 'es') {
  if (idioma === 'en') {
    return typeof species === 'string' && species.trim()
      ? species.trim()
      : 'Unknown';
  }
  return traducirValor(ESPECIES_ES, species, 'Desconocido');
}

export function traducirUbicacion(ubicacion, idioma = 'es') {
  if (typeof ubicacion !== 'string' || !ubicacion.trim()) {
    return idioma === 'en' ? 'Unknown' : 'Desconocido';
  }
  const limpio = ubicacion.trim();
  if (idioma === 'en') {
    return limpio.toLowerCase() === 'unknown' ? 'Unknown' : limpio;
  }

  const exacta = UBICACIONES_ES[limpio.toLowerCase()];
  if (exacta) return exacta;

  // Traduce variantes dinámicas como "Earth (5-126)" -> "Tierra (5-126)"
  if (/^Earth\s*\(/i.test(limpio)) {
    return limpio.replace(/^Earth/i, 'Tierra');
  }
  return limpio;
}
