import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { Subject, takeUntil, interval, switchMap } from 'rxjs';
import * as QRCode from 'qrcode';

import { SessionService } from '../../../services/session.service';
import { SignalRService } from '../../../services/signalr.service';
import { SessionStatus, SessionInfo, KioskNotification } from '../../../models/session.model';

@Component({
  selector: 'app-qr-kiosk',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    ProgressSpinnerModule,
    MessageModule
  ],
  templateUrl: './qr-kiosk.component.html',
  styleUrls: ['./qr-kiosk.component.scss']
})
export class QrKioskComponent implements OnInit, OnDestroy {
  qrCodeDataUrl: string = '';
  sessionId: string = '';
  sessionInfo: SessionInfo | null = null;
  isConnected: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';
  timeLeft: number = 60;
  private destroy$ = new Subject<void>();
  private pollingInterval: any;
  private isConsuming: boolean = false;

  constructor(
    private sessionService: SessionService,
    private signalRService: SignalRService
  ) {}

  ngOnInit(): void {
    this.initializeKiosk();
    this.setupSignalRListeners();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.stopPolling();
    this.signalRService.disconnect();
  }

  private async initializeKiosk(): Promise<void> {
    try {
      this.isLoading = true;
      this.errorMessage = '';

      const connectionId = await this.signalRService.connectToAuthHub();
      this.isConnected = true;

      const sessionResponse = await this.sessionService.createSession({
        kioskConnectionId: connectionId
      }).toPromise();

      if (sessionResponse) {
        this.sessionId = sessionResponse.sessionId;
        const qrPayload = sessionResponse.qrCodeUrl || this.buildQrPayload(sessionResponse.sessionId);
        this.generateQRCode(qrPayload);
        this.startPolling();
      }
    } catch (error) {
      console.error('Error initializing kiosk:', error);
      const message = (error as any)?.error?.message || (error as any)?.message || 'Ошибка инициализации терминала';
      this.errorMessage = message;
    } finally {
      this.isLoading = false;
    }
  }

  private setupSignalRListeners(): void {
    this.signalRService.notification$
      .pipe(takeUntil(this.destroy$))
      .subscribe(notification => {
        if (!notification) return;
        if ((notification as any).sessionId && (!this.sessionId || (notification as any).sessionId === this.sessionId)) {
          this.handleUserAuthorization(notification);
          return;
        }
        if ((notification as any).status === 'Success' && this.sessionId) {
          this.handleUserAuthorization({ sessionId: this.sessionId, user: (notification as any).user } as any);
        }
      });
  }

  private buildQrPayload(sessionId: string): string {
    return sessionId;
  }

  private generateQRCode(data: string): void {
    QRCode.toDataURL(data, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    }).then(url => {
      this.qrCodeDataUrl = url;
    }).catch(err => {
      console.error('Error generating QR code:', err);
      this.errorMessage = 'Ошибка генерации QR-кода';
    });
  }

  private startPolling(): void {
    this.pollingInterval = interval(2000).pipe(
      takeUntil(this.destroy$),
      switchMap(() => this.sessionService.getSessionInfo(this.sessionId))
    ).subscribe({
      next: (sessionInfo) => {
        this.sessionInfo = sessionInfo;
        this.updateTimeLeft(sessionInfo);
        
        if (sessionInfo.status === SessionStatus.Success) {
          if (!this.isConsuming && this.sessionId) {
            this.isConsuming = true;
            this.handleUserAuthorization({ sessionId: this.sessionId } as any);
          }
        } else if (sessionInfo.status === SessionStatus.Expired) {
          this.handleSessionExpired();
        }
      },
      error: (error) => {
        console.error('Error polling session:', error);
      }
    });
  }

  private stopPolling(): void {
    if (this.pollingInterval) {
      this.pollingInterval.unsubscribe();
    }
  }

  private updateTimeLeft(sessionInfo: SessionInfo): void {
    if (sessionInfo.expiresAt) {
      const expiresAt = new Date(sessionInfo.expiresAt);
      const now = new Date();
      this.timeLeft = Math.max(0, Math.floor((expiresAt.getTime() - now.getTime()) / 1000));
    }
  }

  private async handleUserAuthorization(notification: KioskNotification): Promise<void> {
    try {
      const response = await this.sessionService.consumeSession(this.sessionId).toPromise();
      
      if (response?.success && response.user) {
        this.sessionInfo = {
          ...this.sessionInfo!,
          status: SessionStatus.Used,
          user: response.user
        };
        
        this.stopPolling();        
      }
    } catch (error) {
      console.error('Error consuming session:', error);
      this.errorMessage = 'Ошибка обработки авторизации';
    } finally {
      this.isConsuming = false;
    }
  }

  private handleSessionExpired(): void {
    this.errorMessage = 'Время ожидания истекло';
  }

  resetSession(): void {
    this.sessionId = '';
    this.sessionInfo = null;
    this.qrCodeDataUrl = '';
    this.timeLeft = 60;
    this.errorMessage = '';
    this.stopPolling();
    this.signalRService.clearNotification();
    this.initializeKiosk();
  }

  getStatusText(): string {
    if (!this.sessionInfo) return 'Инициализация...';
    
    switch (this.sessionInfo.status) {
      case SessionStatus.Pending:
        return 'Ожидание сканирования QR-кода';
      case SessionStatus.Success:
        return 'QR-код отсканирован! Обработка...';
      case SessionStatus.Used:
        return 'Авторизация завершена';
      case SessionStatus.Expired:
        return 'Время ожидания истекло';
      default:
        return 'Неизвестный статус';
    }
  }

  getStatusSeverity(): string {
    if (!this.sessionInfo) return 'info';
    
    switch (this.sessionInfo.status) {
      case SessionStatus.Pending:
        return 'info';
      case SessionStatus.Success:
        return 'success';
      case SessionStatus.Used:
        return 'success';
      case SessionStatus.Expired:
        return 'error';
      default:
        return 'info';
    }
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  isGenerateEnabled(): boolean {
    return !!this.errorMessage || (!!this.sessionInfo &&
      (this.sessionInfo.status === SessionStatus.Used || this.sessionInfo.status === SessionStatus.Expired));
  }
}
