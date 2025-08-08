import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({   
  providedIn: 'root'
})
export class ToastService {
  constructor(private messageService: MessageService) {}

  showToast(
    severity: 'success' | 'info' | 'warn' | 'error' = 'info',
    summary?: string,
    message?: string,
    key = 'main',
    sticky = false
  ) {
    this.messageService.clear();
    this.messageService.add({
      key: key,
      severity: severity,
      summary: summary,
      detail: message,
      sticky: sticky
    });
  }

  success(msg?: string) {
    this.showToast('success', 'Успешно', msg);
  }

  error(msg?: string) {
    this.showToast('error', 'Ошибка', msg);
  }

  showToastSuccess(msg?: string) {
    this.success(msg);
  }

  showToastError(msg?: string) {
    this.error(msg);
  }
}
