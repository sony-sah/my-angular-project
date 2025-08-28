import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-webinar',
  imports: [CommonModule],
  templateUrl: './webinar.component.html',
  styleUrl: './webinar.component.css'
})
export class WebinarComponent {
  @Input() image!: string;
  @Input() title!: string;
  @Input() credits!: string;
  @Input() by!: string;
  @Input() highlights!: string;
  @Input() expiring?: string;
  @Input() date?: any
  @Input() isWeb?: string;
  @Input() duration?: string;
  @Input() subtitle?: string;
  @Input() timeLeft?: string;
  @Input() byImage?: string;

}
