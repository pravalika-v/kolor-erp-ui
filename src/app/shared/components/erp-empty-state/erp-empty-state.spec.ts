import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpEmptyState } from './erp-empty-state';

describe('ErpEmptyState', () => {
  let component: ErpEmptyState;
  let fixture: ComponentFixture<ErpEmptyState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpEmptyState],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpEmptyState);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
