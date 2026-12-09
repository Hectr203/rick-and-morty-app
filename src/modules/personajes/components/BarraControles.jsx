import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ChevronDown, ChevronUp, Search, Star, X } from 'lucide-react';
import { usePreferencias } from '../../../app/preferenciasContext';
import { traducirEstado } from '../../../utils/traducciones';
import { usePersonajesStore } from '../store/personajesContext';

const UMBRAL_SCROLL_CONTRAER = 80;

export function BarraControles({ totalRegistros, cargando }) {
  const { idioma, textos } = usePreferencias();
  const {
    state,
    actualizarBusqueda,
    actualizarFiltroEstado,
    cambiarVista,
  } = usePersonajesStore();
  const inputRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const expandidoManualRef = useRef(false);

  const [contraidoMovil, setContraidoMovil] = useState(false);

  const enFavoritos = state.vista === 'favoritos';
  const totalFavoritos = state.favoritos.length;
  const hayFiltrosOEstadoActivo =
    enFavoritos || state.filtroEstado !== 'todos';

  const opcionesEstado = [
    { valor: 'todos', etiqueta: textos.todos },
    {
      valor: 'alive',
      etiqueta: traducirEstado('alive', idioma),
      punto: 'bg-emerald-500',
    },
    {
      valor: 'dead',
      etiqueta: traducirEstado('dead', idioma),
      punto: 'bg-rose-500',
    },
    {
      valor: 'unknown',
      etiqueta: traducirEstado('unknown', idioma),
      punto: 'bg-slate-400',
    },
  ];

  // Atajo "/" para enfocar el buscador
  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key !== '/') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // En móvil: al hacer scroll hacia abajo se contrae dejando solo el buscador + flecha desplegar.
  // Permanece contraído hasta que el usuario pulse la flecha para desplegarlo.
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const bajando = y > lastScrollYRef.current;
      lastScrollYRef.current = y;

      if (bajando && y > UMBRAL_SCROLL_CONTRAER && !expandidoManualRef.current) {
        setContraidoMovil(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleContraido = () => {
    setContraidoMovil((prev) => {
      const siguiente = !prev;
      expandidoManualRef.current = !siguiente;
      return siguiente;
    });
  };

  return (
    <div
      data-collapsed={contraidoMovil ? 'true' : 'false'}
      className={clsx(
        'sticky top-2.5 z-30 mb-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)] shadow-[0_8px_24px_-12px_rgba(17,24,21,0.16)] backdrop-blur-md transition-[padding] duration-200 sm:p-4',
        contraidoMovil ? 'p-2.5' : 'p-3',
      )}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full items-center gap-2 md:max-w-md">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              role="searchbox"
              value={state.busqueda}
              onChange={(e) => actualizarBusqueda(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && state.busqueda) {
                  actualizarBusqueda('');
                }
              }}
              placeholder={textos.buscarPlaceholder}
              aria-label={textos.buscarAria}
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] py-2 pr-9 pl-10 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-[var(--surface-card)] focus:ring-2 focus:ring-[var(--accent-soft)] focus:outline-none sm:text-sm"
            />
            {state.busqueda ? (
              <button
                type="button"
                onClick={() => actualizarBusqueda('')}
                aria-label={textos.limpiarBusqueda}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="font-mono-data pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)] sm:inline-block"
              >
                /
              </kbd>
            )}
          </div>

          {/* Botón compacto móvil para desplegar / contraer controles */}
          <button
            type="button"
            onClick={toggleContraido}
            aria-expanded={!contraidoMovil}
            aria-label={
              contraidoMovil
                ? textos.desplegarControles
                : textos.contraerControles
            }
            className="btn-press relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none md:hidden"
          >
            {contraidoMovil ? (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            )}
            {contraidoMovil && hayFiltrosOEstadoActivo && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--accent-primary)]"
              />
            )}
          </button>
        </div>

        <div
          className={clsx(
            'items-center justify-between gap-2 md:flex md:justify-end',
            contraidoMovil ? 'hidden' : 'flex',
          )}
        >
          <div className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1">
            <button
              type="button"
              onClick={() => cambiarVista('personajes')}
              aria-pressed={!enFavoritos}
              className={clsx(
                'btn-press rounded-lg px-3 py-1.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
                !enFavoritos
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
              )}
            >
              {textos.catalogo}
            </button>
            <button
              type="button"
              onClick={() =>
                cambiarVista(enFavoritos ? 'personajes' : 'favoritos')
              }
              aria-pressed={enFavoritos}
              className={clsx(
                'btn-press inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
                enFavoritos
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]',
              )}
            >
              <Star
                className="h-3.5 w-3.5"
                fill={enFavoritos ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{textos.misFavoritos}</span>
              {totalFavoritos > 0 && (
                <span
                  className={clsx(
                    'font-mono-data rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums',
                    enFavoritos
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--accent-soft)] text-[var(--accent-soft-ink)]',
                  )}
                  aria-label={
                    totalFavoritos === 1
                      ? textos.favoritoGuardadoSingular
                      : textos.favoritosGuardadosPlural(totalFavoritos)
                  }
                >
                  {totalFavoritos}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={clsx(
          'mt-3 flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs md:flex',
          contraidoMovil ? 'hidden' : 'flex',
        )}
      >
        <div
          role="group"
          aria-label={textos.filtrarEstadoAria}
          className="flex flex-wrap items-center gap-1.5"
        >
          {opcionesEstado.map((opcion) => {
            const activo = state.filtroEstado === opcion.valor;
            return (
              <button
                key={opcion.valor}
                type="button"
                onClick={() => actualizarFiltroEstado(opcion.valor)}
                aria-pressed={activo}
                className={clsx(
                  'btn-press inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
                  activo
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-xs'
                    : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-card)]',
                )}
              >
                {opcion.punto && (
                  <span
                    aria-hidden="true"
                    className={clsx(
                      'h-1.5 w-1.5 rounded-full',
                      activo ? 'bg-[var(--accent-dot)]' : opcion.punto,
                    )}
                  />
                )}
                {opcion.etiqueta}
              </button>
            );
          })}
        </div>

        <p
          className="font-mono-data text-[11px] font-medium text-[var(--ink-muted)] tabular-nums"
          aria-live="polite"
        >
          {cargando
            ? textos.consultando
            : enFavoritos
              ? `${totalRegistros} ${totalRegistros === 1 ? textos.favoritoSingular : textos.favoritoPlural}`
              : `${totalRegistros} ${totalRegistros === 1 ? textos.personajeSingular : textos.personajePlural}`}
        </p>
      </div>
    </div>
  );
}
