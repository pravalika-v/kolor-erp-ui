import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-card.html',
  styleUrl: './erp-card.scss'
})
export class ErpCard {

  @Input() title = '';

  @Input() subtitle = '';

  @Input() icon = '';

  @Input() noPadding = false;

}