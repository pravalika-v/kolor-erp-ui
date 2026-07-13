import {Component,forwardRef,Input} from '@angular/core';

import { CommonModule } from '@angular/common';
import {Optional,Self} from '@angular/core';
import {NgControl} from '@angular/forms';
import {ControlValueAccessor,FormsModule,NG_VALUE_ACCESSOR} from '@angular/forms';
import { ErpFormField } from '../erp-form-field/erp-form-field';

@Component({
  selector: 'app-erp-input',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ErpFormField
  ],
  templateUrl: './erp-input.html',
  styleUrl: './erp-input.scss',
})
export class ErpInput implements ControlValueAccessor {

  constructor(

    @Optional()
    @Self()
    public ngControl: NgControl

){

    if(this.ngControl){

        this.ngControl.valueAccessor = this;

    }

}

  @Input() label = '';

  @Input() placeholder = '';

  @Input() type = 'text';

  @Input() required = false;

  @Input() readonly = false;

  @Input() maxlength = 255;

  @Input() hint = '';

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

  get showError(): boolean {

    return !!(

        this.ngControl?.invalid &&

        (
            this.ngControl.touched ||

            this.ngControl.dirty
        )

    );

}
get errorMessage(): string {

    const errors = this.ngControl?.errors;

    if(!errors){

        return '';

    }

    if(errors['required']){

        return `${this.label} is required`;

    }

    if(errors['maxlength']){

        return `Maximum ${errors['maxlength'].requiredLength} characters`;

    }

    if(errors['minlength']){

        return `Minimum ${errors['minlength'].requiredLength} characters`;

    }

    if(errors['email']){

        return 'Invalid email address';

    }

    if(errors['pattern']){

        return 'Invalid format';

    }

    return 'Invalid value';

}
}