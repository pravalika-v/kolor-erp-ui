import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-dialog.html',
  styleUrl: './erp-dialog.scss'
})
export class ErpDialog {

  @Input() visible = false;

  @Input() title = '';

  @Input() width = '700px';

  @Input() closeOnBackdrop = true;

  @Output() close = new EventEmitter<void>();

  closeDialog(){

    this.close.emit();

  }

  backdropClick(){

    if(this.closeOnBackdrop){

      this.closeDialog();

    }

  }

}