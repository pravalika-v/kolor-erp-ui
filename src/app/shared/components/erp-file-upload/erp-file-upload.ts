import {
  Component,
  forwardRef,
  Input
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

import { ErpFormField } from '../erp-form-field/erp-form-field';

@Component({
  selector: 'app-erp-file-upload',
  standalone: true,
  imports: [
    CommonModule,
    ErpFormField
  ],
  templateUrl: './erp-file-upload.html',
  styleUrl: './erp-file-upload.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ErpFileUpload),
      multi: true
    }
  ]
})
export class ErpFileUpload implements ControlValueAccessor {

  @Input() label = '';

  @Input() accept = '*';

  @Input() required = false;

  @Input() hint = '';

  @Input() error = '';

  file: File | null = null;

  preview = '';

  disabled = false;

  private onChange: (file: File | null) => void = () => {};

  private onTouched: () => void = () => {};

  writeValue(file: File | null): void {

    this.file = file;

    if (!file) {

      this.preview = '';

    }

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

  selectFile(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files?.length) {

      return;

    }

    this.file = input.files[0];

    this.onChange(this.file);

    this.onTouched();

    if (this.file.type.startsWith('image')) {

      const reader = new FileReader();

      reader.onload = () => {

        this.preview = reader.result as string;

      };

      reader.readAsDataURL(this.file);

    }

  }

  clear(): void {

    this.file = null;

    this.preview = '';

    this.onChange(null);

  }

}