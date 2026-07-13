import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpTable } from './erp-table';

describe('ErpTable', () => {
  let component: ErpTable;
  let fixture: ComponentFixture<ErpTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
