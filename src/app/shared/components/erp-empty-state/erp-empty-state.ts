import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-empty-state.html',
  styleUrl: './erp-empty-state.scss'
})
export class ErpEmptyState {

  @Input() icon = 'fa-solid fa-box-open';

  @Input() title = 'No Records Found';

  @Input() message = 'There is no data available.';

}