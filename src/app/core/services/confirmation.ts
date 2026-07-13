import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ConfirmOptions {

  title: string;

  message: string;

  accept: () => void;

}

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {

  private confirmationSubject =
      new Subject<ConfirmOptions>();

  confirmation$ =
      this.confirmationSubject.asObservable();

  confirm(options: ConfirmOptions) {

    this.confirmationSubject.next(options);

  }

}