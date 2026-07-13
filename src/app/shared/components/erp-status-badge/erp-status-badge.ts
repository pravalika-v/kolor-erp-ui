import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-status-badge.html',
  styleUrl: './erp-status-badge.scss'
})
export class ErpStatusBadge {

  @Input() status = '';

  get badgeClass(): string {

    switch (this.status.toUpperCase()) {

      case 'ACTIVE':
        return 'success';

      case 'INACTIVE':
        return 'danger';

      case 'PENDING':
        return 'warning';

      case 'DRAFT':
        return 'secondary';

      default:
        return 'primary';

    }

  }

}