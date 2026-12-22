import { AbstractControl, ValidationErrors } from '@angular/forms';

export function nomComplet(control: AbstractControl): ValidationErrors | null {
  const mots = (control.value ?? '').trim().split(/\s+/).filter(Boolean);
  return mots.length >= 2 ? null : { nomComplet: true };
}
//AbstractControl:pour enregistrer les valeurs du formulaire et pour valider les champs du formulaire 
//ValidationErrors: pour retourner les erreurs de validation si le nom complet n'est pas valide