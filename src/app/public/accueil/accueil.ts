import { Component, OnInit } from '@angular/core';
import { PublicSrvc } from '../public-srvc';
import { IFormation } from '../ipublic';


@Component({
  selector: 'app-accueil',
  standalone: false,
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil implements OnInit {
  formations: IFormation[] = [];
  categories: string[] = [];

  constructor(private publicSrvc: PublicSrvc) {}

  ngOnInit(): void {
    this.formations = this.publicSrvc.getFormations();

    const set = new Set<string>(); //stores unique categories
    for (const f of this.formations) {
      for (const cat of (f.categories || [])) set.add(cat);
    }
    this.categories = Array.from(set).sort((a, b) => a.localeCompare(b)); //sort alphabetically
  }
}
