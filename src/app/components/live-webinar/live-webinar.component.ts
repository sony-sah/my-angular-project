import { Component } from '@angular/core';
import { WebinarComponent } from '../shared/webinar/webinar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-live-webinar',
  imports: [CommonModule, WebinarComponent],
  templateUrl: './live-webinar.component.html',
  styleUrl: './live-webinar.component.css'
})
export class LiveWebinarComponent {
  webinars = [
    {
      image: 'assets/webinar1.svg',
      title: 'Controversies in Bipolar I Disorder (BP-1): Implications for Asthama',
      credits: '2 Credits',
      by: 'POGI Indonesia',
      byImage: 'assets/imag1.png',
      highlights: 'Manage chronic and complex diseases',
      isWeb: 'live'
    },
    {
      image: 'assets/webinar2.svg',
      title: 'Virus is like any other respiratory virus that causes common',
      credits: '1.5 Credits',
      by: 'GSK',
      byImage: 'assets/imag2.png',
      highlights: 'Manage chronic and complex diseases',
      expiring: '23h 30m',
      isWeb: 'live'

    },
    {
      image: 'assets/webinar3.svg',
      title: 'Virus is like any other respiratory virus that causes common',
      credits: '2 Credits',
      by: 'Bayer',
      byImage: 'assets/imag3.png',

      highlights: 'Manage chronic and complex diseases',
      viewers: 200,
      time: '24:50',
      isWeb: 'live'

    }
  ];

  ngOnInit() {
    console.log(this.webinars)
  }
}
