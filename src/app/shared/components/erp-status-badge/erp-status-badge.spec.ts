import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpStatusBadge } from './erp-status-badge';

describe('ErpStatusBadge', () => {
  let component: ErpStatusBadge;
  let fixture: ComponentFixture<ErpStatusBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpStatusBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpStatusBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
