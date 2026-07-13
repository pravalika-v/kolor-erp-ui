import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-button.html',
  styleUrl: './erp-button.scss'
})
export class ErpButton {

  @Input() label = '';

  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @Input() variant:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'danger'
    | 'warning'
    | 'outline' = 'primary';

  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Input() icon = '';

  @Input() iconPosition: 'left' | 'right' = 'left';

  @Input() loading = false;

  @Input() disabled = false;

  @Input() fullWidth = false;

  @Output() clicked = new EventEmitter<void>();

  onClick() {

    if (!this.loading && !this.disabled) {

      this.clicked.emit();

    }

  }

}