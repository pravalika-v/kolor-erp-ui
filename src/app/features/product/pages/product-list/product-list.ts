import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductService } from '../../sercive/product.service';
import { Product } from '../../model/product.model';

import { ErpPageHeader } from '../../../../shared/components/erp-page-header/erp-page-header';
import { ErpSearch } from '../../../../shared/components/erp-search/erp-search';
import { ErpTable, TableColumn } from '../../../../shared/components/erp-table/erp-table';
import { ErpPagination } from '../../../../shared/components/erp-pagination/erp-pagination';
import { ErpDialog } from '../../../../shared/components/erp-dialog/erp-dialog';

import { ProductForm } from '../product-form/product-form';

import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    ErpPageHeader,
    ErpSearch,
    ErpTable,
    ErpPagination,
    ErpDialog,
    ProductForm
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {

  private service = inject(ProductService);

  private toast = inject(ToastService);

  products: Product[] = [];

  loading = false;

  page = 0;

  size = 10;

  totalPages = 0;

  keyword = '';

  showDialog = false;

  selectedProduct: Product | null = null;

  columns: TableColumn[] = [

    {
      field: 'id',
      header: 'ID'
    },

    {
      field: 'name',
      header: 'Product'
    },

    {
      field: 'sku',
      header: 'SKU'
    },

    {
      field: 'categoryName',
      header: 'Category'
    },

    {
      field: 'sellingPrice',
      header: 'Selling Price'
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

        this.products = res.data.content;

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

        this.products = res.data.content;

        this.totalPages = res.data.totalPages;

      });

  }

  addProduct() {

    this.selectedProduct = null;

    this.showDialog = true;

  }

  edit(product: Product) {

    this.selectedProduct = product;

    this.showDialog = true;

  }

  save(product: Product) {

    const request = product.id
      ? this.service.update(product.id, product)
      : this.service.create(product);

    request.subscribe(() => {

      this.toast.success(
        product.id
          ? 'Product updated successfully'
          : 'Product created successfully'
      );

      this.showDialog = false;

      this.load();

    });

  }

  delete(product: Product) {

    if (!confirm('Delete this product?')) {

      return;

    }

    this.service.delete(product.id!)
      .subscribe(() => {

        this.toast.success('Product deleted successfully');

        this.load();

      });

  }

}