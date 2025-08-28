import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-speaker',
  imports: [CommonModule],
  templateUrl: './speaker.component.html',
  styleUrl: './speaker.component.css'
})
export class SpeakerComponent {
 @Input() name!: string;
  @Input() specialization!: string;
  @Input() image!: string;
  @Input() isLive: boolean = true;
}
