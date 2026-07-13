import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { LoginRequest } from '../models/login-request';

import { ApiResponse } from '../models/api-response';

import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn:'root'
})
export class AuthService{

    private http=inject(HttpClient);

    private api=environment.apiUrl;

    login(request:LoginRequest):Observable<ApiResponse<LoginResponse>>{

        return this.http.post<ApiResponse<LoginResponse>>(
            `${this.api}/auth/login`,
            request
        );

    }

}