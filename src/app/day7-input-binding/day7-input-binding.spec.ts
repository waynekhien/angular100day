import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day7InputBinding } from './day7-input-binding';

describe('Day7InputBinding', () => {
  let component: Day7InputBinding;
  let fixture: ComponentFixture<Day7InputBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day7InputBinding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day7InputBinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
