import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpConfirmDialog } from './erp-confirm-dialog';

describe('ErpConfirmDialog', () => {
  let component: ErpConfirmDialog;
  let fixture: ComponentFixture<ErpConfirmDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpConfirmDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpConfirmDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
