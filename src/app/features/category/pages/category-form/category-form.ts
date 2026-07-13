import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ErpInput } from '../../../../shared/components/erp-input/erp-input';
import { ErpTextarea } from '../../../../shared/components/erp-textarea/erp-textarea';
import { Category } from '../../model/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ErpInput,
    ErpTextarea
  ],
  templateUrl: './category-form.html',
  styleUrl: './category-form.scss'
})
export class CategoryForm implements OnChanges {

  private fb = inject(FormBuilder);

  @Input()
  category: Category | null = null;

  @Output()
  save = new EventEmitter<Category>();

  @Output()
  cancel = new EventEmitter<void>();

  form: FormGroup = this.fb.group({

    name: [
      '',
      [
        Validators.required,
        Validators.maxLength(100)
      ]
    ],

    description: [
      '',
      [
        Validators.maxLength(500)
      ]
    ]

  });

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['category']) {

      if (this.category) {

        this.form.patchValue({

          name: this.category.name,

          description: this.category.description

        });

      } else {

        this.form.reset();

      }

    }

  }

  onSave(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    const value: Category = {

      ...this.category,

      ...this.form.value

    };

    this.save.emit(value);

  }

  onCancel(): void {

    this.form.reset();

    this.cancel.emit();

  }

  // get name() {

  //   return this.form.get('name');

  // }

  // get description() {

  //   return this.form.get('description');

  // }

}