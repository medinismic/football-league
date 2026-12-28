// Komponenta za prikaz grba kluba (slika ili krug u boji kluba sa skraćenicom)
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-team-badge',
  standalone: true,
  template: `
    @if (logoUrl) {
      <img [src]="logoUrl" [alt]="shortName" class="badge-img" />
    } @else {
      <span class="badge-circle" [style.background-color]="color || '#4be3a8'">
        {{ shortName }}
      </span>
    }
  `,
  styles: `
    .badge-circle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 11px;
      font-weight: 700;
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
      border: 2px solid rgba(255, 255, 255, 0.25);
      flex-shrink: 0;
    }

    .badge-img {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }
  `,
})
export class TeamBadgeComponent {
  @Input() shortName = '';
  @Input() color = '#4be3a8';
  @Input() logoUrl?: string | null;
}
