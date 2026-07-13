import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpFormField } from './erp-form-field';

describe('ErpFormField', () => {
  let component: ErpFormField;
  let fixture: ComponentFixture<ErpFormField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpFormField],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpFormField);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
