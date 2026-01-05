import { Component, OnInit } from '@angular/core';
import { IFormateur } from '../interfaces/iformateur';
import { FormateurSrvc } from '../services/formateur-srvc';

@Component({
  selector: 'app-formateurs',
  standalone: false,
  templateUrl: './formateurs.html',
  styleUrl: './formateurs.css',
})
export class Formateurs implements OnInit {
  formateurs: IFormateur[] = [];

  form = {
    id: 0,
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    cin: '',
    photo: '',
    cvPdf: '',
    specialitesText: ''
  };

  showAdd = false;
  showEdit = false;

  message = '';
  success = false;

  constructor(private formateurSrvc: FormateurSrvc) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.formateurs = this.formateurSrvc.getFormateurs();
  }

  private scrollToForm(): void {
    setTimeout(() => {
      document.getElementById('editForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  openAdd(): void {
    this.resetForm();
    this.showAdd = true;
    this.showEdit = false;
    this.scrollToForm();
  }

  openEdit(item: IFormateur): void {
    this.form = {
      id: item.id,
      nom: item.nom,
      prenom: item.prenom,
      email: item.email,
      telephone: item.telephone,
      cin: item.cin,
      photo: item.photo,
      cvPdf: item.cvPdf,
      specialitesText: (item.specialites || []).join(', ')
    };

    this.showEdit = true;
    this.showAdd = false;
    this.scrollToForm();
  }

  closeForms(): void {
    this.resetForm();
    this.showAdd = false;
    this.showEdit = false;
  }

  resetForm(): void {
    this.form = {
      id: 0,
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      cin: '',
      photo: '',
      cvPdf: '',
      specialitesText: ''
    };
    this.message = '';
    this.success = false;
  }

  private parseList(text: string): string[] {
    return (text || '')
      .split(',')
      .map(x => x.trim())
      .filter(x => x.length > 0);
  } //returns array of strings from comma separated text (used for specialites)

  submit(): void {
    this.message = '';
    this.success = false;

    if (!this.form.nom.trim() || !this.form.prenom.trim()) {
      this.message = 'Nom et prénom obligatoires';
      return;
    }

    if (!this.form.email.trim()) {
      this.message = 'Email obligatoire';
      return;
    }

    if (!this.form.cin.trim()) {
      this.message = 'CIN obligatoire';
      return;
    }

    const payload = {
      nom: this.form.nom.trim(),
      prenom: this.form.prenom.trim(),
      email: this.form.email.trim(),
      telephone: this.form.telephone.trim(),
      cin: this.form.cin.trim(),
      photo: this.form.photo.trim(),
      cvPdf: this.form.cvPdf.trim(),
      specialites: this.parseList(this.form.specialitesText)
    };

    if (this.showAdd) {
      this.formateurSrvc.addFormateur(payload);
      this.success = true;
      this.message = 'Formateur ajouté';
      this.closeForms();
      this.refresh();
      return;
    }

    if (this.showEdit) {
      const updated: IFormateur = { id: this.form.id, ...payload };
      this.formateurSrvc.editFormateur(updated);
      this.success = true;
      this.message = 'Formateur modifié';
      this.closeForms();
      this.refresh();
      return;
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer ce formateur ?')) return;
    this.formateurSrvc.deleteFormateur(id);
    this.refresh();
  }
}
