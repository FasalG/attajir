import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { DESTINATIONS } from '../../data/site-data';

@Component({
  selector: 'app-destinations',
  imports: [RevealDirective],
  templateUrl: './destinations.html',
  styleUrl: './destinations.scss',
})
export class Destinations {
  protected readonly destinations = DESTINATIONS;
}
