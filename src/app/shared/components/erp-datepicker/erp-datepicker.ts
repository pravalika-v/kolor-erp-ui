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
  selector: 'app-erp-datepicker',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ErpFormField
  ],
  templateUrl: './erp-datepicker.html',
  styleUrl: './erp-datepicker.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ErpDatepicker),
      multi: true
    }
  ]
})
export class ErpDatepicker implements ControlValueAccessor {

  @Input() label = '';

  @Input() required = false;

  @Input() min = '';

  @Input() max = '';

  @Input() hint = '';

  @Input() error = '';

  value = '';

  disabled = false;

  private onChange: (value: string) => void = () => {};

  private onTouched: () => void = () => {};

  writeValue(value: string | null): void {

    this.value = value ?? '';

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

  updateValue(value: string): void {

    this.value = value;

    this.onChange(value);

  }

  blur(): void {

    this.onTouched();

  }

}