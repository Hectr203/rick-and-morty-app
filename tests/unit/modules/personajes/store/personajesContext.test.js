import { beforeEach, describe, expect, it } from 'vitest';
import {
  cargarFavoritosGuardados,
  estadoInicialBase,
  personajesReducer,
  STORAGE_KEY_FAVORITOS,
} from '@/modules/personajes/store/personajesContext';
import { MORTY_MOCK, RICK_MOCK } from '@tests/fixtures/personajes.fixture';

describe('personajesReducer y persistencia', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('añade, elimina y restaura favoritos generando avisos con opción deshacer', () => {
    const conRick = personajesReducer(estadoInicialBase, {
      type: 'TOGGLE_FAVORITO',
      payload: RICK_MOCK,
    });
    expect(conRick.favoritos).toHaveLength(1);
    expect(conRick.aviso?.mensaje).toContain('guardado');

    const sinRick = personajesReducer(conRick, {
      type: 'TOGGLE_FAVORITO',
      payload: RICK_MOCK,
    });
    expect(sinRick.favoritos).toHaveLength(0);
    expect(sinRick.aviso?.personajeDeshacer?.id).toBe(1);

    const restaurado = personajesReducer(sinRick, {
      type: 'RESTAURAR_FAVORITO',
      payload: RICK_MOCK,
    });
    expect(restaurado.favoritos).toEqual([RICK_MOCK]);
    expect(restaurado.aviso).toBeNull();
  });

  it('elimina un favorito específico con ELIMINAR_FAVORITO', () => {
    const inicial = {
      ...estadoInicialBase,
      favoritos: [RICK_MOCK, MORTY_MOCK],
    };
    const resultado = personajesReducer(inicial, {
      type: 'ELIMINAR_FAVORITO',
      payload: RICK_MOCK.id,
    });
    expect(resultado.favoritos).toEqual([MORTY_MOCK]);
  });

  it('reinicia la página a 1 al cambiar vista, búsqueda o filtro de estado y limpia filtros', () => {
    const enPagina3 = { ...estadoInicialBase, pagina: 3 };

    const enFavoritos = personajesReducer(enPagina3, {
      type: 'CAMBIAR_VISTA',
      payload: 'favoritos',
    });
    expect(enFavoritos.vista).toBe('favoritos');
    expect(enFavoritos.pagina).toBe(1);

    const conEstado = personajesReducer(enPagina3, {
      type: 'ACTUALIZAR_FILTRO_ESTADO',
      payload: 'dead',
    });
    expect(conEstado.filtroEstado).toBe('dead');
    expect(conEstado.pagina).toBe(1);

    const limpio = personajesReducer(
      { ...conEstado, busqueda: 'Rick', pagina: 2 },
      { type: 'LIMPIAR_FILTROS' },
    );
    expect(limpio.busqueda).toBe('');
    expect(limpio.filtroEstado).toBe('todos');
    expect(limpio.pagina).toBe(1);
  });

  it('no permite páginas menores a 1 y gestiona personajeSeleccionado', () => {
    const paginacion = personajesReducer(estadoInicialBase, {
      type: 'CAMBIAR_PAGINA',
      payload: 0,
    });
    expect(paginacion.pagina).toBe(1);

    const abierto = personajesReducer(estadoInicialBase, {
      type: 'SELECCIONAR_PERSONAJE',
      payload: MORTY_MOCK,
    });
    expect(abierto.personajeSeleccionado?.id).toBe(2);

    const cerrado = personajesReducer(abierto, {
      type: 'SELECCIONAR_PERSONAJE',
      payload: null,
    });
    expect(cerrado.personajeSeleccionado).toBeNull();
  });

  it('recupera con seguridad ante JSON corrupto en localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY_FAVORITOS, '{json-invalido');
    expect(cargarFavoritosGuardados()).toEqual([]);

    window.localStorage.setItem(
      STORAGE_KEY_FAVORITOS,
      JSON.stringify([RICK_MOCK, { invalido: true }]),
    );
    expect(cargarFavoritosGuardados()).toEqual([RICK_MOCK]);
  });
});
