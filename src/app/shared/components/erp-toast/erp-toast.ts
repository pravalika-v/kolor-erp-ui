import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {

ToastService

} from '../../services/toast.service';

@Component({

  selector: 'app-erp-toast',

  standalone: true,

  imports: [

    CommonModule

  ],

  templateUrl: './erp-toast.html',

  styleUrl: './erp-toast.scss'

})

export class ErpToast {

  constructor(

    public toast: ToastService

  ) {}

}