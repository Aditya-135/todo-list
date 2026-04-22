import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../core/services/theme.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto p-6">

      <h1 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Profile Settings
      </h1>

      <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow">

        <!-- Avatar -->
        <div class="flex items-center gap-4 mb-6">
          <div class="h-16 w-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
            {{ user.name?.charAt(0) }}
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              {{ user.name }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ user.email }}
            </p>
          </div>
        </div>

        <!-- Name -->
        <div class="mb-4">
          <label class="text-sm text-gray-700 dark:text-gray-300">Name</label>
          <input [(ngModel)]="user.name"
            class="w-full px-3 py-2 border rounded 
            text-gray-900 dark:text-white 
            bg-white dark:bg-slate-900 
            border-gray-300 dark:border-slate-600" />
        </div>

        <!-- Email -->
        <div class="mb-4">
          <label class="text-sm text-gray-700 dark:text-gray-300">Email</label>
          <input [(ngModel)]="user.email"
            class="w-full px-3 py-2 border rounded 
            text-gray-900 dark:text-white 
            bg-white dark:bg-slate-900 
            border-gray-300 dark:border-slate-600" />
        </div>

        <!-- Save -->
        <button (click)="saveProfile()"
          [disabled]="loading"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
          {{ loading ? 'Saving...' : 'Save Changes' }}
        </button>

      </div>

      <!-- Theme -->
      <div class="mt-6">
        <button (click)="toggleTheme()"
          class="px-4 py-2 bg-gray-300 dark:bg-slate-700 text-black dark:text-white rounded">
          Toggle Dark Mode
        </button>
      </div>

    </div>
  `
})
export class SettingsComponent implements OnInit {

  user: any = {};
  loading = false;

  constructor(
    public themeService: ThemeService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // ✅ Subscribe to live user data
    this.authService.user$.subscribe(user => {
      if (user) {
        this.user = { ...user }; // clone to avoid direct mutation
      }
    });
  }

  saveProfile() {
    this.loading = true;

    this.authService.updateUserToServer(this.user).subscribe({
      next: (updatedUser: any) => {
        // ✅ Update global state
        this.authService.updateUser(updatedUser);

        this.loading = false;
        alert('Profile updated successfully');
      },
      error: () => {
        this.loading = false;
        alert('Update failed');
      }
    });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}