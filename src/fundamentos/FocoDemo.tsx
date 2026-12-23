import { Button, Checkbox, Link, TextField } from '../components';

/** Componentes reales con el foco pintado; la story lo fuerza con `parameters.pseudo`. */
export function FocoDemo() {
  return (
    <div className="fx-focus-demo">
      <Button>Iniciar sesión</Button>
      <Link href="#foco">¿Has olvidado tu contraseña?</Link>
      <TextField label="Nombre" />
      <Checkbox label="Recordar mis datos" />
    </div>
  );
}
