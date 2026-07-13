import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import { TokenService } from '../../../core/services/token';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private tokenService = inject(TokenService);
  private router = inject(Router);

  loading = false;
  error = '';

  loginForm = this.fb.group({

    email: ['', [Validators.required, Validators.email]],

    password: ['', Validators.required]

  });

  login() {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;

    }

    this.loading = true;

    this.error = '';

    this.authService.login(this.loginForm.getRawValue() as any)
      .subscribe({

        next: (response) => {

          this.loading = false;

          this.tokenService.saveToken(response.data.token);

          this.router.navigate(['/dashboard']);

        },

        error: (err) => {

          this.loading = false;

          this.error = err.error?.message || 'Login Failed';

        }

      });

  }

}