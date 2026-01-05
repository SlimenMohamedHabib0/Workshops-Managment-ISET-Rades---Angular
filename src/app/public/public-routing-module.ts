import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Formations } from './formations/formations';
import { FormationDetails } from './formation-details/formation-details';
import { InscriptionSession } from './inscription-session/inscription-session';

const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'formations', component: Formations },
  { path: 'formations/:id', component: FormationDetails },
  { path: 'inscription/:sessionId', component: InscriptionSession }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule {}
