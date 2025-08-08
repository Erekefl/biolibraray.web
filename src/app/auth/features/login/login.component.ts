import {AfterViewInit, Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthStore} from '../../data-access/auth.store';

declare const google: any;

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit {
    private readonly fb = inject(FormBuilder);
    private readonly router = inject(Router);
    public readonly authStore = inject(AuthStore);

    loginForm: FormGroup = this.initLoginForm();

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


    private initLoginForm(): FormGroup {
        return this.fb.group({
            username: ['', [Validators.required]],
            password: ['', [Validators.required]]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.authStore
                .signIn(this.loginForm.value.username, this.loginForm.value.password)
                .subscribe({
                    next: () => {
                        console.log('Login successful');
                        this.router.navigate(['/home']);
                    }
                });
        }
    }

    redirectToRegister(): void {
        this.router.navigate(['/auth/register']);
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
