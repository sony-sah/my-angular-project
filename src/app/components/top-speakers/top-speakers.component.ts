import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SpeakerComponent } from '../shared/speaker/speaker.component';

@Component({
  selector: 'app-top-speakers',
  imports: [CommonModule, SpeakerComponent],
  templateUrl: './top-speakers.component.html',
  styleUrl: './top-speakers.component.css'
})
export class TopSpeakersComponent {
speakers = [
    {
      name: 'Dr Chong wui',
      specialization: 'Gastrologist, General Physician',
      image: 'assets/doc.svg',
      isLive: true
    },
    {
      name: 'Dr Wuyama Gurang',
      specialization: 'Gastrologist, Surgeon',
      image: 'assets/doc.svg',
      isLive: false
    },
    {
      name: 'Dr Wuyama Gurang',
      specialization: 'Cardiologist',
      image: 'assets/doc.svg',
      isLive: false
    },
    {
      name: 'Dr Shanya Suian',
      specialization: 'Orthodontist',
      image: 'assets/doc.svg',
      isLive: false
    },
     {
      name: 'Dr Shanya Suian',
      specialization: 'Orthodontist',
      image: 'assets/doc.svg',
      isLive: false
    }
  ];

  topics = [
    { name: 'Cardiologist', count: 4 },
    { name: 'Emergency', count: 2 },
    { name: 'General Medicine', count: 9 },
    { name: 'General Medicine', count: 4 },
    { name: 'Emergency Medicine', count: 8 },
    { name: 'Cardiologist', count: 6 },
    { name: 'Cardiologist', count: 4 },
    { name: 'Emergency', count: 2 },
    { name: 'General Medicine', count: 9 },
    { name: 'General Medicine', count: 4 },
    { name: 'Emergency Medicine', count: 8 },
    { name: 'Cardiologist', count: 6 }
  ];
}
