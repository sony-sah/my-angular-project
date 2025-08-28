import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingWebinarComponent } from './upcoming-webinar.component';

describe('UpcomingWebinarComponent', () => {
  let component: UpcomingWebinarComponent;
  let fixture: ComponentFixture<UpcomingWebinarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingWebinarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingWebinarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
