import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ErpToast } from './shared/components/erp-toast/erp-toast';
import { ErpConfirmDialog } from './shared/components/erp-confirm-dialog/erp-confirm-dialog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ErpToast,ErpConfirmDialog],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
