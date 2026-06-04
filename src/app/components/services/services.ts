import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SERVICES } from '../../data/site-data';

@Component({
  selector: 'app-services',
  imports: [RevealDirective],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly services = SERVICES;
}
