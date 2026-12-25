import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenements';

@Component({
  selector: 'app-evenements-recommandes',
  imports: [DatePipe, RouterLink],
  templateUrl: './evenements-recommandes.html',
  styleUrl: './evenements-recommandes.css',
})
export class EvenementsRecommandes {
  private evenements = inject(Evenements);

  evenement = input.required<Evenement>();

  recommandes = computed(() => {
    const actuel = this.evenement();
    return this.evenements.liste()
      .filter(e =>
        e.id !== actuel.id &&
        e.date.getTime() > Date.now() &&
        e.placesReservees < e.capacite
      )
      .sort((a, b) =>
        Number(b.categorie === actuel.categorie) - Number(a.categorie === actuel.categorie) ||
        a.date.getTime() - b.date.getTime()
      )
      .slice(0, 3);
  });
}