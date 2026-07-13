import {
Component,
Input
} from '@angular/core';

import {
RouterLink,
RouterLinkActive,
RouterModule
} from '@angular/router';

@Component({
selector:'app-sidebar',
standalone:true,
imports:[
RouterLink,
RouterLinkActive,RouterModule
],
templateUrl:'./sidebar.html',
styleUrl:'./sidebar.scss'
})
export class Sidebar{

@Input()

collapsed=false;

}