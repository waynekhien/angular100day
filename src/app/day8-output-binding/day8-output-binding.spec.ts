import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day8OutputBinding } from './day8-output-binding';

describe('Day8OutputBinding', () => {
  let component: Day8OutputBinding;
  let fixture: ComponentFixture<Day8OutputBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day8OutputBinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day8OutputBinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
