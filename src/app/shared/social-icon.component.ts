import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SocialNetwork } from '../core/site.data';

const TIKTOK =
  'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z';

/**
 * A social network's own logo on its brand colour. Kept apart from IconComponent, which draws
 * everything in one colour. Decorative: the link around it carries the name.
 */
@Component({
  selector: 'app-social-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'social-tile',
    'aria-hidden': 'true',
    '[class.social-facebook]': "network() === 'facebook'",
    '[class.social-instagram]': "network() === 'instagram'",
    '[class.social-tiktok]': "network() === 'tiktok'",
    '[class.social-x]': "network() === 'x'",
  },
  template: `
    <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
      @switch (network()) {
        @case ('facebook') {
          <svg:path
            d="M14 23v-8.5h2.9l.45-3.4H14V8.95c0-.98.28-1.65 1.68-1.65h1.78V4.26a24 24 0 0 0-2.6-.13c-2.58 0-4.34 1.57-4.34 4.46v2.51H7.6v3.4h2.92V23Z"
          />
        }
        @case ('instagram') {
          <svg:rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5.2"
            fill="none"
            stroke="currentColor"
            stroke-width="2.1"
          />
          <svg:circle
            cx="12"
            cy="12"
            r="4.1"
            fill="none"
            stroke="currentColor"
            stroke-width="2.1"
          />
          <svg:circle cx="17.3" cy="6.7" r="1.3" />
        }
        @case ('tiktok') {
          <svg:path class="tiktok-cyan" [attr.d]="tiktok" transform="translate(-0.8 -0.8)" />
          <svg:path class="tiktok-red" [attr.d]="tiktok" transform="translate(0.8 0.8)" />
          <svg:path [attr.d]="tiktok" />
        }
        @case ('x') {
          <svg:path
            d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.25 6.93ZM17.61 20.64h2.04L6.49 3.24H4.3Z"
          />
        }
      }
    </svg>
  `,
})
export class SocialIconComponent {
  readonly network = input.required<SocialNetwork>();

  protected readonly tiktok = TIKTOK;
}
