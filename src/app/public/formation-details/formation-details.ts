import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PublicSrvc } from '../public-srvc';
import { IFormation, ISession } from '../ipublic';
@Component({
  selector: 'app-formation-details',
  standalone: false,
  templateUrl: './formation-details.html',
  styleUrl: './formation-details.css',
})
export class FormationDetails implements OnInit {
  formation?: IFormation;  //iformation or undefined
  sessions: ISession[] = [];
  notFound = false;

  constructor(private route: ActivatedRoute, private publicSrvc: PublicSrvc) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id')); //takes id from the link
    if (!id) {
      this.notFound = true;
      return;
    }

    this.formation = this.publicSrvc.getFormationById(id);
    if (!this.formation) {
      this.notFound = true;
      return;
    }

    this.sessions = this.publicSrvc.getSessionsByFormationId(id);
  }

  remainingPlaces(session: ISession): number {
    return 15 - session.candidates.length;
  }

  isFull(session: ISession): boolean {
    return session.candidates.length >= 15;
  }
  getFormateursLabel(session: ISession): string {
    const ids = session.formateurIds || [];
    if (ids.length === 0) return '—';
    return ids.map(id => this.publicSrvc.getFormateurNameById(id)).join(' / '); //ism1/ism2
  }
  
}