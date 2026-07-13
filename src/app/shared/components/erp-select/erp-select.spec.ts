import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpSelect } from './erp-select';

describe('ErpSelect', () => {
  let component: ErpSelect;
  let fixture: ComponentFixture<ErpSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpSelect],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpSelect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
