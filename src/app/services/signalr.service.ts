import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { KioskNotification } from '../models/session.model';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private hubConnection: HubConnection | null = null;
  private connectionIdSubject = new BehaviorSubject<string | null>(null);
  private notificationSubject = new BehaviorSubject<KioskNotification | null>(null);
  
  public connectionId$ = this.connectionIdSubject.asObservable();
  public notification$ = this.notificationSubject.asObservable();

  constructor() {}

  async connectToAuthHub(): Promise<string> {
    try {
      this.hubConnection = new HubConnectionBuilder()
        .withUrl(environment['signalrHubUrl'] || `${location.protocol}//${location.host}/authHub`)
        .withAutomaticReconnect()
        .configureLogging(LogLevel.Information)
        .build();

      this.hubConnection.on('ReceiveConnectionId', (connectionId: string) => {
        this.connectionIdSubject.next(connectionId);
      });

      const notify = (notification: KioskNotification | any) => {
        this.notificationSubject.next(notification as KioskNotification);
      };
      this.hubConnection.on('ReceiveKioskNotification', notify);
      this.hubConnection.on('receiveauthstatus', notify);
      this.hubConnection.on('ReceiveAuthStatus', notify);
      this.hubConnection.on('NotifyKiosk', notify);

      this.hubConnection.onclose((error) => {
        console.log('SignalR connection closed:', error);
        this.connectionIdSubject.next(null);
      });

      await this.hubConnection.start();
      console.log('SignalR connected successfully');
      const startedConnectionId = this.hubConnection.connectionId ?? null;
      if (startedConnectionId && !this.connectionIdSubject.value) {
        this.connectionIdSubject.next(startedConnectionId);
      }

      return this.connectionIdSubject.value || startedConnectionId || '';
    } catch (error) {
      console.error('Error connecting to SignalR:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.hubConnection) {
      await this.hubConnection.stop();
      this.hubConnection = null;
      this.connectionIdSubject.next(null);
    }
  }

  getConnectionId(): string | null {
    return this.connectionIdSubject.value;
  }

  isConnected(): boolean {
    return this.hubConnection?.state === 'Connected';
  }

  clearNotification(): void {
    this.notificationSubject.next(null);
  }
}
