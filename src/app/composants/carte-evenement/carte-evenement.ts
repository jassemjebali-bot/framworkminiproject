import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenements';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  favori = output<Evenement>();

  termine = computed(() => this.evenement().date.getTime() < Date.now());
  placesRestantes = computed(() => this.evenement().capacite - this.evenement().placesReservees);
}