import { Component } from '@angular/core';
import { WebinarComponent } from '../shared/webinar/webinar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-continue-watching',
  imports: [CommonModule, WebinarComponent],
  templateUrl: './continue-watching.component.html',
  styleUrl: './continue-watching.component.css'
})
export class ContinueWatchingComponent {
continueWatchingWebinars = [
    {
      image: 'assets/watch.svg',
      duration: '24:50',
      title: 'New Perspectives in The Covid19 Management',
      subtitle: 'New Perspectives in The Covid19 Managementt',
      by: 'Pfizer India',
      timeLeft: '10 min left'
    },
    {
      image: 'assets/watch.svg',
      duration: '24:50',
      title: 'New Perspectives in The Covid19 Management',
      subtitle: 'Perspectives in The Covid19 Management',
      by: 'Bayer',
      timeLeft: '10 min left'
    },
    {
      image: 'assets/watch.svg',
      duration: '24:50',
      title: 'New Perspectives in The Covid19 Management',
      subtitle: 'New Perspectives in The 12',
      by: 'Bayer',
      timeLeft: '10 min left'
    },
    //     {
    //   image: 'assets/watch.svg',
    //   duration: '24:50',
    //   title: 'More Than Skin Deep: Treating Eczema and Allergy',
    //   subtitle: 'New Perspectives in The Covid19 Management',
    //   by: 'Pfizer India',
    //   timeLeft: '10 min left'
    // },
    //     {
    //   image: 'assets/watch.svg',
    //   duration: '24:50',
    //   title: 'More Than Skin Deep: Treating Eczema and Allergy',
    //   subtitle: 'New Perspectives in The Covid19 Management',
    //   by: 'Pfizer India',
    //   timeLeft: '10 min left'
    // },
  ];
}
