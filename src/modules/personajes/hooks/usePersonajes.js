import { useCallback, useEffect, useMemo, useState } from 'react';
import { obtenerPersonajes } from '../services/personajesApi';
import { usePersonajesStore } from '../store/personajesContext';

const ELEMENTOS_POR_PAGINA = 20;
const DEBOUNCE_BUSQUEDA_MS = 250;

export function usePersonajes() {
  const { state, cambiarPagina } = usePersonajesStore();
  const { vista, busqueda, filtroEstado, pagina, favoritos } = state;

  const [busquedaDebounced, setBusquedaDebounced] = useState(busqueda);
  const [personajesApi, setPersonajesApi] = useState([]);
  const [totalPaginasApi, setTotalPaginasApi] = useState(0);
  const [totalRegistrosApi, setTotalRegistrosApi] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (busqueda.trim() === '') {
      setBusquedaDebounced('');
      return;
    }
    const timer = window.setTimeout(() => {
      setBusquedaDebounced(busqueda);
    }, DEBOUNCE_BUSQUEDA_MS);
    return () => window.clearTimeout(timer);
  }, [busqueda]);

  useEffect(() => {
    if (vista !== 'personajes') return;

    const controller = new AbortController();
    setCargando(true);
    setError(null);

    obtenerPersonajes({
      page: pagina,
      name: busquedaDebounced,
      status: filtroEstado,
      signal: controller.signal,
    })
      .then((data) => {
        setPersonajesApi(data.results);
        setTotalPaginasApi(data.info.pages);
        setTotalRegistrosApi(data.info.count);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          'No se pudieron cargar los personajes. Verifica tu conexión e intenta nuevamente.',
        );
        setPersonajesApi([]);
        setTotalPaginasApi(0);
        setTotalRegistrosApi(0);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [vista, pagina, busquedaDebounced, filtroEstado, intento]);

  const favoritosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return favoritos.filter((p) => {
      const coincideNombre =
        !termino || p.name.toLowerCase().includes(termino);
      const coincideEstado =
        filtroEstado === 'todos' ||
        String(p.status || '').toLowerCase() === filtroEstado;
      return coincideNombre && coincideEstado;
    });
  }, [favoritos, busqueda, filtroEstado]);

  const totalPaginasFavoritos = useMemo(
    () => Math.ceil(favoritosFiltrados.length / ELEMENTOS_POR_PAGINA),
    [favoritosFiltrados.length],
  );

  // Si al eliminar favoritos la página actual queda fuera de rango, ajustar automáticamente.
  useEffect(() => {
    if (
      vista === 'favoritos' &&
      totalPaginasFavoritos > 0 &&
      pagina > totalPaginasFavoritos
    ) {
      cambiarPagina(totalPaginasFavoritos);
    }
  }, [vista, pagina, totalPaginasFavoritos, cambiarPagina]);

  const favoritosPaginados = useMemo(() => {
    const inicio = (pagina - 1) * ELEMENTOS_POR_PAGINA;
    return favoritosFiltrados.slice(inicio, inicio + ELEMENTOS_POR_PAGINA);
  }, [favoritosFiltrados, pagina]);

  const reintentar = useCallback(() => {
    setIntento((prev) => prev + 1);
  }, []);

  if (vista === 'favoritos') {
    return {
      personajes: favoritosPaginados,
      totalPaginas: totalPaginasFavoritos,
      totalRegistros: favoritosFiltrados.length,
      cargando: false,
      error: null,
      reintentar,
    };
  }

  return {
    personajes: personajesApi,
    totalPaginas: totalPaginasApi,
    totalRegistros: totalRegistrosApi,
    cargando,
    error,
    reintentar,
  };
}
