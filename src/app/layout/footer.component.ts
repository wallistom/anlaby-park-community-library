import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADDRESS_ONE_LINE, SITE, SOCIAL_LINKS } from '../core/site.data';
import { SocialIconComponent } from '../shared/social-icon.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, SocialIconComponent],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly site = SITE;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly addressOneLine = ADDRESS_ONE_LINE;
  protected readonly year = new Date().getFullYear();

  protected readonly exploreLinks = [
    { label: "What's On", path: '/whats-on' },
    { label: 'Activities & Clubs', path: '/activities' },
    { label: 'Visit Us', path: '/visit' },
    { label: 'Room Hire', path: '/room-hire' },
  ];

  protected readonly supportLinks = [
    { label: 'Donate', path: '/support' },
    { label: 'Volunteer With Us', path: '/volunteer' },
    { label: 'About the Trust', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];
}
