import { AbstractControl, ValidationErrors } from '@angular/forms';

// AbstractControl : représente un champ de formulaire, on lit sa valeur avec control.value
// ValidationErrors : le type de l'objet d'erreur renvoyé quand le champ est invalide
export function nomComplet(control: AbstractControl): ValidationErrors | null {
  const mots = (control.value ?? '').trim().split(/\s+/).filter(Boolean);
  return mots.length >= 2 ? null : { nomComplet: true };
}