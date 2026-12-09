import { useCallback, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Globe, MapPin, Sparkles, Star, Tv, UserCheck, X } from 'lucide-react';
import { usePreferencias } from '../../../app/preferenciasContext';
import {
  traducirEspecie,
  traducirEstado,
  traducirGenero,
  traducirUbicacion,
} from '../../../utils/traducciones';

const UMBRAL_VELOCIDAD_CIERRE = 0.45; // px/ms (~450px/s, flick natural estilo iOS)
const UMBRAL_DISTANCIA_CIERRE = 110; // px
const FRICCION_LIMITE_SUPERIOR = 0.18;

function claseBadgeEstado(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'alive') return 'bg-emerald-100 text-emerald-900 ring-emerald-700/15';
  if (s === 'dead') return 'bg-rose-100 text-rose-900 ring-rose-700/15';
  return 'bg-slate-200 text-slate-800 ring-slate-700/15';
}

export function ModalDetallePersonaje({
  personaje,
  favorito,
  onCerrar,
  onToggleFavorito,
}) {
  const { idioma, textos } = usePreferencias();
  const closeButtonRef = useRef(null);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  // Estado mutable del gesto (cero re-renders de React durante el arrastre 1:1)
  const gestureRef = useRef({
    pointerId: null,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    velocityY: 0,
    currentOffset: 0,
  });

  const restablecerPosicion = useCallback(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    if (panel) {
      panel.style.transition =
        'transform 300ms var(--ease-drawer), opacity 220ms var(--ease-out)';
      panel.style.transform = 'translate3d(0, 0, 0)';
    }
    if (backdrop) {
      backdrop.style.transition = 'opacity 220ms var(--ease-out)';
      backdrop.style.opacity = '1';
    }
  }, []);

  useEffect(() => {
    if (!personaje) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCerrar();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [personaje, onCerrar]);

  const handlePointerDown = (event) => {
    const pid = event.pointerId ?? 0;
    // Protección multi-touch: ignorar punteros extra si ya hay un gesto activo
    if (gestureRef.current.pointerId !== null) return;
    // Solo iniciar arrastre con botón principal o toque
    if (event.button !== undefined && event.button !== 0) return;

    const now = performance.now();
    gestureRef.current = {
      pointerId: pid,
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: now,
      velocityY: 0,
      currentOffset: 0,
    };

    event.currentTarget.setPointerCapture?.(pid);

    if (panelRef.current) {
      panelRef.current.style.transition = 'none';
    }
    if (backdropRef.current) {
      backdropRef.current.style.transition = 'none';
    }
  };

  const handlePointerMove = (event) => {
    const pid = event.pointerId ?? 0;
    const g = gestureRef.current;
    if (g.pointerId !== pid) return;

    const now = performance.now();
    const rawDelta = event.clientY - g.startY;
    // Resistencia elástica suave si se arrastra hacia arriba (sin muro rígido)
    const offset =
      rawDelta >= 0 ? rawDelta : rawDelta * FRICCION_LIMITE_SUPERIOR;

    const dt = Math.max(1, now - g.lastTime);
    g.velocityY = (event.clientY - g.lastY) / dt;
    g.lastY = event.clientY;
    g.lastTime = now;
    g.currentOffset = offset;

    if (panelRef.current) {
      panelRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    }
    if (backdropRef.current && offset >= 0) {
      const ratio = Math.min(1, offset / 320);
      backdropRef.current.style.opacity = String(1 - ratio * 0.65);
    }
  };

  const finalizarGesto = (event) => {
    const pid = event.pointerId ?? 0;
    const g = gestureRef.current;
    if (g.pointerId !== pid) return;

    event.currentTarget.releasePointerCapture?.(pid);
    g.pointerId = null;

    const debeCerrar =
      g.currentOffset > UMBRAL_DISTANCIA_CIERRE ||
      (g.currentOffset > 24 && g.velocityY > UMBRAL_VELOCIDAD_CIERRE);

    if (debeCerrar) {
      onCerrar();
    } else {
      restablecerPosicion();
    }
  };

  if (!personaje) return null;

  const totalEpisodios = Array.isArray(personaje.episode)
    ? personaje.episode.length
    : 0;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-personaje-titulo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[var(--overlay-backdrop)] p-0 backdrop-blur-md sm:items-center sm:p-4"
    >
      <div
        ref={panelRef}
        className="modal-panel relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:max-w-3xl sm:overflow-hidden sm:rounded-[28px]"
      >
        {/* Zona táctil superior (Apple Grabber Handle) para deslizar hacia abajo y cerrar */}
        <div
          data-testid="modal-drag-handle"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finalizarGesto}
          onPointerCancel={finalizarGesto}
          className="flex cursor-grab touch-none items-center justify-center pt-3 pb-2 active:cursor-grabbing sm:hidden"
          aria-hidden="true"
        >
          <span className="h-1.5 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[300px_1fr]">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finalizarGesto}
            onPointerCancel={finalizarGesto}
            className="relative touch-none bg-[var(--surface-subtle)] sm:min-h-[420px] sm:touch-auto"
          >
            <img
              src={personaje.image}
              alt={personaje.name}
              draggable={false}
              className="aspect-[4/3] w-full object-cover select-none sm:aspect-auto sm:h-full"
            />
            <span className="font-mono-data absolute bottom-3 left-3 rounded-lg bg-[#111815]/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs tabular-nums">
              #{String(personaje.id).padStart(3, '0')}
            </span>
          </div>

          <div className="flex min-w-0 flex-col justify-between p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7">
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="modal-personaje-titulo"
                  className="font-display min-w-0 break-words text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
                >
                  {personaje.name}
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onCerrar}
                  className="btn-press inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500/15 px-3 py-1.5 text-xs font-bold tracking-wide text-rose-600 hover:bg-rose-500/25 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                >
                  <span>{textos.cerrar}</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs sm:text-sm">
                <span
                  className={clsx(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ring-1',
                    claseBadgeEstado(personaje.status),
                  )}
                >
                  <span>{textos.estadoLabel}</span>{' '}
                  {traducirEstado(personaje.status, idioma)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-semibold text-sky-900 ring-1 ring-sky-700/15">
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{textos.generoLabel}</span>{' '}
                  {traducirGenero(personaje.gender, idioma)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 font-semibold text-violet-900 ring-1 ring-violet-700/15">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{textos.especieLabel}</span>{' '}
                  {traducirEspecie(personaje.species, idioma)}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs sm:text-sm">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                      {textos.origenLabel}
                    </dt>
                    <dd className="mt-0.5 break-words font-semibold text-[var(--ink-primary)]">
                      {traducirUbicacion(personaje.origin.name, idioma)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs sm:text-sm">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                      {textos.ubicacionLabel}
                    </dt>
                    <dd className="mt-0.5 break-words font-semibold text-[var(--ink-primary)]">
                      {traducirUbicacion(personaje.location.name, idioma)}
                    </dd>
                  </div>
                </div>

                {totalEpisodios > 0 && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs sm:text-sm">
                    <Tv
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                        {textos.episodiosLabel}
                      </dt>
                      <dd className="font-mono-data mt-0.5 font-semibold text-[var(--ink-primary)] tabular-nums">
                        {totalEpisodios}{' '}
                        {totalEpisodios === 1
                          ? textos.aparicionSingular
                          : textos.aparicionPlural}
                      </dd>
                    </div>
                  </div>
                )}

                {personaje.type && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs sm:text-sm">
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                        {idioma === 'en' ? 'Variant' : 'Variante'}
                      </dt>
                      <dd className="mt-0.5 break-words font-semibold text-[var(--ink-primary)]">
                        {personaje.type}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onToggleFavorito(personaje)}
                className={clsx(
                  'btn-press inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold',
                  favorito
                    ? 'bg-rose-500/15 text-rose-600 ring-1 ring-rose-500/25 hover:bg-rose-500/25'
                    : 'bg-[var(--accent-primary)] text-white shadow-xs hover:bg-[var(--accent-hover)]',
                )}
              >
                <Star
                  className="h-4 w-4"
                  fill={favorito ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {favorito ? textos.eliminarDeFavoritos : textos.anadirAFavoritos}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
