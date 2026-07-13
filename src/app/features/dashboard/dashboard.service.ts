import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { ApiResponse } from '../../core/models/api-response';

import { DashboardResponse } from './dashboard.model';

@Injectable({
  providedIn:'root'
})
export class DashboardService{

    private http=inject(HttpClient);

    getDashboard():Observable<ApiResponse<DashboardResponse>>{

        return this.http.get<ApiResponse<DashboardResponse>>(
            `${environment.apiUrl}/dashboard`
        );

    }

}