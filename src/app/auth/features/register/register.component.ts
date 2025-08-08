import {Component, inject, OnInit, AfterViewInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../data-access/auth.store';
import { RegisterRequest } from '../../data-access/auth.service';

declare const google: any;

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit, AfterViewInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  registerForm: FormGroup = this.initRegisterForm();
  isSubmitting = false;

  private initRegisterForm(): FormGroup {
    return this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  ngOnInit(): void {
    this.initializeGoogleButton();
  }

  async ngAfterViewInit() {
    await this.initializeGoogleButton();
  }


  private async initializeGoogleButton(): Promise<void> {
    const waitForGoogle = () =>
        new Promise<void>((resolve) => {
          const check = () => {
            if (typeof google !== 'undefined' && google.accounts) {
              resolve();
            } else {
              setTimeout(check, 100);
            }
          };
          check();
        });

    await waitForGoogle();

    const buttonContainer = document.getElementById("google-button");
    if (!buttonContainer) return;

    google.accounts.id.initialize({
      client_id: '915298895069-6j3ucfqg8f12a3scntkf0ifhrkqdgss3.apps.googleusercontent.com',
      callback: this.handleCredentialResponse.bind(this),
    });

    google.accounts.id.renderButton(buttonContainer, {
      theme: "outline",
      size: "large"
    });

  }


  private passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    if (password?.value !== confirmPassword?.value) {
      confirmPassword?.setErrors({ passwordMismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isSubmitting = true;
      const { username, email, password } = this.registerForm.value;
      const registerRequest: RegisterRequest = { username, email, password };
      this.authStore.register(registerRequest);
    }
  }

  redirectToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  handleCredentialResponse(response: any) {
    this.authStore.googleLogin(response).subscribe({
      next: () => {
        console.log('Login successful');
        //this.router.navigate(['/home']);
        window.location.href = '/home';
      }
    });
  }
}