import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

import { ApiResponse } from '../../../shared/models/api-response';
import { Page } from '../../../shared/models/page';
import { Category } from '../model/category.model';

@Injectable({
    providedIn: 'root'
})
export class CategoryService {

    private http = inject(HttpClient);

    private api = `${environment.apiUrl}/categories`;

    getAll(page = 0, size = 10): Observable<ApiResponse<Page<Category>>> {

        return this.http.get<ApiResponse<Page<Category>>>(

            `${this.api}?page=${page}&size=${size}`

        );

    }

    search(keyword: string, page = 0, size = 10): Observable<ApiResponse<Page<Category>>> {

        return this.http.get<ApiResponse<Page<Category>>>(

            `${this.api}/search?keyword=${keyword}&page=${page}&size=${size}`

        );

    }

    getById(id: number): Observable<ApiResponse<Category>> {

        return this.http.get<ApiResponse<Category>>(`${this.api}/${id}`);

    }

    create(category: Category): Observable<ApiResponse<Category>> {

        return this.http.post<ApiResponse<Category>>(this.api, {

            name: category.name,

            description: category.description

        });

    }

    update(id: number, category: Category): Observable<ApiResponse<Category>> {

        return this.http.put<ApiResponse<Category>>(
            `${this.api}/${id}`,
            {
                name: category.name,
                description: category.description
            }
        );

    }

    delete(id: number): Observable<ApiResponse<void>> {

        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`);

    }

}