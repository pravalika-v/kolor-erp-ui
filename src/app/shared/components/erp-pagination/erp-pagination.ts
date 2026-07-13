import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-erp-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './erp-pagination.html',
  styleUrl: './erp-pagination.scss'
})
export class ErpPagination {

  @Input() page = 0;

  @Input() totalPages = 0;

  @Input() totalElements = 0;

  @Output() pageChange = new EventEmitter<number>();

  previous(){

    if(this.page>0){

      this.page--;

      this.pageChange.emit(this.page);

    }

  }

  next(){

    if(this.page < this.totalPages-1){

      this.page++;

      this.pageChange.emit(this.page);

    }

  }

}