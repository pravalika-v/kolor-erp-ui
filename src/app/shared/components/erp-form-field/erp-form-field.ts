import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-form-field',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-form-field.html',
  styleUrl: './erp-form-field.scss'
})
export class ErpFormField {

  @Input() label = '';

  @Input() required = false;

  @Input() error = '';

  @Input() hint = '';

}