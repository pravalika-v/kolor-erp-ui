import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-loader.html',
  styleUrl: './erp-loader.scss'
})
export class ErpLoader {

  @Input() loading = false;

  @Input() message = 'Loading...';

}