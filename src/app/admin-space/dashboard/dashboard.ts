import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormationSrvc } from '../services/formation-srvc';
import { SessionSrvc } from '../services/session-srvc';
import { FormateurSrvc } from '../services/formateur-srvc';


@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  formationsCount = 0;
  sessionsCount = 0;
  formateursCount = 0;
  candidatsCount = 0;
  inscriptionsCount = 0;

  constructor(
    private router: Router,
    private formationSrvc: FormationSrvc,
    private sessionSrvc: SessionSrvc,
    private formateurSrvc: FormateurSrvc,
    
  ) {}

  ngOnInit(): void {
    const formations = this.formationSrvc.getFormations();
    const sessions = this.sessionSrvc.getSessions();
    const formateurs = this.formateurSrvc.getFormateurs();
    

    this.formationsCount = formations.length;
    this.sessionsCount = sessions.length;
    this.formateursCount = formateurs.length;
    const emailSet = new Set<string>(); //unique emails

for (const s of sessions) {
  const list = s.candidates || [];
  for (const c of list) {
    const email = (c.email || '').trim().toLowerCase();
    if (email) emailSet.add(email);
  }
}

this.candidatsCount = emailSet.size;


let total = 0;

for (const s of sessions) {
  total += (s.candidates?.length || 0);
}

this.inscriptionsCount = total;

  }

  go(path: string): void {
    this.router.navigate([path]);
  }
}
