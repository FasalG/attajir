import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '../../shared/reveal.directive';
import { COMPANY } from '../../data/site-data';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly company = COMPANY;
  protected readonly sent = signal(false);

  private readonly sanitizer = inject(DomSanitizer);

  /** Sanitised Google Maps embed URLs (safe for iframe binding). */
  protected readonly mapEmbeds: SafeResourceUrl[] = COMPANY.addresses.map((a) =>
    this.sanitizer.bypassSecurityTrustResourceUrl(a.mapEmbed),
  );

  protected readonly model = {
    name: '',
    phone: '',
    service: '',
    message: '',
  };

  protected readonly serviceOptions = [
    'Holiday Package',
    'Flight Booking',
    'Hotel Booking',
    'Visa Assistance',
    'Umrah / Religious Travel',
    'Customized Tour',
    'Other',
  ];

  private readonly platformId = inject(PLATFORM_ID);

  /**
   * No backend: we hand the enquiry off to WhatsApp with a prefilled message.
   * Falls back gracefully — the user still sees a confirmation either way.
   */
  submit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((c) => c.markAsTouched());
      return;
    }

    const text =
      `New enquiry from the website%0A%0A` +
      `Name: ${this.model.name}%0A` +
      `Phone: ${this.model.phone}%0A` +
      `Service: ${this.model.service || 'General'}%0A` +
      `Message: ${this.model.message}`;

    if (isPlatformBrowser(this.platformId)) {
      window.open(`https://wa.me/${this.company.whatsapp}?text=${text}`, '_blank');
    }

    this.sent.set(true);
    form.resetForm();
  }
}
