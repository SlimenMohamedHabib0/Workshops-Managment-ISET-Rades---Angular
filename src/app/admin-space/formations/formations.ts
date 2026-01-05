import { Component, OnInit } from '@angular/core';
import { IFormation } from '../interfaces/iformation';
import { FormationSrvc } from '../services/formation-srvc';

@Component({
  selector: 'app-admin-formations',
  standalone: false,
  templateUrl: './formations.html',
  styleUrl: './formations.css'
})
export class Formations implements OnInit {
  formations: IFormation[] = [];

  form = {
    id: 0,
    title: '',
    description: '',
    hours: 0,
    level: 'Beginner',
    tagsText: '',
    categoriesText: '',
    programPdf: ''
  };

  showAdd = false;
  showEdit = false;

  message = '';
  success = false;

  constructor(private formationSrvc: FormationSrvc) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.formations = this.formationSrvc.getFormations();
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

  openEdit(item: IFormation): void {
    this.form = {
      id: item.id,
      title: item.title || '',
      description: item.description || '',
      hours: item.hours || 0,
      level: item.level || 'Beginner',
      tagsText: (item.tags || []).join(', '),
      categoriesText: (item.categories || []).join(', '),
      programPdf: item.programPdf || ''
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
      title: '',
      description: '',
      hours: 0,
      level: 'Beginner',
      tagsText: '',
      categoriesText: '',
      programPdf: ''
    };
    this.message = '';
    this.success = false;
  }

  private parseList(text: string): string[] {
    return (text || '')
      .split(',')
      .map(x => x.trim())
      .filter(x => x.length > 0);
  }

  submit(): void {
    this.message = '';
    this.success = false;

    if (!this.form.title.trim()) {
      this.message = 'Titre obligatoire';
      return;
    }

    if (!this.form.description.trim()) {
      this.message = 'Description obligatoire';
      return;
    }

    const hours = Number(this.form.hours) || 0;
    if (hours <= 0) {
      this.message = 'Charge horaire invalide';
      return;
    }

    const payload = {
      title: this.form.title.trim(),
      description: this.form.description.trim(),
      hours,
      level: this.form.level,
      tags: this.parseList(this.form.tagsText),
      categories: this.parseList(this.form.categoriesText),
      programPdf: (this.form.programPdf || '').trim()
    };

    if (this.showAdd) {
      this.formationSrvc.addFormation(payload as any);
      this.success = true;
      this.message = 'Formation ajoutée';
      this.closeForms();
      this.refresh();
      return;
    }

    if (this.showEdit) {
      const updated: IFormation = { id: this.form.id, ...(payload as any) };
      this.formationSrvc.editFormation(updated);
      this.success = true;
      this.message = 'Formation modifiée';
      this.closeForms();
      this.refresh();
      return;
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette formation ?')) return;
    this.formationSrvc.deleteFormation(id);
    this.refresh();
  }
}
