import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TableColumn {
  field: string;
  header: string;
}

@Component({
  selector: 'app-erp-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-table.html',
  styleUrl: './erp-table.scss',
  changeDetection: ChangeDetectionStrategy.Default
})
export class ErpTable {

  @Input() columns: TableColumn[] = [];

  @Input() data: any[] = [];

  @Input() loading = false;

  @Input() showActions = true;

  @Output() edit = new EventEmitter<any>();

  @Output() delete = new EventEmitter<any>();

  trackById(index: number, item: any): any {
  return item.id ?? index;
}

}