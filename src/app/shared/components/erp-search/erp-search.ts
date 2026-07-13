import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-erp-search',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './erp-search.html',
  styleUrl: './erp-search.scss'
})
export class ErpSearch {

  @Input() placeholder = 'Search';

  @Input() width = '320px';

  @Output() search = new EventEmitter<string>();

  keyword = '';

  onSearch(){

    this.search.emit(this.keyword);

  }

  clear(){

    this.keyword='';

    this.search.emit('');

  }

}