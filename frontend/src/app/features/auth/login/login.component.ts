import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 transition-colors duration-300">
      
      <div class="w-full max-w-md p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg">

        <!-- Title -->
        <div class="mb-6 text-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Welcome back</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Sign in to your account
          </p>
        </div>

        <!-- Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">

          <!-- Error -->
          <div *ngIf="error"
               class="bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 p-2 rounded text-sm text-center">
            {{ error }}
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input 
              type="email" 
              formControlName="email"
              placeholder="Enter your email"
              class="w-full px-3 py-2 rounded-lg border 
                     text-gray-900 dark:text-white 
                     bg-white dark:bg-slate-800 
                     border-gray-300 dark:border-slate-600 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input 
              type="password" 
              formControlName="password"
              placeholder="Enter your password"
              class="w-full px-3 py-2 rounded-lg border 
                     text-gray-900 dark:text-white 
                     bg-white dark:bg-slate-800 
                     border-gray-300 dark:border-slate-600 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- Button -->
          <button 
            type="submit" 
            [disabled]="loading || loginForm.invalid"
            class="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition disabled:opacity-50"
          >
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>

          <!-- Register Link -->
          <p class="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
            Don't have an account? 
            <a routerLink="/register" class="text-blue-500 hover:underline">
              Register
            </a>
          </p>

        </form>
      </div>
    </div>
  `
})
export class LoginComponent {

  loginForm: FormGroup;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.error = '';

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Login failed';
        this.loading = false;
      }
    });
  }
}