import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly highlights = [
    'End-to-end travel solutions under one roof',
    'Personalised service & attention to detail',
    'Strong presence in Kerala and Saudi Arabia',
  ];
}
