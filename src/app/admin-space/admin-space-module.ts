import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminSpaceRoutingModule } from './admin-space-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Candidats } from './candidats/candidats';
import { Formateurs } from './formateurs/formateurs';
import { Formations } from './formations/formations';
import { Sessions } from './sessions/sessions';

@NgModule({
  declarations: [
    Dashboard,
    Candidats,
    Formateurs,
    Formations,
    Sessions
  ],
  imports: [
    CommonModule,
    FormsModule,
    AdminSpaceRoutingModule
  ]
})
export class AdminSpaceModule {}
