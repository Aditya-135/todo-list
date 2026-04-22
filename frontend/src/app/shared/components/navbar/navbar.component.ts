import { Component, EventEmitter, HostListener, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { TaskService } from '../../../core/services/task.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <header class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-slate-800/60 flex items-center justify-between px-4 md:px-6 py-2.5">

      <div class="flex items-center flex-1 gap-3">
        <button (click)="toggleMobileMenu.emit()" class="md:hidden p-2">
          ☰
        </button>
      </div>

      <div class="flex items-center gap-2">

        <!-- USER -->
        <div class="relative" id="profile-dropdown">
          <button (click)="toggleProfile($event)" class="flex items-center gap-2">

            <!-- Avatar -->
            <div class="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              {{ user?.name?.charAt(0) }}
            </div>

            <!-- Name -->
            <div class="hidden md:block text-left">
              <p class="text-xs font-medium text-gray-900 dark:text-white">
                {{ user?.name }}
              </p>
              <p class="text-[10px] text-gray-500 dark:text-gray-400">
                {{ user?.email }}
              </p>
            </div>

          </button>

          <!-- Dropdown -->
          <div *ngIf="showProfile" class="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow">

            <div class="px-4 py-3 border-b">
              <p class="text-sm font-semibold text-gray-900 dark:text-white">
                {{ user?.name }}
              </p>
              <p class="text-xs text-gray-500">
                {{ user?.email }}
              </p>
            </div>

            <div class="py-2">
              <a routerLink="/settings" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700">
                Settings
              </a>
            </div>

            <div class="border-t py-2">
              <button (click)="logout()" class="w-full text-left px-4 py-2 text-red-500 hover:bg-red-100">
                Logout
              </button>
            </div>

          </div>
        </div>

      </div>
    </header>
  `
})
export class NavbarComponent implements OnInit {

  @Output() toggleMobileMenu = new EventEmitter<void>();

  showProfile = false;
  user: any = {};
  searchQuery = '';

  private searchSubject = new Subject<string>();

  constructor(
    private authService: AuthService,
    private taskService: TaskService
  ) {}

  ngOnInit() {
  this.authService.user$.subscribe(user => {
    this.user = user;
  });
}

  loadUser() {
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
  }

  toggleProfile(event: MouseEvent) {
    event.stopPropagation();
    this.showProfile = !this.showProfile;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.authService.logout();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('#profile-dropdown')) {
      this.showProfile = false;
    }
  }
}