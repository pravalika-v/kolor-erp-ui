import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpSearch } from './erp-search';

describe('ErpSearch', () => {
  let component: ErpSearch;
  let fixture: ComponentFixture<ErpSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
