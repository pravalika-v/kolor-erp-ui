import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpInput } from './erp-input';

describe('ErpInput', () => {
  let component: ErpInput;
  let fixture: ComponentFixture<ErpInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpInput],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
