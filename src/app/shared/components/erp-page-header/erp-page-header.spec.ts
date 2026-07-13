import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpPageHeader } from './erp-page-header';

describe('ErpPageHeader', () => {
  let component: ErpPageHeader;
  let fixture: ComponentFixture<ErpPageHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpPageHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpPageHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
