import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LikedWebinarCardComponent } from '../shared/liked-webinar-card/liked-webinar-card.component';

@Component({
  selector: 'app-like-webinar',
  imports: [CommonModule, LikedWebinarCardComponent],
  templateUrl: './like-webinar.component.html',
  styleUrl: './like-webinar.component.css'
})
export class LikeWebinarComponent {
  specialties = [
    'Anaesthesia', 'Cardiology', 'Dermatology', 'General Medicine', 'Oncology', 'Orthopedics'
  ];

  topics = [
    'Pharma & Associations', 'Emergency Medicine', 'Surgery', 'Respiratory Health'
  ];

    webinars = [
    {
      orgName: 'PDGI Indonesia',
      orgLogo: 'assets/imag1.png',
      sponsoredBy: 'Roche',
      followers: 2845,
      postedAgo: '30 min ago',
      image: 'assets/likedWeb.png',
      credits: '1.5 Credits',
      expiring: '23h 30m',
      title: 'Perspectives in The Covid19 Management of Parox Health caretime',
      description: 'New perspectives in the Covid19 management of Parox Health caretime.',
      highlights: 'Manage chronic and complex diseases',
      likes: 20,
      comments: 12,
      reposts: 6,
      views: 750
    },
    {
      orgName: 'PDGI Indonesia',
      orgLogo: 'assets/imag1.png',
      sponsoredBy: 'Roche',
      followers: 2845,
      postedAgo: '30 min ago',
      image: 'assets/upcomingWebinar.svg',
      credits: '2 Credits',
      expiring: '12 days',
      title: 'More Than Skin Deep: Treating Eczema and Allergy',
      description: 'Exploring treatment approaches for chronic skin and allergy conditions.',
      highlights: 'Latest updates in dermatology and immunology',
      likes: 40,
      comments: 25,
      reposts: 10,
      views: 1200
    },
    {
      orgName: 'PDGI Indonesia',
      orgLogo: 'assets/imag1.png',
      sponsoredBy: 'Roche',
      followers: 2845,
      postedAgo: '30 min ago',
      image: 'assets/upcomingWebinar1.svg',
      credits: '1 Credit',
      expiring: '3 days',
      title: 'The Covid19 Management of Parox Health caretime',
      description: 'Insights into management of Covid19 cases in Parox healthcare.',
      highlights: 'Managing high-risk Covid19 patients',
      likes: 15,
      comments: 8,
      reposts: 3,
      views: 500
    },
     {
      orgName: 'PDGI Indonesia',
      orgLogo: 'assets/imag1.png',
      sponsoredBy: 'Roche',
      followers: 2845,
      postedAgo: '30 min ago',
      image: 'assets/upcomingWebinar2.svg',
      credits: '1 Credit',
      expiring: '3 days',
      title: 'The Covid19 Management of Parox Health caretime',
      description: 'Insights into management of Covid19 cases in Parox healthcare.',
      highlights: 'Managing high-risk Covid19 patients',
      likes: 15,
      comments: 8,
      reposts: 3,
      views: 500
    }
  ];



  onSpecialtyChange(spec: string) {
    console.log('Specialty filter:', spec);
    // 👉 Add filter logic here
  }

  onTopicChange(topic: string) {
    console.log('Topic filter:', topic);
    // 👉 Add filter logic here
  }
}
