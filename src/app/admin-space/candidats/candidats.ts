import { Component, OnInit } from '@angular/core';
import { SessionSrvc } from '../services/session-srvc';
import { FormationSrvc } from '../services/formation-srvc';
import { ISession } from '../interfaces/isession';
import { IFormation } from '../interfaces/iformation';
import { ICandidat } from '../interfaces/icandidat';

type CandidateRow = {
  emailKey: string;
  candidate: Partial<ICandidat>;
  sessionIds: number[];
};

@Component({
  selector: 'app-admin-candidats',
  standalone: false,
  templateUrl: './candidats.html',
  styleUrl: './candidats.css'
})
export class Candidats implements OnInit {
  sessions: ISession[] = [];
  formations: IFormation[] = [];

  rows: CandidateRow[] = [];

  form: Partial<ICandidat> = {
    nom: '',
    prenom: '',
    email: ''
  };

  showEdit = false;

  message = '';
  success = false;

  constructor(private sessionSrvc: SessionSrvc, private formationSrvc: FormationSrvc) {}

  ngOnInit(): void {
    this.refresh();  //calls refresh
  }

  private normalizeEmail(email: string | undefined): string {
    return (email || '').trim().toLowerCase();
  }

  private scrollToForm(): void {
    setTimeout(() => {
      document.getElementById('editForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); //scroll to edit form
    }, 0);
  }

  refresh(): void {
    this.formations = this.formationSrvc.getFormations();
    this.sessions = this.sessionSrvc.getSessions();
    this.buildRows();
    this.closeEdit();
  }

  private buildRows(): void {
    const rows: CandidateRow[] = [];
  
    for (const s of this.sessions) {
      const candidates: any[] = (s as any).candidates || []; //get candidates from session 
  
      for (const c of candidates) {
        const emailKey = this.normalizeEmail(c.email);
        if (!emailKey) continue;
  
        let row = rows.find(r => r.emailKey === emailKey); //if candidate already exists in the candidate rows
  
        if (!row) { //if not, create a new row
          row = {
            emailKey,
            candidate: { ...c },
            sessionIds: [s.id]
          };
          rows.push(row);
        } else { //if exists add the session id if not already present
          if (!row.sessionIds.includes(s.id)) {
            row.sessionIds.push(s.id);
          }
        }
      }
    }
  
    this.rows = rows.sort((a, b) =>
      (a.candidate.nom || '').localeCompare(b.candidate.nom || '') //sort by nom 
    );
  }
  

  startEdit(row: CandidateRow): void {
    this.form = {
      nom: (row.candidate.nom || '').toString(),
      prenom: (row.candidate.prenom || '').toString(),
      email: (row.candidate.email || '').toString()
    };

    this.showEdit = true;
    this.message = '';
    this.success = false;
    this.scrollToForm();
  }

  closeEdit(): void {
    this.form = { nom: '', prenom: '', email: '' };
    this.showEdit = false;
    this.message = '';
    this.success = false;
  }

  getSessionLabel(sessionId: number): string {
    const s = this.sessions.find(x => x.id === sessionId);
    if (!s) return `Session #${sessionId}`; //session not found display id only

    const f = this.formations.find(x => x.id === s.formationId); 
    const title = f ? f.title : 'Formation';  //if formation not found display 'Formation'
    return `#${s.id} - ${title} (${s.startDate} → ${s.endDate})`; //display session info
  }

  saveEdit(): void {
    this.message = '';
    this.success = false;

    const emailKey = this.normalizeEmail(this.form.email as any);
    if (!emailKey) {
      this.message = 'Email obligatoire';
      return;
    }

    if (!(this.form.nom || '').trim() || !(this.form.prenom || '').trim()) {
      this.message = 'Nom et prénom obligatoires';
      return;
    }

    const updatedCandidate: any = {
      nom: (this.form.nom || '').toString().trim(),
      prenom: (this.form.prenom || '').toString().trim(),
      email: (this.form.email || '').toString().trim()
    };

    for (const s of this.sessions) {
      const candidates: any[] = (s as any).candidates || [];
      const idx = candidates.findIndex(c => this.normalizeEmail(c.email) === emailKey);

      if (idx !== -1) {
        const newCandidates = [...candidates];
        newCandidates[idx] = updatedCandidate;

        this.sessionSrvc.editSession({
          ...(s as any),
          candidates: newCandidates,
          formateurIds: (s as any).formateurIds || []
        });
      }
    }

    this.success = true;
    this.message = 'Candidat modifié';
    this.refresh();
  }

  deleteCandidate(email: string): void {
    const emailKey = this.normalizeEmail(email);
    if (!emailKey) return;
    if (!confirm('Supprimer ce candidat de toutes les sessions ?')) return;

    for (const s of this.sessions) {
      const before: any[] = (s as any).candidates || [];
      const after = before.filter(c => this.normalizeEmail(c.email) !== emailKey);

      if (after.length !== before.length) {
        this.sessionSrvc.editSession({
          ...(s as any),
          candidates: after,
          formateurIds: (s as any).formateurIds || []
        });
      }
    }

    this.refresh();
  }
}
