import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  CreateSessionRequest,
  CreateSessionResponse,
  AuthorizeSessionRequest,
  AuthorizeSessionResponse,
  SessionInfo,
  ConsumeSessionResponse,
  SessionStatus
} from '../models/session.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private apiUrl = `${environment.apiUrl}/Session`;
  private currentSessionSubject = new BehaviorSubject<SessionInfo | null>(null);
  public currentSession$ = this.currentSessionSubject.asObservable();

  constructor(private http: HttpClient) {}

  createSession(request: CreateSessionRequest): Observable<CreateSessionResponse> {
    return this.http.post<CreateSessionResponse>(`${this.apiUrl}`, request);
  }

  authorizeSession(request: AuthorizeSessionRequest): Observable<AuthorizeSessionResponse> {
    return this.http.post<AuthorizeSessionResponse>(`${this.apiUrl}/authorize`, request);
  }

  getSessionInfo(sessionId: string): Observable<SessionInfo> {
    return this.http.get<SessionInfo>(`${this.apiUrl}/${sessionId}`);
  }

  consumeSession(sessionId: string): Observable<ConsumeSessionResponse> {
    return this.http.post<ConsumeSessionResponse>(`${this.apiUrl}/${sessionId}/consume`, {});
  }

  updateCurrentSession(session: SessionInfo | null): void {
    this.currentSessionSubject.next(session);
  }

  getCurrentSession(): SessionInfo | null {
    return this.currentSessionSubject.value;
  }

  isSessionActive(session: SessionInfo): boolean {
    return session.status === SessionStatus.Success;
  }

  isSessionExpired(session: SessionInfo): boolean {
    return session.status === SessionStatus.Expired || 
           new Date(session.expiresAt) < new Date();
  }
}
