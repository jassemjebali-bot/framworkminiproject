import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/evenements';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private evenements = inject(Evenements);
  private session = inject(Session);

  private _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();
  private prochainId = 1;

  // Réservations de l'utilisateur connecté uniquement (EF-07)
  readonly mesReservations = computed(() => {
    const u = this.session.user();
    return u ? this._liste().filter(r => r.email === u.email) : [];
  });

  // Sert au compteur de l'en-tête (EF-01)
  readonly nombre = computed(() => this.mesReservations().length);

  estInscrit(evenementId: number): boolean {
    return this.mesReservations().some(r => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const u = this.session.user();
    if (!u) {
      return;
    }
    const reservation: Reservation = {
      id: this.prochainId++,
      evenementId,
      email: u.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update(l => [...l, reservation]);
    this.evenements.reserverPlaces(evenementId, nbPlaces);
  }

  annuler(reservationId: number) {
    const r = this._liste().find(x => x.id === reservationId);
    if (!r) {
      return;
    }
    this._liste.update(l => l.filter(x => x.id !== reservationId));
    this.evenements.annulerPlaces(r.evenementId, r.nbPlaces);
  }
}
