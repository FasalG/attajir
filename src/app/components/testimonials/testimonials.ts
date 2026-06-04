import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { TESTIMONIALS } from '../../data/site-data';

@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly testimonials = TESTIMONIALS;
}
