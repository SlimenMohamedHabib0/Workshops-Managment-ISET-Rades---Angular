import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PublicSrvc } from '../public-srvc';
import { IInscription, ISession } from '../ipublic';

@Component({
  selector: 'app-inscription-session',
  standalone: false,
  templateUrl: './inscription-session.html',
  styleUrl: './inscription-session.css',
})
export class InscriptionSession implements OnInit {
  sessionId = 0;
  session?: ISession;

  form: IInscription = { nom: '', prenom: '', email: '' };

  message = '';
  success = false;

  constructor(private route: ActivatedRoute, private publicSrvc: PublicSrvc) {}

  ngOnInit(): void {
    this.sessionId = Number(this.route.snapshot.paramMap.get('sessionId'));
    if (!this.sessionId) return;

    this.session = this.publicSrvc.getSessionById(this.sessionId);
  }

  isFull(): boolean {
    if (!this.session) return true;
    return this.session.candidates.length >= 15;
  }

  submit(): void {
    this.message = '';
    this.success = false;

    if (!this.sessionId) {
      this.message = 'Session introuvable';
      return;
    }

    const res = this.publicSrvc.registerToSession(this.sessionId, {
      nom: this.form.nom.trim(),
      prenom: this.form.prenom.trim(),
      email: this.form.email.trim()
    });

    this.success = res.ok;
    this.message = res.message;

    this.session = this.publicSrvc.getSessionById(this.sessionId);

    if (res.ok) {
      this.form = { nom: '', prenom: '', email: '' };
    }
  }
}