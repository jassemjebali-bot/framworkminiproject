//pure affichier le nbr de place libre a un msg claire
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'etatPlaces' })
export class EtatPlacesPipe implements PipeTransform {
  transform(placesRestantes: number, seuil: number = 5): string {
    if (placesRestantes <= 0) {
      return 'Complet';
    }
    if (placesRestantes === 1) {
      return 'Dernière place !';
    }
    if (placesRestantes <= seuil) {
      return `Plus que ${placesRestantes} places`;
    }
    return `${placesRestantes} places disponibles`;
  }
}