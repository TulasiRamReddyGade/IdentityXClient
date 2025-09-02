import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnboardapplicationComponent } from './onboardapplication.component';

describe('OnboardapplicationComponent', () => {
  let component: OnboardapplicationComponent;
  let fixture: ComponentFixture<OnboardapplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnboardapplicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnboardapplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
