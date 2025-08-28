import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LikeWebinarComponent } from './like-webinar.component';

describe('LikeWebinarComponent', () => {
  let component: LikeWebinarComponent;
  let fixture: ComponentFixture<LikeWebinarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LikeWebinarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LikeWebinarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
