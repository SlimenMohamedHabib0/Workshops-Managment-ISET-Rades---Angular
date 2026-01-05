import { Injectable } from '@angular/core';
import { IFormation } from '../interfaces/iformation';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormationSrvc {
  private key = 'formations';
  private formations: IFormation[] = [];

  formationsChanged = new Subject<IFormation[]>();

  private saveData(): void {
    window.localStorage.setItem(this.key, JSON.stringify(this.formations));
  }

  private loadData(): void {
    const data = window.localStorage.getItem(this.key);
    if (data) this.formations = JSON.parse(data);
    else this.formations = [];
  }

  getFormations(): IFormation[] {
    this.loadData();
    return [...this.formations];
  }

  getFormationById(id: number): IFormation | undefined {
    this.loadData();
    return this.formations.find(f => f.id === id);
  }

  getLastId(): number {
    if (this.formations.length > 0) return this.formations[this.formations.length - 1].id;
    return 0;
  }

  addFormation(formation: Omit<IFormation, 'id'>): IFormation {
    this.loadData();
    const newItem: IFormation = { ...formation, id: this.getLastId() + 1 };
    this.formations = [...this.formations, newItem];
    this.saveData();
    this.formationsChanged.next([...this.formations]);
    return newItem;
  }

  editFormation(updated: IFormation): void {
    this.loadData();
    this.formations = this.formations.map(f => (f.id === updated.id ? updated : f));
    this.saveData();
    this.formationsChanged.next([...this.formations]);
  }

  deleteFormation(id: number): void {
    this.loadData();
    this.formations = this.formations.filter(f => f.id !== id);
    this.saveData();
    this.formationsChanged.next([...this.formations]);
  }
}
