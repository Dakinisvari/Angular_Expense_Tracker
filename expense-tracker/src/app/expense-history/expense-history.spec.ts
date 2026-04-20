import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseHistory } from './expense-history';

describe('ExpenseHistory', () => {
  let component: ExpenseHistory;
  let fixture: ComponentFixture<ExpenseHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
