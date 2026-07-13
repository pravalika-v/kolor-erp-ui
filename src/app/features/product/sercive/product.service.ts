import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Product } from '../model/product.model';

import { ApiResponse } from '../../../core/models/api-response';
import { PageResponse } from '../../../core/models/page-response';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  private readonly API = 'http://localhost:8080/api/products';

  getAll(page: number, size: number): Observable<ApiResponse<PageResponse<Product>>> {

    return this.http.get<ApiResponse<PageResponse<Product>>>(
      `${this.API}?page=${page}&size=${size}`
    );

  }

  getById(id: number): Observable<ApiResponse<Product>> {

    return this.http.get<ApiResponse<Product>>(
      `${this.API}/${id}`
    );

  }

  create(product: Product): Observable<ApiResponse<Product>> {

    return this.http.post<ApiResponse<Product>>(
      this.API,
      product
    );

  }

  update(id: number, product: Product): Observable<ApiResponse<Product>> {

    return this.http.put<ApiResponse<Product>>(
      `${this.API}/${id}`,
      product
    );

  }

  delete(id: number): Observable<ApiResponse<void>> {

    return this.http.delete<ApiResponse<void>>(
      `${this.API}/${id}`
    );

  }

  search(
    keyword: string,
    page: number,
    size: number
  ): Observable<ApiResponse<PageResponse<Product>>> {

    return this.http.get<ApiResponse<PageResponse<Product>>>(
      `${this.API}/search?keyword=${keyword}&page=${page}&size=${size}`
    );

  }

}