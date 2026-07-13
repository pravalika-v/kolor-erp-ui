import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Product } from '../../model/product.model';
import { Category } from '../../../category/model/category.model';

import { CategoryService } from '../../../category/services/category.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'
})
export class ProductForm implements OnInit, OnChanges {

  private fb = inject(FormBuilder);

  private categoryService = inject(CategoryService);

  @Input()
  product: Product | null = null;

  @Output()
  save = new EventEmitter<Product>();

  @Output()
  cancel = new EventEmitter<void>();

  categories: Category[] = [];

  units = [
    'PCS',
    'KG',
    'GRAM',
    'BOX',
    'PACK',
    'DOZEN'
  ];

  form = this.fb.group({

    name: ['', Validators.required],

    sku: ['', Validators.required],

    barcode: [''],

    description: [''],

    categoryId: this.fb.control<number | null>(null),

    unit: ['PCS', Validators.required],

    purchasePrice: [0, Validators.required],

    sellingPrice: [0, Validators.required],

    taxPercentage: [0]

  });

  ngOnInit(): void {

    this.loadCategories();

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.product) {

      this.form.patchValue({

        name: this.product.name,

        sku: this.product.sku,

        barcode: this.product.barcode,

        description: this.product.description,

        categoryId: this.product.categoryId,

        unit: this.product.unit,

        purchasePrice: this.product.purchasePrice,

        sellingPrice: this.product.sellingPrice,

        taxPercentage: this.product.taxPercentage

      });

    } else {

      this.form.reset({

        unit: 'PCS',

        purchasePrice: 0,

        sellingPrice: 0,

        taxPercentage: 0

      });

    }

  }

  loadCategories() {

    this.categoryService
      .getAll(0, 100)
      .subscribe(res => {

        this.categories = res.data.content;

      });

  }

  submit() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    this.save.emit({

      ...this.product,

      ...this.form.value

    } as Product);

  }

}