import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpPagination } from './erp-pagination';

describe('ErpPagination', () => {
  let component: ErpPagination;
  let fixture: ComponentFixture<ErpPagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpPagination],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpPagination);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
