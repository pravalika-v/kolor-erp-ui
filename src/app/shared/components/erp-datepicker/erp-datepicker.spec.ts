import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpDatepicker } from './erp-datepicker';

describe('ErpDatepicker', () => {
  let component: ErpDatepicker;
  let fixture: ComponentFixture<ErpDatepicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpDatepicker],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpDatepicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
