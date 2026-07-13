import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-page-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-page-header.html',
  styleUrl: './erp-page-header.scss'
})
export class ErpPageHeader {

  @Input() title = '';

  @Input() subtitle = '';

  @Input() icon = '';

}