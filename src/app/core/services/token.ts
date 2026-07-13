import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class TokenService{

    private readonly TOKEN='access_token';

    private readonly USER='logged_user';

    saveToken(token:string){

        localStorage.setItem(this.TOKEN,token);

    }

    getToken():string|null{

        return localStorage.getItem(this.TOKEN);

    }

    clearToken(){

        localStorage.removeItem(this.TOKEN);

        localStorage.removeItem(this.USER);

    }

    isLoggedIn(){

        return !!this.getToken();

    }

    saveUser(user:any){

        localStorage.setItem(this.USER,JSON.stringify(user));

    }

    getUser(){

        const data=localStorage.getItem(this.USER);

        return data?JSON.parse(data):null;

    }

}