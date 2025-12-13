import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SentimentDashboardComponent } from './sentiment-dashboard.component';

describe('SentimentDashboardComponent', () => {
  let component: SentimentDashboardComponent;
  let fixture: ComponentFixture<SentimentDashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SentimentDashboardComponent]
    });
    fixture = TestBed.createComponent(SentimentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
