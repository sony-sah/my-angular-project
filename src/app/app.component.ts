import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
// import { WebinarComponent } from './components/shared/webinar/webinar.component';
import { LiveWebinarComponent } from './components/live-webinar/live-webinar.component';
import { UpcomingWebinarComponent } from './components/upcoming-webinar/upcoming-webinar.component';
import { ContinueWatchingComponent } from './components/continue-watching/continue-watching.component';
import { CardiologyComponent } from './components/cardiology/cardiology.component';
import { TopSpeakersComponent } from './components/top-speakers/top-speakers.component';
import { LikeWebinarComponent } from './components/like-webinar/like-webinar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, LiveWebinarComponent, UpcomingWebinarComponent, ContinueWatchingComponent, 
  CardiologyComponent,TopSpeakersComponent,LikeWebinarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }
