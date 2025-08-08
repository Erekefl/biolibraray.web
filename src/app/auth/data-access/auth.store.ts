import {inject} from '@angular/core';
import {Router} from '@angular/router';
import {patchState, signalStore, withMethods, withState} from '@ngrx/signals';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {catchError, finalize, of, pipe, switchMap, tap} from 'rxjs';
import {AuthService, LoginRequest, RegisterRequest} from './auth.service';

export interface AuthState {
  isAuthenticated: boolean;
  user: any;
  isLoading: boolean;
}

export const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  isLoading: false
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState<AuthState>(initialAuthState),
  withMethods(
    (store, authService = inject(AuthService), router = inject(Router)) => ({
      signIn: (username: string, password: string) => {
        patchState(store, { isLoading: true });
        return authService.login(username, password).pipe(
          tap(response => {
            localStorage.setItem('accessToken', response.token);
            patchState(store, {
              user: response.user,
              isAuthenticated: true,
              isLoading: false
            });
          }),
          finalize(() => {
            patchState(store, { isLoading: false });
          })
        );
      },
      register: rxMethod<RegisterRequest>(
        pipe(
          tap(() => patchState(store, { isLoading: true })),
          switchMap(request =>
            authService
              .register(request.username, request.email, request.password)
              .pipe(
                tap(() => {
                  router.navigate(['/auth/login']);
                }),
                catchError(error => {
                  console.error('Registration error:', error);
                  return of(null);
                }),
                finalize(() => {
                  patchState(store, { isLoading: false });
                })
              )
          )
        )
      ),
      logout: () => {
        authService.logout();
        patchState(store, {
          user: null,
          isAuthenticated: false
        });
        router.navigate(['/auth/login']);
      },
      loginSuccess: () => {
        patchState(store, {
          isAuthenticated: true
        });
      },
        googleLogin: (response: any) => {
            patchState(store, { isLoading: true });
            return authService.handleGoogleResponse(response).pipe(
                tap(response => {
                    localStorage.setItem('accessToken', response.token);
                    patchState(store, {
                        user: response.user,
                        isAuthenticated: true,
                        isLoading: false
                    });
                }),
                finalize(() => {
                    patchState(store, { isLoading: false });
                })
            );
        }
    })
  )
);
