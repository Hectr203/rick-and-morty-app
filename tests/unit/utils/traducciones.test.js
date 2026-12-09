import { describe, expect, it } from 'vitest';
import {
  traducirEspecie,
  traducirEstado,
  traducirGenero,
  traducirUbicacion,
  traducirValor,
} from '@/utils/traducciones';

describe('Utilidad reutilizable de traducciones', () => {
  it('traduce estados, géneros y especies de forma insensible a mayúsculas', () => {
    expect(traducirEstado('Alive')).toBe('Vivo');
    expect(traducirEstado('DEAD')).toBe('Muerto');
    expect(traducirEstado('unknown')).toBe('Desconocido');

    expect(traducirGenero('Male')).toBe('Masculino');
    expect(traducirGenero('Female')).toBe('Femenino');
    expect(traducirGenero('Genderless')).toBe('Sin género');

    expect(traducirEspecie('Human')).toBe('Humano');
    expect(traducirEspecie('Alien')).toBe('Alienígena');
    expect(traducirEspecie('Mythological Creature')).toBe(
      'Criatura mitológica',
    );
  });

  it('traduce ubicaciones conocidas y variantes de Earth, conservando nombres propios', () => {
    expect(traducirUbicacion('unknown')).toBe('Desconocido');
    expect(traducirUbicacion('Citadel of Ricks')).toBe('Ciudadela de Ricks');
    expect(traducirUbicacion('Earth (C-137)')).toBe('Tierra (C-137)');
    expect(traducirUbicacion('Earth (5-126)')).toBe('Tierra (5-126)');
    expect(traducirUbicacion('Gazorpazorp')).toBe('Gazorpazorp');
  });

  it('mantiene los textos en inglés cuando el idioma activo es "en"', () => {
    expect(traducirEstado('Alive', 'en')).toBe('Alive');
    expect(traducirEstado('dead', 'en')).toBe('Dead');
    expect(traducirGenero('Male', 'en')).toBe('Male');
    expect(traducirEspecie('Human', 'en')).toBe('Human');
    expect(traducirUbicacion('Citadel of Ricks', 'en')).toBe(
      'Citadel of Ricks',
    );
  });

  it('permite reutilizar traducirValor con cualquier diccionario y respaldo seguro', () => {
    const dic = { open: 'Abierto' };
    expect(traducirValor(dic, 'OPEN')).toBe('Abierto');
    expect(traducirValor(dic, 'CustomValue')).toBe('CustomValue');
    expect(traducirValor(dic, '', 'Sin dato')).toBe('Sin dato');
  });
});
