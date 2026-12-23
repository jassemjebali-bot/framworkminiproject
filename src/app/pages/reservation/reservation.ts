import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private evenements = inject(Evenements);
  private session = inject(Session);
  reservations = inject(Reservations);

  id = input<string>('');
  confirmation = signal(false);

  evenement = computed(() => this.evenements.trouver(Number(this.id())));
  termine = computed(() => (this.evenement()?.date.getTime() ?? 0) < Date.now());
  placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    nbPlaces: new FormControl<number | null>(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(4),
    ]),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  get nom() { return this.form.controls.nom; }
  get telephone() { return this.form.controls.telephone; }
  get nbPlaces() { return this.form.controls.nbPlaces; }
  get reglement() { return this.form.controls.reglement; }

  ngOnInit() {
    this.form.patchValue({ nom: this.session.user()?.nom ?? '' });
    this.nbPlaces.addValidators(placesDisponibles(this.placesRestantes()));
    this.nbPlaces.updateValueAndValidity();
  }

  envoyer() {
    const e = this.evenement();
    if (this.form.invalid || !e) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.reservations.reserver(e.id, v.nbPlaces ?? 1, v.telephone ?? '');
    this.confirmation.set(true);
  }
}