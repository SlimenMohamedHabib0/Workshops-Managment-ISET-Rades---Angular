import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Candidats } from './candidats/candidats';
import { Formateurs } from './formateurs/formateurs';
import { Formations } from './formations/formations';
import { Sessions } from './sessions/sessions';

const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'candidats', component: Candidats },
  { path: 'formateurs', component: Formateurs },
  { path: 'formations', component: Formations },
  { path: 'sessions', component: Sessions }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminSpaceRoutingModule {}
