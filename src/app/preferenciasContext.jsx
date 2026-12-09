import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { obtenerTextos } from '../utils/traducciones';

export const STORAGE_KEY_PREFERENCIAS = 'rm_preferencias_ui_v1';

const IDIOMAS_VALIDOS = new Set(['es', 'en']);
const TEMAS_VALIDOS = new Set(['system', 'light', 'dark']);
const PALETAS_VALIDAS = new Set(['portal', 'cosmos', 'nebulosa', 'solar']);

export function detectarTemaSistema() {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function cargarPreferenciasGuardadas() {
  const porDefecto = {
    idioma: 'es',
    tema: 'system',
    paleta: 'portal',
  };
  if (typeof window === 'undefined') return porDefecto;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFERENCIAS);
    if (!raw) return porDefecto;
    const parsed = JSON.parse(raw);
    return {
      idioma: IDIOMAS_VALIDOS.has(parsed?.idioma) ? parsed.idioma : 'es',
      tema: TEMAS_VALIDOS.has(parsed?.tema) ? parsed.tema : 'system',
      paleta: PALETAS_VALIDAS.has(parsed?.paleta) ? parsed.paleta : 'portal',
    };
  } catch {
    return porDefecto;
  }
}

const PreferenciasContext = createContext(null);

export function PreferenciasProvider({ children }) {
  const [preferencias, setPreferencias] = useState(cargarPreferenciasGuardadas);
  const [temaSistema, setTemaSistema] = useState(detectarTemaSistema);

  // Escucha cambios en tiempo real del tema del sistema operativo / navegador.
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const actualizar = (event) => {
      setTemaSistema(event.matches ? 'dark' : 'light');
    };

    setTemaSistema(mediaQuery.matches ? 'dark' : 'light');

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', actualizar);
      return () => mediaQuery.removeEventListener('change', actualizar);
    }
    mediaQuery.addListener?.(actualizar);
    return () => mediaQuery.removeListener?.(actualizar);
  }, []);

  const temaResuelto =
    preferencias.tema === 'system' ? temaSistema : preferencias.tema;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.dataset.theme = temaResuelto;
    root.dataset.palette = preferencias.paleta;
    root.lang = preferencias.idioma;
  }, [temaResuelto, preferencias.paleta, preferencias.idioma]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_PREFERENCIAS,
        JSON.stringify(preferencias),
      );
    } catch {
      // Ignorar si localStorage no está disponible.
    }
  }, [preferencias]);

  const value = useMemo(
    () => ({
      idioma: preferencias.idioma,
      tema: preferencias.tema,
      temaResuelto,
      paleta: preferencias.paleta,
      textos: obtenerTextos(preferencias.idioma),
      setIdioma: (idioma) => {
        if (!IDIOMAS_VALIDOS.has(idioma)) return;
        setPreferencias((prev) => ({ ...prev, idioma }));
      },
      setTema: (tema) => {
        if (!TEMAS_VALIDOS.has(tema)) return;
        setPreferencias((prev) => ({ ...prev, tema }));
      },
      setPaleta: (paleta) => {
        if (!PALETAS_VALIDAS.has(paleta)) return;
        setPreferencias((prev) => ({ ...prev, paleta }));
      },
    }),
    [preferencias, temaResuelto],
  );

  return (
    <PreferenciasContext.Provider value={value}>
      {children}
    </PreferenciasContext.Provider>
  );
}

export function usePreferencias() {
  const ctx = useContext(PreferenciasContext);
  if (!ctx) {
    throw new Error(
      'usePreferencias debe usarse dentro de un PreferenciasProvider',
    );
  }
  return ctx;
}
