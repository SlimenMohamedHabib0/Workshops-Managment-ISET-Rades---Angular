import { Component, OnInit } from '@angular/core';
import { PublicSrvc } from '../public-srvc';
import { IFormation } from '../ipublic';

@Component({
  selector: 'app-formations',
  templateUrl: './formations.html',
  styleUrl: './formations.css',
  standalone: false,
})
export class Formations implements OnInit {
  formations: IFormation[] = [];
  term = '';

  constructor(private publicSrvc: PublicSrvc) {} // inject srvc to use its methods


  ngOnInit(): void {
    this.formations = this.publicSrvc.getFormations(); //wakteli nloadiw l page l formations lkol ybenou 

    
  }

  onSearch(value: string): void {
    this.term = value;
    this.formations = this.publicSrvc.searchFormations(this.term);
  }

}