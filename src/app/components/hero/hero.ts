import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { COMPANY, STATS } from '../../data/site-data';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly company = COMPANY;
  protected readonly stats = STATS;
}
