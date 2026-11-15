//pour ne perme pas a un utilisateure non connect a voire les information d'autre utilisateure
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const authGuard: CanActivateFn = (route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.estConnecte()) {
    return true; // Accès autorisé
  }

  // Si pas connecté, on redirige vers la connexion en gardant l'URL demandée
  return router.createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
};