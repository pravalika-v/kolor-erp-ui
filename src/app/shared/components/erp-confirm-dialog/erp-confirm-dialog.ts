import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ErpDialog } from '../erp-dialog/erp-dialog';

import { ErpButton } from '../erp-button/erp-button';

@Component({
  selector:'app-erp-confirm-dialog',
  standalone:true,
  imports:[
    CommonModule,
    ErpDialog,
    ErpButton
  ],
  templateUrl:'./erp-confirm-dialog.html',
  styleUrl:'./erp-confirm-dialog.scss'
})
export class ErpConfirmDialog{

  @Input() visible=false;

  @Input() title='Confirm';

  @Input() message='Are you sure?';

  @Input() confirmLabel='Yes';

  @Input() cancelLabel='Cancel';

  @Output() confirm=new EventEmitter<void>();

  @Output() cancel=new EventEmitter<void>();

}