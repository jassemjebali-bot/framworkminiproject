import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favoris {
  private _ids = signal<number[]>([]);
  readonly ids = this._ids.asReadonly();
  readonly nombre = computed(() => this._ids().length);

  ajouter(id: number) {
    if (!this._ids().includes(id)) {
      this._ids.update(l => [...l, id]);
    }
  }
}