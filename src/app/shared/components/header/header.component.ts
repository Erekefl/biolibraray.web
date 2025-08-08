import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../../../auth/data-access/auth.store';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  readonly authStore = inject(AuthStore);
  public readonly router = inject(Router);

  redirectToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  redirectToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  logout(): void {
    this.authStore.logout();
  }
}
