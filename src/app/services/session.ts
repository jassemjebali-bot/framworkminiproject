//la memoire de chaque utilisateure connecte 
import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/evenements';

@Injectable({ providedIn: 'root' })//pour lrs autre paage voire ce qui est connecte et afficher leur donner
export class Session {
  private _user = signal<Utilisateur | null>(null);
  readonly user = this._user.asReadonly();

  connecter(email: string, pass: string): boolean {
    if (email === 'etudiant@iset.tn' && pass === 'etudiant123') {
      this._user.set({ email, nom: 'Étudiant Test', role: 'etudiant' });
      return true;
    } else if (email === 'club@iset.tn' && pass === 'club123') {
      this._user.set({ email, nom: 'Club Test', role: 'organisateur' });
      return true;
    }
    return false;
  }

  deconnecter() { 
    this._user.set(null); 
  }
  
  estConnecte(): boolean { 
    return this._user() !== null; 
  }
  
  estOrganisateur(): boolean { 
    return this._user()?.role === 'organisateur'; 
  }
}