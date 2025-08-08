import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { AuthService } from './auth/data-access/auth.service';
import { AuthStore } from './auth/data-access/auth.store';
import { HeaderModule } from './shared/components/header/header.module';
import { SidebarModule } from './shared/components/sidebar/sidebar.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastModule, HeaderModule, SidebarModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'ozimiz-math';
  readonly authStore = inject(AuthStore);
  sidebarVisible = true;
  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.checkIsUserAuthenticatedInLocalStorage();
  }

  private checkIsUserAuthenticatedInLocalStorage(): void {
    const userToken = this.authService.getUserTokenFromLocalStorage();
    if (!userToken) {
      this.authStore.logout();
    } else {
      this.authStore.loginSuccess();
    }
  }
}