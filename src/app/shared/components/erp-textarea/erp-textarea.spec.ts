import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpTextarea } from './erp-textarea';

describe('ErpTextarea', () => {
  let component: ErpTextarea;
  let fixture: ComponentFixture<ErpTextarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpTextarea],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpTextarea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
