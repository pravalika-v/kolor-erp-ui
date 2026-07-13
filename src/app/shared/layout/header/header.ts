import {
    Component,
    EventEmitter,
    Output
} from '@angular/core';

import { Router } from '@angular/router';

import { TokenService } from '../../../core/services/token';

@Component({
    selector:'app-header',
    standalone:true,
    templateUrl:'./header.html',
    styleUrl:'./header.scss'
})
export class Header{

    @Output()

    toggleMenu=new EventEmitter<void>();

    constructor(
        private tokenService:TokenService,
        private router:Router
    ){}

    get user(){

        return this.tokenService.getUser();

    }

    logout(){

        this.tokenService.clearToken();

        this.router.navigate(['/login']);

    }

}