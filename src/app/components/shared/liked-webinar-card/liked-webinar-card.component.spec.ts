import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LikedWebinarCardComponent } from './liked-webinar-card.component';

describe('LikedWebinarCardComponent', () => {
  let component: LikedWebinarCardComponent;
  let fixture: ComponentFixture<LikedWebinarCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LikedWebinarCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LikedWebinarCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
