import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';
import { EvenementsRecommandes } from '../../composants/evenements-recommandes/evenements-recommandes';
@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe, EvenementsRecommandes],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private evenements = inject(Evenements);
  reservations = inject(Reservations);

  id = input<string>('');

  evenement = computed(() => this.evenements.trouver(Number(this.id())));
  termine = computed(() => (this.evenement()?.date.getTime() ?? 0) < Date.now());
  placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });
  pourcentage = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });
}