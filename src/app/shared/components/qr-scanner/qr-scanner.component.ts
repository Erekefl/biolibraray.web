import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { Subject, takeUntil } from 'rxjs';

import { SessionService } from '../../../services/session.service';
import { AuthorizeSessionRequest, AuthorizeSessionResponse } from '../../../models/session.model';

@Component({
  selector: 'app-qr-scanner',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    MessageModule,
    ProgressSpinnerModule
  ],
  templateUrl: './qr-scanner.component.html',
  styleUrls: ['./qr-scanner.component.scss']
})
export class QrScannerComponent implements OnInit, OnDestroy {
  sessionId: string = '';
  isLoading: boolean = false;
  isSuccess: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  private destroy$ = new Subject<void>();

  constructor(private sessionService: SessionService) {}

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSessionIdChange(): void {
    this.clearMessages();
  }

  async authorizeSession(): Promise<void> {
    if (!this.sessionId.trim()) {
      this.errorMessage = 'Введите ID сессии';
      return;
    }

    try {
      this.isLoading = true;
      this.clearMessages();

      const request: AuthorizeSessionRequest = {
        sessionId: this.sessionId.trim()
      };

      const response = await this.sessionService.authorizeSession(request).toPromise();

      if (response?.success) {
        this.isSuccess = true;
        this.successMessage = 'Авторизация успешно выполнена!';
        this.sessionId = '';
      } else {
        this.errorMessage = response?.message || 'Ошибка авторизации';
      }
    } catch (error: any) {
      console.error('Error authorizing session:', error);
      this.errorMessage = error.error?.message || 'Ошибка подключения к серверу';
    } finally {
      this.isLoading = false;
    }
  }

  scanQRCode(): void {
    this.errorMessage = 'Функция сканирования QR-кода будет добавлена позже';
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isSuccess = false;
  }

  resetForm(): void {
    this.sessionId = '';
    this.clearMessages();
  }
}
