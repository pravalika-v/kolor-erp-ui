import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpToast } from './erp-toast';

describe('ErpToast', () => {
  let component: ErpToast;
  let fixture: ComponentFixture<ErpToast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpToast],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpToast);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
