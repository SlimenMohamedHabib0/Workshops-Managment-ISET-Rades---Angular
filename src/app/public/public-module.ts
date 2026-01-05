import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PublicRoutingModule } from './public-routing-module';
import { Accueil } from './accueil/accueil';
import { Formations } from './formations/formations';
import { FormationDetails } from './formation-details/formation-details';
import { InscriptionSession } from './inscription-session/inscription-session';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Accueil,
    Formations,
    FormationDetails,
    InscriptionSession
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    FormsModule
  ]
})
export class PublicModule { }
