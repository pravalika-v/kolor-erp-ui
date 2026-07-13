import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpDialog } from './erp-dialog';

describe('ErpDialog', () => {
  let component: ErpDialog;
  let fixture: ComponentFixture<ErpDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
