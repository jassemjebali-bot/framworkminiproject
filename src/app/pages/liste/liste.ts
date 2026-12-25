import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { Favoris } from '../../services/favoris';
import { Evenement, Categorie } from '../../modeles/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  evenements = inject(Evenements);
  favoris = inject(Favoris);
  changerCategorie(event: Event) {
  const valeur = (event.target as HTMLSelectElement).value;
  this.categorie.set(valeur as Categorie | 'toutes');
}

changerTri(event: Event) {
  const valeur = (event.target as HTMLSelectElement).value;
  this.tri.set(valeur as 'date-asc' | 'date-desc' | 'places');
}
  recherche = signal('');
  categorie = signal<Categorie | 'toutes'>('toutes');
  tri = signal<'date-asc' | 'date-desc' | 'places'>('date-asc');

  ajouterFavori(e: Evenement) {
    this.favoris.ajouter(e.id);
  }
}