import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpToolbar } from './erp-toolbar';

describe('ErpToolbar', () => {
  let component: ErpToolbar;
  let fixture: ComponentFixture<ErpToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpToolbar],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpToolbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
