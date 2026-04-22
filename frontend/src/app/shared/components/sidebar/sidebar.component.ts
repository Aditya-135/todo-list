import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="w-64 h-screen bg-slate-900 text-white flex flex-col justify-between">

      <!-- Top -->
      <div>
        <div class="p-4 text-xl font-bold">
          TaskFlow
        </div>

        <nav class="px-4 space-y-2">
          <a routerLink="/dashboard" class="block py-2 px-3 rounded hover:bg-slate-800">Dashboard</a>
          <a routerLink="/tasks" class="block py-2 px-3 rounded hover:bg-slate-800">Task Board</a>
          <a routerLink="/settings" class="block py-2 px-3 rounded hover:bg-slate-800">Settings</a>
        </nav>
      </div>

      <!-- Bottom Profile -->
      <div class="p-4 border-t border-slate-700 flex items-center gap-3">

        <div class="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
          {{ user?.name?.charAt(0) || 'U' }}
        </div>

        <div>
          <p class="text-sm font-semibold">{{ user?.name || 'User' }}</p>
          <p class="text-xs text-gray-400">Pro Plan</p>
        </div>

      </div>
    </div>
  `
})
export class SidebarComponent implements OnInit {

  user: any = {};

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.user$.subscribe(user => {
      this.user = user;
    });
  }
}