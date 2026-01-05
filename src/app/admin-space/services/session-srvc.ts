import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { ISession } from '../interfaces/isession';
import { IInscription } from '../../public/ipublic';

@Injectable({
  providedIn: 'root'
})
export class SessionSrvc {
  private key = 'sessions';
  private sessions: ISession[] = [];

  sessionsChanged = new Subject<ISession[]>();

  private saveData(): void {
    window.localStorage.setItem(this.key, JSON.stringify(this.sessions));
  }

  private loadData(): void {
    const data = window.localStorage.getItem(this.key);

    if (data) {
      this.sessions = JSON.parse(data).map((s: any) => ({
        ...s,
        description: s.description ?? '',
        formateurIds: Array.isArray(s.formateurIds) ? s.formateurIds : [],
        candidates: Array.isArray(s.candidates) ? s.candidates : []
      }));
    } else {
      this.sessions = [];
      this.saveData();
    }
  }

  getSessions(): ISession[] {
    this.loadData();
    return this.sessions.map(s => ({ ...s, candidates: [...(s.candidates || [])] }));
  }

  getSessionsByFormationId(formationId: number): ISession[] {
    this.loadData();
    return this.sessions
      .filter(s => s.formationId === formationId)
      .map(s => ({ ...s, candidates: [...(s.candidates || [])] }));
  }

  getSessionById(id: number): ISession | undefined {
    this.loadData();
    const s = this.sessions.find(x => x.id === id);
    if (!s) return undefined;
    return { ...s, candidates: [...(s.candidates || [])] };
  }

  getLastId(): number {
    if (this.sessions.length > 0) return this.sessions[this.sessions.length - 1].id;
    return 0;
  }

  addSession(session: Omit<ISession, 'id' | 'candidates'>): ISession { //Omit khater id yethat automatiquement w candidates tabda vide
    this.loadData(); 
    const newItem: ISession = {
      ...session,
      id: this.getLastId() + 1,
      candidates: [] as IInscription[]
    };
    this.sessions = [...this.sessions, newItem];
    this.saveData();
    this.sessionsChanged.next(this.getSessions()); //notify subscribers
    return newItem;
  }

  editSession(updated: ISession): void {
    this.loadData();
    this.sessions = this.sessions.map(s => (s.id === updated.id ? updated : s)); //replace the session with the updated one
    this.saveData();
    this.sessionsChanged.next(this.getSessions());
  }

  deleteSession(id: number): void {
    this.loadData();
    this.sessions = this.sessions.filter(s => s.id !== id);
    this.saveData();
    this.sessionsChanged.next(this.getSessions());
  }
}
