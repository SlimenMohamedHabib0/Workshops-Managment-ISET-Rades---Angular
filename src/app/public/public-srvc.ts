import { Injectable } from '@angular/core';
import { IFormation, IInscription, ISession } from './ipublic';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PublicSrvc {
  private formationsKey = 'formations';
  private sessionsKey = 'sessions';
  private formateursKey = 'formateurs';

private formateurs: any[] = [];




private formations: IFormation[] = [
  { id: 1, title: 'Angular Basics', description: 'Bases Angular + composants + binding + routing.', hours: 20, level: 'Beginner', tags: ['angular','frontend','typescript'], categories: ['Frontend','Web Development'], programPdf: 'programs/program-angular.pdf' },
  { id: 2, title: 'Advanced Angular', description: 'Services, RxJS, Guards, Lazy loading.', hours: 30, level: 'Advanced', tags: ['angular','rxjs','spa'], categories: ['Frontend','Web Development'], programPdf: 'programs/program-advanced-angular.pdf' },
  { id: 3, title: 'Spring Boot REST', description: 'APIs REST avec Spring Boot + validation.', hours: 25, level: 'Intermediate', tags: ['spring','backend','rest'], categories: ['Backend','Web Development'], programPdf: 'programs/program-spring.pdf' },
  { id: 4, title: 'Node.js & Express', description: 'Backend Node + Express + routes + middleware.', hours: 22, level: 'Intermediate', tags: ['nodejs','express','backend'], categories: ['Backend','Web Development'], programPdf: 'programs/program-node.pdf' },
  { id: 5, title: 'HTML CSS Bootstrap', description: 'Bases UI + responsive + Bootstrap theme.', hours: 15, level: 'Beginner', tags: ['html','css','bootstrap'], categories: ['Frontend','Web Development'], programPdf: 'programs/program-html-css.pdf' },
  { id: 6, title: 'JavaScript Essentials', description: 'JS moderne + DOM + fetch + modules.', hours: 18, level: 'Beginner', tags: ['javascript','frontend'], categories: ['Frontend','Web Development'], programPdf: 'programs/program-javascript.pdf' },
  { id: 7, title: 'SQL & Database Design', description: 'Modélisation + SQL + requêtes + jointures.', hours: 20, level: 'Intermediate', tags: ['sql','database'], categories: ['Database','Backend'], programPdf: 'programs/program-sql.pdf' },
  { id: 8, title: 'REST API Design', description: 'Best practices REST + status codes + versioning.', hours: 16, level: 'Intermediate', tags: ['api','rest','backend'], categories: ['Backend','Web Development'], programPdf: 'programs/program-rest.pdf' },
  { id: 9, title: 'Git & GitHub', description: 'Commits, branches, merge, PR, workflow.', hours: 12, level: 'Beginner', tags: ['git','github','tools'], categories: ['Tools','Web Development'], programPdf: 'programs/program-git.pdf' },
  { id: 10, title: 'DevOps Fundamentals', description: 'CI/CD, pipelines, docker basics, deploy.', hours: 20, level: 'Intermediate', tags: ['devops','ci/cd'], categories: ['DevOps','Backend'], programPdf: 'programs/program-devops.pdf' }
];

  

private sessions: ISession[] = [
  { id: 1, formationId: 1, startDate: '2025-01-10', endDate: '2025-01-15', description: 'Groupe A - initiation Angular', formateurIds: [1, 8], candidates: [] },
  { id: 2, formationId: 1, startDate: '2025-02-05', endDate: '2025-02-10', description: 'Groupe B - Angular Basics', formateurIds: [1], candidates: [] },
  { id: 3, formationId: 2, startDate: '2025-03-01', endDate: '2025-03-07', description: 'Angular avancé + RxJS', formateurIds: [1], candidates: [] },
  { id: 4, formationId: 3, startDate: '2025-01-20', endDate: '2025-01-25', description: 'Spring Boot REST - session 1', formateurIds: [2, 9], candidates: [] },
  { id: 5, formationId: 4, startDate: '2025-02-12', endDate: '2025-02-16', description: 'Node/Express - APIs', formateurIds: [3], candidates: [] },
  { id: 6, formationId: 5, startDate: '2025-01-05', endDate: '2025-01-08', description: 'UI responsive avec Bootstrap', formateurIds: [6], candidates: [] },
  { id: 7, formationId: 6, startDate: '2025-02-18', endDate: '2025-02-22', description: 'JavaScript + DOM + fetch', formateurIds: [8], candidates: [] },
  { id: 8, formationId: 7, startDate: '2025-03-10', endDate: '2025-03-14', description: 'SQL + Modélisation', formateurIds: [4], candidates: [] },
  { id: 9, formationId: 9, startDate: '2025-01-28', endDate: '2025-01-30', description: 'Git/GitHub workshop', formateurIds: [10], candidates: [] },
  { id: 10, formationId: 10, startDate: '2025-03-20', endDate: '2025-03-24', description: 'CI/CD + Docker basics', formateurIds: [5], candidates: [] }
];

  

  formationsChanged = new Subject<IFormation[]>(); //calls .next() whenever changes happen

  sessionsChanged = new Subject<ISession[]>();

  private saveFormations(): void {
    window.localStorage.setItem(this.formationsKey, JSON.stringify(this.formations));
  }

  private loadFormations(): void {
    const data = window.localStorage.getItem(this.formationsKey); //if there is data load it else save li mawjoud
    if (data) this.formations = JSON.parse(data);
    else this.saveFormations();
  }

  private saveSessions(): void {
    window.localStorage.setItem(this.sessionsKey, JSON.stringify(this.sessions));
  }
  
  

  private loadSessions(): void {
    const data = window.localStorage.getItem(this.sessionsKey);
  
    if (data) {
      this.sessions = JSON.parse(data).map((s: any) => ({
        ...s,
        description: s.description ?? '', // idha fama description mriguel snn chaine vide
        formateurIds: Array.isArray(s.formateurIds) ? s.formateurIds : [], // idha fama formateurIds mriguel sinon tableau vide
        candidates: Array.isArray(s.candidates) ? s.candidates : [] // idha fama candidates mriguel sinon tableau vide
      }));
      return;
    }
  
  
    this.saveSessions(); 
  }
  
  
  

  getFormations(): IFormation[] {
    this.loadFormations();
    return [...this.formations]; //return a copy
  }

  getFormationById(id: number): IFormation | undefined { //return undefined if not found
    this.loadFormations();
    return this.formations.find(f => f.id === id);
  }

  searchFormations(term: string): IFormation[] {
    this.loadFormations();
    const t = (term || '').trim().toLowerCase(); //nnhiw extra spaces w nrodouha lel lowercase
    if (!t) return [...this.formations];

    return this.formations.filter(f => { //idha li ldekhel true donc keep it
      const inTitle = f.title.toLowerCase().includes(t);  //true idha l title fih term
      const inDesc = f.description.toLowerCase().includes(t); //true idha l description fih term
      const inTags = f.tags.some(tag => tag.toLowerCase().includes(t));  //true idha ay tag fih term
      const inCats = f.categories.some(cat => cat.toLowerCase().includes(t)); //true idha ay category fih term
      return inTitle || inDesc || inTags || inCats; //idha ay whda true => true
    });
  }

  getSessionsByFormationId(formationId: number): ISession[] { //usage mteeha howa listing sessions mtaa kol formation
    this.loadSessions();
    return this.sessions
      .filter(s => s.formationId === formationId)
      .map(s => ({ ...s, candidates: [...s.candidates] })); //returns copy ml sessions w candidates mteeha 
  }

  getSessionById(id: number): ISession | undefined {
    this.loadSessions();
    const s = this.sessions.find(x => x.id === id);
    if (!s) return undefined;
    return { ...s, candidates: [...s.candidates] };
  }

  isSessionFull(sessionId: number): boolean {
    this.loadSessions();
    const s = this.sessions.find(x => x.id === sessionId);
    if (!s) return true;
    return s.candidates.length >= 15;
  }

  registerToSession(sessionId: number, inscription: IInscription): { ok: boolean; message: string } { 
    this.loadSessions();
  
    const idx = this.sessions.findIndex(s => s.id === sessionId);
    if (idx === -1) return { ok: false, message: 'Session introuvable' };
  
    const s = this.sessions[idx];
  
    if (!Array.isArray(s.candidates)) s.candidates = []; //check idha fama candidates snn tableau vide
  
    if (s.candidates.length >= 15) return { ok: false, message: 'Session complète' }; 
  
    const email = (inscription.email || '').trim().toLowerCase();
    if (!email) return { ok: false, message: 'Email obligatoire' };
  
    const exists = s.candidates.some(c => (c.email || '').trim().toLowerCase() === email); //if email already exists
    if (exists) return { ok: false, message: 'Déjà inscrit' };
  
    const updated: ISession = {
      ...s,
      candidates: [...s.candidates, { nom: inscription.nom, prenom: inscription.prenom, email: inscription.email }]
    }; //create updated session with new candidate added
  
    this.sessions = this.sessions.map(x => (x.id === sessionId ? updated : x)); //if id matches replace with updated else keep same
    this.saveSessions();
    this.sessionsChanged.next(this.sessions.map(x => ({ ...x, candidates: [...(x.candidates || [])] }))); //notify subscribers about change
  
    return { ok: true, message: 'Inscription réussie' };
  }
  
  
  private loadFormateurs(): void {
    const data = window.localStorage.getItem(this.formateursKey);
    if (data) this.formateurs = JSON.parse(data);
    else this.formateurs = [];
  }
  
  getFormateurNameById(id: number): string {
    this.loadFormateurs();
    const f = this.formateurs.find((x: any) => x.id === id);
    return f ? `${f.nom} ${f.prenom}` : '—'; //nom prenom if found else '—'
  }
  
}
