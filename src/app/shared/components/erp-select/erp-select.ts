import {
  Component,
  forwardRef,
  Input
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

import { ErpFormField } from '../erp-form-field/erp-form-field';

@Component({
  selector: 'app-erp-select',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ErpFormField
  ],
  templateUrl: './erp-select.html',
  styleUrl: './erp-select.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ErpSelect),
      multi: true
    }
  ]
})
export class ErpSelect implements ControlValueAccessor {

  @Input() label = '';

  @Input() placeholder = 'Select';

  @Input() required = false;

  @Input() hint = '';

  @Input() error = '';

  @Input() optionLabel = 'label';

  @Input() optionValue = 'value';

  @Input() options: any[] = [];

  value: any = null;

  disabled = false;

  private onChange: (value: any) => void = () => {};

  private onTouched: () => void = () => {};

  writeValue(value: any): void {

    this.value = value;

  }

  registerOnChange(fn: any): void {

    this.onChange = fn;

  }

  registerOnTouched(fn: any): void {

    this.onTouched = fn;

  }

  setDisabledState(isDisabled: boolean): void {

    this.disabled = isDisabled;

  }

  updateValue(value: any): void {

    this.value = value;

    this.onChange(value);

  }

  blur(): void {

    this.onTouched();

  }

}