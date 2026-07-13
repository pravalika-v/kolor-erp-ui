import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpButton } from './erp-button';

describe('ErpButton', () => {
  let component: ErpButton;
  let fixture: ComponentFixture<ErpButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpButton],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
