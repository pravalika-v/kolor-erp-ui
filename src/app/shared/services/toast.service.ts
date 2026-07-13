import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {

  message: string;

  type: 'success' | 'error' | 'warning' | 'info';

}

@Injectable({

  providedIn: 'root'

})

export class ToastService {

  private toastSubject =

      new BehaviorSubject<Toast | null>(null);

  toast$ = this.toastSubject.asObservable();

  success(message: string) {

    this.show(message, 'success');

  }

  error(message: string) {

    this.show(message, 'error');

  }

  warning(message: string) {

    this.show(message, 'warning');

  }

  info(message: string) {

    this.show(message, 'info');

  }

  private show(

      message: string,

      type: Toast['type']) {

    this.toastSubject.next({

      message,

      type

    });

    setTimeout(() => {

      this.toastSubject.next(null);

    }, 3000);

  }

}