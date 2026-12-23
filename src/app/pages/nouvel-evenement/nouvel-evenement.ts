import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private evenements = inject(Evenements);
  private router = inject(Router);

  form = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    categorie: new FormControl<Categorie | ''>('', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFuture]),
    capacite: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^[0-9]+$/),
    ]),
    gratuit: new FormControl(false),
  });

  get titre() { return this.form.controls.titre; }
  get description() { return this.form.controls.description; }
  get categorie() { return this.form.controls.categorie; }
  get club() { return this.form.controls.club; }
  get lieu() { return this.form.controls.lieu; }
  get date() { return this.form.controls.date; }
  get capacite() { return this.form.controls.capacite; }

  publier() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const id = Math.max(0, ...this.evenements.liste().map(e => e.id)) + 1;

    this.evenements.ajouter({
      id,
      titre: v.titre ?? '',
      description: v.description ?? '',
      categorie: v.categorie as Categorie,
      club: v.club ?? '',
      date: new Date(v.date ?? ''),
      lieu: v.lieu ?? '',
      capacite: v.capacite ?? 0,
      placesReservees: 0,
      gratuit: v.gratuit ?? false,
    });

    this.router.navigate(['/evenements', id]);
  }
}