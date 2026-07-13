import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpLoader } from './erp-loader';

describe('ErpLoader', () => {
  let component: ErpLoader;
  let fixture: ComponentFixture<ErpLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpLoader],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpLoader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
