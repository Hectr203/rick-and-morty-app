import { PersonajesProvider } from '../modules/personajes/store/personajesContext';
import { PreferenciasProvider } from './preferenciasContext';

export function Proveedores({ children }) {
  return (
    <PreferenciasProvider>
      <PersonajesProvider>{children}</PersonajesProvider>
    </PreferenciasProvider>
  );
}
