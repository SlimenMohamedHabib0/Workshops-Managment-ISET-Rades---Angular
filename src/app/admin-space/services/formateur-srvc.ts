import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { IFormateur } from '../interfaces/iformateur';

@Injectable({
  providedIn: 'root'
})
export class FormateurSrvc {
  private key = 'formateurs';
  private formateurs: IFormateur[] = [{ id: 1, nom: 'Ben Salah', prenom: 'Amine', email: 'amine@iset.tn', telephone: '22111111', cin: '11111111', photo: 'photos/f-amine.jpg', cvPdf: 'cv/cv-amine.pdf', specialites: ['Angular', 'TypeScript'] },
  { id: 2, nom: 'Trabelsi', prenom: 'Sarra', email: 'sarra@iset.tn', telephone: '22222222', cin: '22222222', photo: 'photos/f-sarra.jpg', cvPdf: 'cv/cv-sarra.pdf', specialites: ['Spring Boot', 'REST'] },
  { id: 3, nom: 'Hammami', prenom: 'Youssef', email: 'youssef@iset.tn', telephone: '23333333', cin: '33333333', photo: 'photos/f-youssef.jpg', cvPdf: 'cv/cv-youssef.pdf', specialites: ['Node.js', 'Express'] },
  { id: 4, nom: 'Kacem', prenom: 'Meriem', email: 'meriem@iset.tn', telephone: '24444444', cin: '44444444', photo: 'photos/f-meriem.jpg', cvPdf: 'cv/cv-meriem.pdf', specialites: ['SQL', 'Database'] },
  { id: 5, nom: 'Bouazizi', prenom: 'Fares', email: 'fares@iset.tn', telephone: '25555555', cin: '55555555', photo: 'photos/f-fares.jpg', cvPdf: 'cv/cv-fares.pdf', specialites: ['DevOps', 'CI/CD'] },
  { id: 6, nom: 'Jaziri', prenom: 'Ines', email: 'ines@iset.tn', telephone: '26666666', cin: '66666666', photo: 'photos/f-ines.jpg', cvPdf: 'cv/cv-ines.pdf', specialites: ['HTML', 'CSS', 'Bootstrap'] },
  { id: 7, nom: 'Gharbi', prenom: 'Houssem', email: 'houssem@iset.tn', telephone: '27777777', cin: '77777777', photo: 'photos/f-houssem.jpg', cvPdf: 'cv/cv-houssem.pdf', specialites: ['Java', 'OOP'] },
  { id: 8, nom: 'Mansouri', prenom: 'Rim', email: 'rim@iset.tn', telephone: '28888888', cin: '88888888', photo: 'photos/f-rim.jpg', cvPdf: 'cv/cv-rim.pdf', specialites: ['JavaScript', 'Frontend'] },
  { id: 9, nom: 'Chaabane', prenom: 'Ali', email: 'ali@iset.tn', telephone: '29999999', cin: '99999999', photo: 'photos/f-ali.jpg', cvPdf: 'cv/cv-ali.pdf', specialites: ['APIs', 'Security basics'] },
  { id: 10, nom: 'Sfar', prenom: 'Nour', email: 'nour@iset.tn', telephone: '20101010', cin: '10101010', photo: 'photos/f-nour.jpg', cvPdf: 'cv/cv-nour.pdf', specialites: ['Git', 'GitHub'] }

     ];
  

  formateursChanged = new Subject<IFormateur[]>();

  private saveData(): void {
    window.localStorage.setItem(this.key, JSON.stringify(this.formateurs));
  }
 
  
  private loadData(): void {
    const data = window.localStorage.getItem(this.key);
    if (data) {
      this.formateurs = JSON.parse(data);
    } else {
      this.formateurs = [...this.formateurs];
      this.saveData();
    }
  }
  

  getFormateurs(): IFormateur[] {
    this.loadData();
    return [...this.formateurs];
  }

  getFormateurById(id: number): IFormateur | undefined {
    this.loadData();
    return this.formateurs.find(f => f.id === id);
  }

  getLastId(): number {
    if (this.formateurs.length > 0) return this.formateurs[this.formateurs.length - 1].id;
    return 0;
  }

  addFormateur(formateur: Omit<IFormateur, 'id'>): IFormateur {
    this.loadData();
    const newItem: IFormateur = { ...formateur, id: this.getLastId() + 1 };
    this.formateurs = [...this.formateurs, newItem];
    this.saveData();
    this.formateursChanged.next([...this.formateurs]);
    return newItem;
  }

  editFormateur(updated: IFormateur): void {
    this.loadData();
    this.formateurs = this.formateurs.map(f => (f.id === updated.id ? updated : f));
    this.saveData();
    this.formateursChanged.next([...this.formateurs]);
  }

  deleteFormateur(id: number): void {
    this.loadData();
    this.formateurs = this.formateurs.filter(f => f.id !== id);
    this.saveData();
    this.formateursChanged.next([...this.formateurs]);
  }
}
