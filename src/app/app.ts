import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Services } from './components/services/services';
import { Destinations } from './components/destinations/destinations';
import { WhyChoose } from './components/why-choose/why-choose';
import { Testimonials } from './components/testimonials/testimonials';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { COMPANY } from './data/site-data';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    About,
    Services,
    Destinations,
    WhyChoose,
    Testimonials,
    Contact,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly company = COMPANY;

  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    // Set during prerender so the static HTML ships with correct SEO tags.
    this.title.setTitle(
      'At-Tajir Holidays | Travel Agency in Kerala & Saudi Arabia',
    );
    this.meta.updateTag({
      name: 'description',
      content:
        'At-Tajir Holidays — your trusted travel partner for holiday packages, flights, hotels, visa assistance, Umrah services and customized tours across Kerala and Saudi Arabia.',
    });
  }
}
