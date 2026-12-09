import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';

export const STORAGE_KEY_FAVORITOS = 'rm_favoritos_v1';
const ESTADOS_VALIDOS = new Set(['todos', 'alive', 'dead', 'unknown']);

/**
 * @returns {import('../types/personaje').Personaje[]}
 */
export function cargarFavoritosGuardados() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_FAVORITOS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'number' &&
        typeof item.name === 'string',
    );
  } catch {
    return [];
  }
}

export function leerEstadoDesdeUrl() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const vistaParam = params.get('vista');
  const statusParam = params.get('status')?.toLowerCase();
  const pageParam = Number.parseInt(params.get('page') || '', 10);
  const queryParam = params.get('q') || '';

  return {
    vista: vistaParam === 'favoritos' ? 'favoritos' : 'personajes',
    filtroEstado:
      statusParam && ESTADOS_VALIDOS.has(statusParam) ? statusParam : 'todos',
    pagina: Number.isFinite(pageParam) && pageParam >= 1 ? pageParam : 1,
    busqueda: queryParam,
  };
}

export const estadoInicialBase = {
  favoritos: [],
  vista: 'personajes',
  busqueda: '',
  filtroEstado: 'todos',
  pagina: 1,
  personajeSeleccionado: null,
  aviso: null,
};

export function personajesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVORITO': {
      const existe = state.favoritos.some((p) => p.id === action.payload.id);
      return {
        ...state,
        favoritos: existe
          ? state.favoritos.filter((p) => p.id !== action.payload.id)
          : [...state.favoritos, action.payload],
        aviso: existe
          ? {
              id: Date.now(),
              mensaje: `${action.payload.name} eliminado de favoritos`,
              personajeDeshacer: action.payload,
            }
          : {
              id: Date.now(),
              mensaje: `${action.payload.name} guardado en favoritos`,
              personajeDeshacer: null,
            },
      };
    }
    case 'ELIMINAR_FAVORITO': {
      const eliminado =
        state.favoritos.find((p) => p.id === action.payload) || null;
      return {
        ...state,
        favoritos: state.favoritos.filter((p) => p.id !== action.payload),
        aviso: eliminado
          ? {
              id: Date.now(),
              mensaje: `${eliminado.name} eliminado de favoritos`,
              personajeDeshacer: eliminado,
            }
          : state.aviso,
      };
    }
    case 'RESTAURAR_FAVORITO': {
      const yaExiste = state.favoritos.some((p) => p.id === action.payload.id);
      return {
        ...state,
        favoritos: yaExiste
          ? state.favoritos
          : [...state.favoritos, action.payload],
        aviso: null,
      };
    }
    case 'LIMPIAR_AVISO':
      return {
        ...state,
        aviso: null,
      };
    case 'CAMBIAR_VISTA':
      if (state.vista === action.payload) return state;
      return {
        ...state,
        vista: action.payload,
        pagina: 1,
      };
    case 'ACTUALIZAR_BUSQUEDA':
      return {
        ...state,
        busqueda: action.payload,
        pagina: 1,
      };
    case 'ACTUALIZAR_FILTRO_ESTADO':
      return {
        ...state,
        filtroEstado: ESTADOS_VALIDOS.has(action.payload)
          ? action.payload
          : 'todos',
        pagina: 1,
      };
    case 'LIMPIAR_FILTROS':
      return {
        ...state,
        busqueda: '',
        filtroEstado: 'todos',
        pagina: 1,
      };
    case 'CAMBIAR_PAGINA':
      return {
        ...state,
        pagina: Math.max(1, action.payload),
      };
    case 'SELECCIONAR_PERSONAJE':
      return {
        ...state,
        personajeSeleccionado: action.payload,
      };
    default:
      return state;
  }
}

const PersonajesContext = createContext(null);

export function PersonajesProvider({ children, favoritosIniciales }) {
  const [state, dispatch] = useReducer(
    personajesReducer,
    favoritosIniciales,
    (iniciales) => ({
      ...estadoInicialBase,
      ...leerEstadoDesdeUrl(),
      favoritos: iniciales ?? cargarFavoritosGuardados(),
    }),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_FAVORITOS,
        JSON.stringify(state.favoritos),
      );
    } catch {
      // Ignorar si el almacenamiento local no está disponible (modo privado/cuota).
    }
  }, [state.favoritos]);

  // Sincronización ligera de filtros/vista/página con la URL para compartir o recargar sin perder estado.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.history?.replaceState) return;
    const params = new URLSearchParams();
    if (state.vista === 'favoritos') params.set('vista', 'favoritos');
    if (state.busqueda.trim()) params.set('q', state.busqueda.trim());
    if (state.filtroEstado !== 'todos') params.set('status', state.filtroEstado);
    if (state.pagina > 1) params.set('page', String(state.pagina));

    const query = params.toString();
    const nuevaUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;
    window.history.replaceState(null, '', nuevaUrl);
  }, [state.vista, state.busqueda, state.filtroEstado, state.pagina]);

  // Auto-ocultar notificación tras 3.5s
  useEffect(() => {
    if (!state.aviso) return;
    const timer = window.setTimeout(() => {
      dispatch({ type: 'LIMPIAR_AVISO' });
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [state.aviso]);

  const favoritosIds = useMemo(
    () => new Set(state.favoritos.map((p) => p.id)),
    [state.favoritos],
  );

  const value = useMemo(
    () => ({
      state,
      esFavorito: (id) => favoritosIds.has(id),
      toggleFavorito: (personaje) =>
        dispatch({ type: 'TOGGLE_FAVORITO', payload: personaje }),
      eliminarFavorito: (id) =>
        dispatch({ type: 'ELIMINAR_FAVORITO', payload: id }),
      restaurarFavorito: (personaje) =>
        dispatch({ type: 'RESTAURAR_FAVORITO', payload: personaje }),
      limpiarAviso: () => dispatch({ type: 'LIMPIAR_AVISO' }),
      cambiarVista: (vista) =>
        dispatch({ type: 'CAMBIAR_VISTA', payload: vista }),
      actualizarBusqueda: (texto) =>
        dispatch({ type: 'ACTUALIZAR_BUSQUEDA', payload: texto }),
      actualizarFiltroEstado: (estado) =>
        dispatch({ type: 'ACTUALIZAR_FILTRO_ESTADO', payload: estado }),
      limpiarFiltros: () => dispatch({ type: 'LIMPIAR_FILTROS' }),
      cambiarPagina: (pagina) =>
        dispatch({ type: 'CAMBIAR_PAGINA', payload: pagina }),
      seleccionarPersonaje: (personaje) =>
        dispatch({ type: 'SELECCIONAR_PERSONAJE', payload: personaje }),
    }),
    [state, favoritosIds],
  );

  return (
    <PersonajesContext.Provider value={value}>
      {children}
    </PersonajesContext.Provider>
  );
}

export function usePersonajesStore() {
  const ctx = useContext(PersonajesContext);
  if (!ctx) {
    throw new Error(
      'usePersonajesStore debe usarse dentro de un PersonajesProvider',
    );
  }
  return ctx;
}
