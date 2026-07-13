import {
  Component,
  forwardRef,
  Input,
  Optional,
  Self
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControl
} from '@angular/forms';

import { ErpFormField } from '../erp-form-field/erp-form-field';
import { BaseControlValueAccessor } from '../../base/base-control-value-accessor';

@Component({
  selector: 'app-erp-textarea',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ErpFormField
  ],
  templateUrl: './erp-textarea.html',
  styleUrl: './erp-textarea.scss'
})
export class ErpTextarea
  extends BaseControlValueAccessor<string> {

  @Input() label = '';

  @Input() placeholder = '';

  @Input() rows = 4;

  @Input() maxlength = 500;

  @Input() required = false;

  @Input() readonly = false;

  @Input() hint = '';

  constructor(
    @Optional()
    @Self()
    ngControl: NgControl
  ) {
    super(ngControl);
  }

}