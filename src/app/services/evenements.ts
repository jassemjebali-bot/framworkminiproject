//c'est pour en cas de chnagement ou bien de modification tu modif just isi
import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenements';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  // 1. Le tableau est privé, il est stocké dans un signal (pour la réactivité)
  private _evenements = signal<Evenement[]>(EVENEMENTS);
  
  // 2. On expose la liste en lecture seule (comme demandé dans les contraintes ET-06)
  readonly liste = this._evenements.asReadonly();

  // 3. Méthode pour trouver un événement par son ID (pour la page détail)
  trouver(id: number): Evenement | undefined {
    return this._evenements().find(e => e.id === id);
  }

  // 4. Méthode pour ajouter un événement (pour la page Organisateur)
  ajouter(evt: Evenement) {
    // On utilise "update" pour faire une mise à jour immuable (ET-07)
    this._evenements.update(evts => [...evts, evt]);
  }

  // 5. Méthode pour réserver des places (pour le formulaire de réservation)
  reserverPlaces(id: number, nb: number) {
    this._evenements.update(evts => 
      evts.map(e => {
        if (e.id === id) {
          return { ...e, placesReservees: e.placesReservees + nb };
        }
        return e;
      })
    );
  }

  // 6. Méthode pour annuler une réservation et libérer les places
  annulerPlaces(id: number, nb: number) {
    this._evenements.update(evts => 
      evts.map(e => {
        if (e.id === id) {
          return { ...e, placesReservees: e.placesReservees - nb };
        }
        return e;
      })
    );
  }
}
