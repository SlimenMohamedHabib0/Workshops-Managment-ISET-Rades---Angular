import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { ICandidat } from '../interfaces/icandidat';

@Injectable({
  providedIn: 'root'
})
export class CandidatSrvc {
  private key = 'candidats';
  private candidats: ICandidat[] = [];

  candidatsChanged = new Subject<ICandidat[]>();

  private saveData(): void {
    window.localStorage.setItem(this.key, JSON.stringify(this.candidats));
  }

  private loadData(): void {
    const data = window.localStorage.getItem(this.key);
    if (data) this.candidats = JSON.parse(data);
    else this.candidats = [];
  }

  getCandidats(): ICandidat[] {
    this.loadData();
    return [...this.candidats];
  }

  getCandidatById(id: number): ICandidat | undefined {
    this.loadData();
    return this.candidats.find(c => c.id === id);
  }

  getLastId(): number {
    if (this.candidats.length > 0) return this.candidats[this.candidats.length - 1].id;
    return 0;
  }

  addCandidat(candidat: Omit<ICandidat, 'id'>): ICandidat {
    this.loadData();
    const newItem: ICandidat = { ...candidat, id: this.getLastId() + 1 };
    this.candidats = [...this.candidats, newItem];
    this.saveData();
    this.candidatsChanged.next([...this.candidats]);
    return newItem;
  }

  editCandidat(updated: ICandidat): void {
    this.loadData();
    this.candidats = this.candidats.map(c => (c.id === updated.id ? updated : c));
    this.saveData();
    this.candidatsChanged.next([...this.candidats]);
  }

  deleteCandidat(id: number): void {
    this.loadData();
    this.candidats = this.candidats.filter(c => c.id !== id);
    this.saveData();
    this.candidatsChanged.next([...this.candidats]);
  }
}
