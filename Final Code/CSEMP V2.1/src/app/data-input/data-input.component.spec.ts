import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataInputComponent } from './data-input.component';

describe('DocUploadComponent', () => {
  let component: DataInputComponent;
  let fixture: ComponentFixture<DataInputComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataInputComponent]
    });
    fixture = TestBed.createComponent(DataInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});