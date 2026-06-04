import { Component } from '@angular/core';
import { COMPANY, SERVICES } from '../../data/site-data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly company = COMPANY;
  protected readonly year = 2026;

  protected readonly quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Contact', href: '#contact' },
  ];

  /** A short selection of services for the footer column. */
  protected readonly topServices = SERVICES.slice(0, 6).map((s) => s.title);
}
