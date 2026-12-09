import clsx from 'clsx';
import { Globe, Monitor, Moon, Sun } from 'lucide-react';
import { usePreferencias } from '../../app/preferenciasContext';

const PALETAS = [
  { id: 'portal', nombreEs: 'Portal', nombreEn: 'Portal', color: '#0f766e' },
  { id: 'cosmos', nombreEs: 'Cosmos', nombreEn: 'Cosmos', color: '#4338ca' },
  {
    id: 'nebulosa',
    nombreEs: 'Nebulosa',
    nombreEn: 'Nebula',
    color: '#7c3aed',
  },
  { id: 'solar', nombreEs: 'Solar', nombreEn: 'Solar', color: '#b45309' },
];

export function Navbar() {
  const { idioma, tema, paleta, textos, setIdioma, setTema, setPaleta } =
    usePreferencias();

  const opcionesTema = [
    { id: 'system', etiqueta: textos.temaSistema, Icono: Monitor },
    { id: 'light', etiqueta: textos.temaClaro, Icono: Sun },
    { id: 'dark', etiqueta: textos.temaOscuro, Icono: Moon },
  ];

  return (
    <nav
      aria-label="Preferencias de navegación y apariencia"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--accent-soft)]"
          />
          <span className="font-display text-sm font-bold tracking-tight text-[var(--ink-primary)]">
            Rick &amp; Morty Atlas
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Selector desplegable de idioma */}
          <label className="relative inline-flex items-center">
            <Globe
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <select
              value={idioma}
              onChange={(e) => setIdioma(e.target.value)}
              aria-label={textos.idiomaAria}
              className="cursor-pointer rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] py-1.5 pr-3 pl-8 text-base font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-xs"
            >
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </label>

          {/* Selector de paleta de colores */}
          <div
            role="group"
            aria-label={textos.paletaAria}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2 py-1"
          >
            {PALETAS.map((item) => {
              const activa = paleta === item.id;
              const nombre = idioma === 'en' ? item.nombreEn : item.nombreEs;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPaleta(item.id)}
                  aria-label={`${textos.paletaAria}: ${nombre}`}
                  aria-pressed={activa}
                  title={nombre}
                  className={clsx(
                    'btn-press flex h-5 w-5 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
                    activa
                      ? 'scale-110 ring-2 ring-[var(--ink-primary)] ring-offset-2 ring-offset-[var(--surface-subtle)]'
                      : 'opacity-75 hover:opacity-100',
                  )}
                  style={{ backgroundColor: item.color }}
                />
              );
            })}
          </div>

          {/* Selector de tema: Sistema / Claro / Oscuro */}
          <div
            role="group"
            aria-label={textos.temaAria}
            className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5"
          >
            {opcionesTema.map(({ id, etiqueta, Icono }) => {
              const activo = tema === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTema(id)}
                  aria-pressed={activo}
                  aria-label={etiqueta}
                  title={etiqueta}
                  className={clsx(
                    'btn-press inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:outline-none',
                    activo
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
                  )}
                >
                  <Icono className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{etiqueta}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
