//pour avoire le resultat de recherch evenemen ou cleub
import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenements';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], recherche: string, categorie: Categorie | 'toutes'): Evenement[] {
    if (!evenements) return [];
    
    // On ne modifie pas le tableau d'origine, on en crée un nouveau (filter)
    return evenements.filter(evt => {
      const matchTexte = !recherche || 
        evt.titre.toLowerCase().includes(recherche.toLowerCase()) || 
        evt.club.toLowerCase().includes(recherche.toLowerCase());
        
      const matchCategorie = categorie === 'toutes' || evt.categorie === categorie;
      
      return matchTexte && matchCategorie;
    });
  }
}