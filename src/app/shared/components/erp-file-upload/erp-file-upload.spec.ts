import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpFileUpload } from './erp-file-upload';

describe('ErpFileUpload', () => {
  let component: ErpFileUpload;
  let fixture: ComponentFixture<ErpFileUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpFileUpload],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpFileUpload);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
