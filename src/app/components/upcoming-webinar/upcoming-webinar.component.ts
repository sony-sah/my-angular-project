import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WebinarComponent } from '../shared/webinar/webinar.component';

@Component({
  selector: 'app-upcoming-webinar',
  imports: [CommonModule, WebinarComponent],
  templateUrl: './upcoming-webinar.component.html',
  styleUrl: './upcoming-webinar.component.css'
})
export class UpcomingWebinarComponent {
  date = new Date('2015-01-07T12:30:00');

  webinars = [
    {
      image: 'assets/upcomingWebinar.svg',
      credits: '1.5 Credits',
      expiring: '20 days',
      title: 'The Covid19 Management of Parox Health caretime',
      by: 'PGDI Indonesia',
      byImage: 'assets/imag1.png',
      highlights: 'Manage chronic and complex diseases',
      date: this.date,
      isWeb: 'upcoming',
    },
    {
      image: 'assets/upcomingWebinar1.svg',
      credits: '1.5 Credits',
      expiring: '20 days',
      title: 'The Covid19 Management of Parox Health caretime',
      by: 'PGDI Indonesia',
      byImage: 'assets/imag2.png',
      highlights: 'Manage chronic and complex diseases',
      date: this.date,
      isWeb: 'upcoming'

    },
    {
      image: 'assets/upcomingWebinar2.svg',
      credits: '2 Credits',
      expiring: '20 days',
      title: 'Perspectives in The Covid19 Management of Parox Health',
      by: 'PGDI Indonesia',
      byImage: 'assets/imag3.png',
      highlights: 'Manage chronic and complex diseases',
      date: this.date,
      isWeb: 'upcoming'
    }
  ];

}
