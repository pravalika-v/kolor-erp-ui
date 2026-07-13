import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoryService } from '../../services/category.service';
import { Category } from '../../model/category.model';

import { ErpPageHeader } from '../../../../shared/components/erp-page-header/erp-page-header';
import { ErpSearch } from '../../../../shared/components/erp-search/erp-search';
import { ErpTable, TableColumn } from '../../../../shared/components/erp-table/erp-table';
import { ErpPagination } from '../../../../shared/components/erp-pagination/erp-pagination';
import { ErpDialog } from '../../../../shared/components/erp-dialog/erp-dialog';
import { CategoryForm } from '../category-form/category-form';

import { ToastService } from '../../../../shared/services/toast.service';
import { NgZone} from '@angular/core';



@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    CommonModule,
    ErpPageHeader,
    ErpSearch,
    ErpTable,
    ErpPagination,
    ErpDialog,
    CategoryForm
  ],
  templateUrl: './category-list.html',
  styleUrl: './category-list.scss'
})
export class CategoryList implements OnInit {

  private service = inject(CategoryService);

  private toast = inject(ToastService);

  private zone = inject(NgZone);

  categories: Category[] = [];

  loading = false;

  page = 0;

  size = 10;

  totalPages = 0;

  keyword = '';

  showDialog = false;

  selectedCategory: Category | null = null;

  columns: TableColumn[] = [

    {
      field: 'id',
      header: 'ID'
    },

    {
      field: 'name',
      header: 'Category Name'
    },

    {
      field: 'description',
      header: 'Description'
    },

    {
      field: 'status',
      header: 'Status'
    }

  ];

  ngOnInit(): void {

    this.load();

  }

  load() {

    this.loading = true;

    this.service.getAll(this.page, this.size)

      .subscribe(res => {
         

          console.log('inside subscribe');
       console.log('Full Response:', res);

      console.log('Data:', res.data);

      console.log('Content:', res.data.content);

      console.log('Is Array:', Array.isArray(res.data.content));


      this.categories = [...res.data.content];

          console.log('CategoryList categories', this.categories);

        this.totalPages = res.data.totalPages;

        this.loading = false;
        
      });
   

  }

  search(keyword: string) {

    this.keyword = keyword;

    if (!keyword) {

      this.load();

      return;

    }

    this.service.search(keyword, 0, this.size)

      .subscribe(res => {

        this.categories = res.data.content;

        this.totalPages = res.data.totalPages;

      });

  }

  addCategory() {

    this.selectedCategory = null;

    this.showDialog = true;

  }

  edit(category: Category) {

    this.selectedCategory = category;

    this.showDialog = true;

  }

  save(category: Category) {

    const request = category.id
      ? this.service.update(category.id, category)
      : this.service.create(category);

    request.subscribe(() => {

      this.toast.success(
        category.id
          ? 'Category updated successfully'
          : 'Category created successfully'
      );

      this.showDialog = false;

      this.load();

    });

  }

  delete(category: Category) {

    if (!confirm('Delete this category?')) {

      return;

    }

    this.service.delete(category.id!)

      .subscribe(() => {

        this.toast.success('Category deleted');

        this.load();

      });

  }

}