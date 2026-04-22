import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">

      <div class="w-full max-w-md p-8 bg-white dark:bg-slate-900 rounded-xl shadow">

        <h2 class="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white">
          Create Account
        </h2>

        <input [(ngModel)]="name" placeholder="Name"
          class="w-full mb-3 p-2 border rounded dark:bg-slate-800" />

        <input [(ngModel)]="email" placeholder="Email"
          class="w-full mb-3 p-2 border rounded dark:bg-slate-800" />

        <input [(ngModel)]="password" type="password" placeholder="Password"
          class="w-full mb-3 p-2 border rounded dark:bg-slate-800" />

        <button (click)="register()"
          class="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>

      </div>
    </div>
  `
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    this.http.post('http://localhost:5000/api/auth/register', {
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        alert('Registered successfully');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error.message);
      }
    });
  }
}