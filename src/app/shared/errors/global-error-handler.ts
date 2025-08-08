import { ErrorHandler, Injectable } from '@angular/core';
import { ToastService } from '../services/toast.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private toastService: ToastService) {}

  handleError(error: any): void {
    let errorMessage = 'An unknown error occurred!';

    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.error(error);
    if (!errorMessage.includes('NG0911')) {
      this.toastService.showToastError(errorMessage);
    }
  }
}
