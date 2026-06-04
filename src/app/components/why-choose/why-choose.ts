import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { REASONS, STATS } from '../../data/site-data';

@Component({
  selector: 'app-why-choose',
  imports: [RevealDirective],
  templateUrl: './why-choose.html',
  styleUrl: './why-choose.scss',
})
export class WhyChoose {
  protected readonly reasons = REASONS;
  protected readonly stats = STATS;
}
