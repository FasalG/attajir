import {
  Directive,
  ElementRef,
  inject,
  Input,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Reveals an element when it scrolls into view.
 *
 * Usage:
 *   <div appReveal>…</div>
 *   <div appReveal="left" [revealDelay]="120">…</div>
 *
 * SSG-safe: on the server it simply marks the element visible so the
 * prerendered HTML is never hidden from crawlers or no-JS visitors.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit {
  /** Animation variant: '' (up) | 'left' | 'right' | 'zoom' */
  @Input('appReveal') variant = '';
  /** Stagger delay in milliseconds. */
  @Input() revealDelay = 0;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.setAttribute('data-reveal', this.variant || '');
    if (this.revealDelay) {
      node.style.setProperty('--reveal-delay', `${this.revealDelay}ms`);
    }

    if (!isPlatformBrowser(this.platformId)) {
      node.classList.add('is-visible');
      return;
    }

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(node);
  }
}
