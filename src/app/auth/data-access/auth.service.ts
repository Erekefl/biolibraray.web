import {isPlatformBrowser} from '@angular/common';
import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {map, Observable} from 'rxjs';
import {BaseService} from '../../shared/services/base.service';
import {User} from "@/shared/interfaces/user";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService extends BaseService {
    constructor(@Inject(PLATFORM_ID) private platformId: Object) {
        super();
    }

    login(username: string, password: string): Observable<any> {
        return this.post<{ accessToken: string; refreshToken: string }>(
            `api/auth/login`,
            {
                username,
                password
            }
        ).pipe(
            map(response => {
                if (response.accessToken) {
                    localStorage.setItem('accessToken', response.accessToken);
                }
                return response;
            })
        );
    }

    register(username: string, email: string, password: string): Observable<any> {
        return this.post(`api/auth/register`, {
            username,
            email,
            password
        });
    }

    logout() {
        if (!isPlatformBrowser(this.platformId)) {
            return;
        }
        localStorage.removeItem('accessToken');
        this.showToastSuccess();
    }

    handleGoogleResponse(response: any): Observable<any> {
        const idToken = response.credential;
        console.log(idToken);
        return this.http.post<{
            token: string;
        }>('/api/auth/google', {idToken}).pipe(
            map(response => {
                if (response.token) {
                    localStorage.setItem('accessToken', response.token);
                }
                console.log(response);
                return response;
            })
        );
    }

    getUserTokenFromLocalStorage(): string | null {
        if (!isPlatformBrowser(this.platformId)) {
            return null;
        }
        return localStorage.getItem('accessToken');
    }
}
