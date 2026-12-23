import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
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

  recherche = signal('');
  categorie = signal<Categorie | 'toutes'>('toutes');
  tri = signal<'date-asc' | 'date-desc' | 'places'>('date-asc');

  favoris = signal<number[]>([]);

  ajouterFavori(e: Evenement) {
    if (!this.favoris().includes(e.id)) {
      this.favoris.update(f => [...f, e.id]);
    }
  }
}