import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-liked-webinar-card',
  imports: [CommonModule],
  templateUrl: './liked-webinar-card.component.html',
  styleUrl: './liked-webinar-card.component.css'
})
export class LikedWebinarCardComponent {
@Input() orgName!: string;
  @Input() orgLogo!: string;
  @Input() sponsoredBy?: string;
  @Input() followers?: number;
  @Input() postedAgo?: string;
  @Input() showFollow: boolean = false;

  @Input() image!: string;
  @Input() credits!: string;
  @Input() expiring?: string;

  @Input() title!: string;
  @Input() description!: string;
  @Input() highlights!: string;

  @Input() likes: number = 0;
  @Input() comments: number = 0;
  @Input() reposts: number = 0;
  @Input() views: number = 0;
}
