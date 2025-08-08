import {
    HttpClient,
    HttpErrorResponse,
    HttpHeaders,
    HttpParams
  } from '@angular/common/http';
  import { inject, Injectable } from '@angular/core';
  import { Observable, throwError } from 'rxjs';
  import { catchError, map } from 'rxjs/operators';
  import { ToastService } from './toast.service';
  
  @Injectable({
    providedIn: 'root'
  })
  export class BaseService {
    protected readonly http = inject(HttpClient);
    private readonly toastService = inject(ToastService);
  
    protected get<T>(url: string, params?: any): Observable<T> {
      if (!(params instanceof HttpParams) && params)
        params = this.removeNullFields(params);
      return this.http.get<T>(url, { params }).pipe(
        map(response => response),
        catchError(error => this.handleError(error))
      );
    }
  
    protected post<T>(
      url: string,
      body?: any,
      headers?: HttpHeaders,
      responseType: 'json' | 'text' = 'json'
    ): Observable<T> {
      return this.http
        .post<T>(url, body, { headers, responseType: responseType as any })
        .pipe(
          map(response => response),
          catchError(error => this.handleError(error))
        );
    }
  
    protected put<T>(
      url: string,
      body?: any,
      headers?: HttpHeaders
    ): Observable<T> {
      return this.http.put<T>(url, body, { headers }).pipe(
        map(response => response),
        catchError(error => this.handleError(error))
      );
    }
  
    protected delete<T>(url: string, params?: HttpParams): Observable<T> {
      return this.http.delete<T>(url, { params }).pipe(
        map(response => response),
        catchError(error => this.handleError(error))
      );
    }
  
    protected handleError(error: HttpErrorResponse): Observable<any> {
      console.error('An error occurred', error);
      this.showToastError(error.error?.message || 'Server error');
      return throwError(() => new Error(error.error?.message || 'Server error'));
    }
  
    showToastSuccess(msg?: string) {
      this.toastService.showToast('success', 'Успешно', msg);
    }
  
    showToastError(msg?: string) {
      this.toastService.showToast('error', 'Ошибка', msg);
    }
  
    removeNullFields(obj: any) {
      return Object.fromEntries(
        Object.entries(obj).filter(([_, value]) => value != null)
      );
    }
  }
  