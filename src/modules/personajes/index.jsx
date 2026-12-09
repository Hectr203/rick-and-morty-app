import { useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { usePreferencias } from '../../app/preferenciasContext';
import { Navbar } from '../../components/layout/Navbar';
import { Pagination } from '../../components/ui/Pagination';
import { BarraControles } from './components/BarraControles';
import { GridPersonajes } from './components/GridPersonajes';
import { ModalDetallePersonaje } from './components/ModalDetallePersonaje';
import { usePersonajes } from './hooks/usePersonajes';
import { usePersonajesStore } from './store/personajesContext';

export function PantallaPersonajes() {
  const { idioma, temaResuelto, textos } = usePreferencias();
  const {
    state,
    esFavorito,
    toggleFavorito,
    restaurarFavorito,
    limpiarAviso,
    cambiarVista,
    limpiarFiltros,
    cambiarPagina,
    seleccionarPersonaje,
  } = usePersonajesStore();

  const {
    personajes,
    totalPaginas,
    totalRegistros,
    cargando,
    error,
    reintentar,
  } = usePersonajes();

  // Notificaciones gestionadas con Sonner (Emil Kowalski stack): apilables, interrumpibles y con gesto swipe.
  useEffect(() => {
    if (!state.aviso) return;

    if (state.aviso.personajeDeshacer) {
      const personajeEliminado = state.aviso.personajeDeshacer;
      toast(textos.avisoEliminado(personajeEliminado.name), {
        id: `fav-${personajeEliminado.id}`,
        duration: 4000,
        action: {
          label: textos.deshacer,
          onClick: () => restaurarFavorito(personajeEliminado),
        },
      });
    } else {
      toast.success(state.aviso.mensaje, {
        duration: 2800,
      });
    }

    limpiarAviso();
  }, [state.aviso, textos, restaurarFavorito, limpiarAviso]);

  const handlePageChange = (nuevaPagina) => {
    cambiarPagina(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[var(--surface-canvas)] pb-[max(2rem,env(safe-area-inset-bottom))] text-[var(--ink-primary)]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-7 text-center">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl">
            Wubba lubba dub dub!
          </h1>
          <p className="mx-auto mt-1.5 max-w-xl text-sm font-medium text-[var(--ink-secondary)]">
            {textos.subtitulo}
          </p>
        </header>

        <main>
          <BarraControles
            totalRegistros={totalRegistros}
            cargando={cargando}
          />

          <GridPersonajes
            personajes={personajes}
            vista={state.vista}
            busqueda={state.busqueda}
            filtroEstado={state.filtroEstado}
            cargando={cargando}
            error={error}
            esFavorito={esFavorito}
            onSeleccionar={seleccionarPersonaje}
            onToggleFavorito={toggleFavorito}
            onReintentar={reintentar}
            onVolverALista={() => cambiarVista('personajes')}
            onLimpiarFiltros={limpiarFiltros}
          />

          <Pagination
            currentPage={state.pagina}
            totalPages={totalPaginas}
            onPageChange={handlePageChange}
            disabled={cargando}
            idioma={idioma}
          />
        </main>
      </div>

      <ModalDetallePersonaje
        personaje={state.personajeSeleccionado}
        favorito={
          state.personajeSeleccionado
            ? esFavorito(state.personajeSeleccionado.id)
            : false
        }
        onCerrar={() => seleccionarPersonaje(null)}
        onToggleFavorito={toggleFavorito}
      />

      <Toaster
        theme={temaResuelto}
        position="bottom-right"
        richColors
        closeButton
      />
    </div>
  );
}
