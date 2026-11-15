//pour trie les evenment par datte
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenements';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], tri: 'date-asc' | 'date-desc' | 'places'): Evenement[] {
    if (!evenements) return [];

    // On copie le tableau pour ne pas modifier l'original (ET-07)
    const copie = [...evenements];

    switch (tri) {
      case 'date-asc':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-desc':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        // Trier par places restantes (capacité - réservées)
        return copie.sort((a, b) => 
          (a.capacite - a.placesReservees) - (b.capacite - b.placesReservees)
        );
      default:
        return copie;
    }
  }
}