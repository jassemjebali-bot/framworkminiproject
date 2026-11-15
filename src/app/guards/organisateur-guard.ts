import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = (route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.estOrganisateur()) {
    return true; // Accès autorisé car c'est un organisateur
  }

  // Si c'est un simple étudiant ou un visiteur, on le renvoie vers la liste
  return router.createUrlTree(['/evenements']);
};