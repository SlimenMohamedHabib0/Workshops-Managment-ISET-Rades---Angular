import { Component, OnInit } from '@angular/core';
import { ISession } from '../interfaces/isession';
import { IFormation } from '../interfaces/iformation';
import { IFormateur } from '../interfaces/iformateur';
import { SessionSrvc } from '../services/session-srvc';
import { FormationSrvc } from '../services/formation-srvc';
import { FormateurSrvc } from '../services/formateur-srvc';

@Component({
  selector: 'app-admin-sessions',
  standalone: false,
  templateUrl: './sessions.html',
  styleUrl: './sessions.css'
})
export class Sessions implements OnInit {
  sessions: ISession[] = [];
  formations: IFormation[] = [];
  formateurs: IFormateur[] = [];

  form = {
    id: 0,
    formationId: 0,
    startDate: '',
    endDate: '',
    description: '',
    formateurIds: [] as number[]
  };

  showAdd = false;
  showEdit = false;

  message = '';
  success = false;

  constructor(
    private sessionSrvc: SessionSrvc,
    private formationSrvc: FormationSrvc,
    private formateurSrvc: FormateurSrvc
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.formations = this.formationSrvc.getFormations();
    this.formateurs = this.formateurSrvc.getFormateurs();
    this.sessions = this.sessionSrvc.getSessions();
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

    if (this.formations.length > 0) {
      this.form.formationId = this.formations[0].id; //take first formation by default for the dropdown
    }

    this.scrollToForm();
  }

  openEdit(item: ISession): void {
    this.form = {
      id: item.id,
      formationId: item.formationId,
      startDate: item.startDate || '',
      endDate: item.endDate || '',
      description: item.description || '',
      formateurIds: [...(item.formateurIds || [])]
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
      formationId: 0,
      startDate: '',
      endDate: '',
      description: '',
      formateurIds: []
    };
    this.message = '';
    this.success = false;
  }

  toggleFormateur(id: number): void { //selecting formateurs if not selected and under 2 formateurs
    const exists = this.form.formateurIds.includes(id);

    if (exists) {
      this.form.formateurIds = this.form.formateurIds.filter(x => x !== id); 
      //diselect formateur
      return;
    }

    if (this.form.formateurIds.length >= 2) { //max 2 formateurs
      this.message = 'Maximum 2 formateurs';
      this.success = false;
      return;
    }

    this.form.formateurIds = [...this.form.formateurIds, id]; //select formateur
  }

  private isValidDateRange(start: string, end: string): boolean { //check if end date is after start date
    if (!start || !end) return false;
    return new Date(start).getTime() <= new Date(end).getTime();
  }

  submit(): void {
    this.message = '';
    this.success = false;

    const formationId = Number(this.form.formationId) || 0;
    if (formationId <= 0) {
      this.message = 'Formation obligatoire';
      return;
    }

    if (!this.form.startDate || !this.form.endDate) {
      this.message = 'Dates obligatoires';
      return;
    }

    if (!this.isValidDateRange(this.form.startDate, this.form.endDate)) {
      this.message = 'Date fin doit être après date début';
      return;
    }

    if (!this.form.description.trim()) {
      this.message = 'Description obligatoire';
      return;
    }

    if (this.form.formateurIds.length === 0) {
      this.message = 'Choisir au moins 1 formateur';
      return;
    }

    if (this.form.formateurIds.length > 2) {
      this.message = 'Maximum 2 formateurs';
      return;
    }

    const payload = {
      formationId,
      startDate: this.form.startDate,
      endDate: this.form.endDate,
      description: this.form.description.trim(),
      formateurIds: [...this.form.formateurIds]
    };

    if (this.showAdd) {
      this.sessionSrvc.addSession(payload as any);
      this.success = true;
      this.message = 'Session ajoutée';
      this.closeForms();
      this.refresh();
      return;
    }

    if (this.showEdit) {
      const old = this.sessionSrvc.getSessionById(this.form.id);
      const candidates = old?.candidates || [];

      const updated: ISession = {
        id: this.form.id,
        ...payload,
        candidates
      };

      this.sessionSrvc.editSession(updated);
      this.success = true;
      this.message = 'Session modifiée';
      this.closeForms();
      this.refresh();
      return;
    }
  }

  delete(id: number): void {
    if (!confirm('Supprimer cette session ?')) return;
    this.sessionSrvc.deleteSession(id);
    this.refresh();
  }

  getFormationTitle(id: number): string {
    const f = this.formations.find(x => x.id === id);
    return f ? f.title : `Formation #${id}`;
  }

  getSessionFormateursLabel(s: ISession): string {
    const ids = s.formateurIds || [];
    const names = ids.map(fid => {
      const fr = this.formateurs.find(x => x.id === fid);
      return fr ? `${fr.nom} ${fr.prenom}` : `#${fid}`; //for each formateur id get name or his id if not found
    });
    return names.join(' , ');
  }
}
