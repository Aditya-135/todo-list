import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    SidebarComponent,
    ToastComponent
  ],
  template: `
    <!-- 🔴 AUTHENTICATED LAYOUT -->
    <div *ngIf="isLoggedIn"
         class="flex h-screen bg-gray-50 dark:bg-slate-950 overflow-hidden relative transition-colors duration-300">

      <!-- Mobile overlay -->
      <div *ngIf="showMobileSidebar"
           class="fixed inset-0 bg-black/50 z-30 md:hidden"
           (click)="showMobileSidebar = false">
      </div>

      <!-- Sidebar -->
      <app-sidebar
        class="z-40"
        [ngClass]="{
          'fixed inset-y-0 left-0 w-64 bg-slate-900': showMobileSidebar,
          'hidden md:block w-64': !showMobileSidebar
        }">
      </app-sidebar>

      <!-- Main -->
      <div class="flex flex-col flex-1 overflow-hidden">

        <!-- Navbar -->
        <app-navbar
          class="z-20"
          (toggleMobileMenu)="showMobileSidebar = !showMobileSidebar">
        </app-navbar>

        <!-- Content -->
        <main class="flex-1 overflow-y-auto p-4 md:p-8">
          <router-outlet></router-outlet>
        </main>

      </div>
    </div>

    <!-- 🔵 PUBLIC (LOGIN PAGE ONLY) -->
    <div *ngIf="!isLoggedIn" class="h-screen w-full">
      <router-outlet></router-outlet>
    </div>

    <!-- Toast -->
    <app-toast></app-toast>
  `,
})
export class AppComponent implements OnInit {

  isLoggedIn = false;
  showMobileSidebar = false;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.isLoggedIn$.subscribe((status: boolean) => {
      this.isLoggedIn = status;
    });
  }
}