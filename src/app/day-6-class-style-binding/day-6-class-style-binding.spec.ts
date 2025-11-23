import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day6ClassStyleBinding } from './day-6-class-style-binding';

describe('Day6ClassStyleBinding', () => {
  let component: Day6ClassStyleBinding;
  let fixture: ComponentFixture<Day6ClassStyleBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day6ClassStyleBinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day6ClassStyleBinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
