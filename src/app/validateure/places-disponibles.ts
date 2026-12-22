import { ValidatorFn } from '@angular/forms';

export function placesDisponibles(placesRestantes: number): ValidatorFn {
  return (control) => {
    const demande = Number(control.value);
    return demande > placesRestantes
      ? { placesDisponibles: { restantes: placesRestantes } }
      : null;
  };
}
//placesDisponibles(placesRestantes):Elle prend le nombre de places restantes et renvoie le validateur
//{ restantes: placesRestantes } : on met le nombre dans l'erreur pour pouvoir écrire « Il ne reste que N places ».