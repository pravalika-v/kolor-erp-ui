export interface Page<T>{

    content:T[];

    pageable:any;

    totalPages:number;

    totalElements:number;

    size:number;

    number:number;

    first:boolean;

    last:boolean;

    empty:boolean;

}