import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="animate-fade-in-up max-w-6xl">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Welcome back, User</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-1 text-sm">Here's an overview of your tasks and progress.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <!-- Total -->
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-gray-100/80 dark:border-slate-700/50 hover:shadow-lg hover:shadow-gray-100/50 dark:hover:shadow-none transition-all duration-300 group">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            </div>
            <span class="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full" *ngIf="!loading">Active</span>
          </div>
          <div *ngIf="loading" class="space-y-2">
            <div class="h-7 w-10 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
            <div class="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
          </div>
          <div *ngIf="!loading" class="animate-counter">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ totalTasks }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Total Tasks</p>
          </div>
        </div>

        <!-- To Do -->
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-gray-100/80 dark:border-slate-700/50 hover:shadow-lg hover:shadow-gray-100/50 dark:hover:shadow-none transition-all duration-300 group">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
            </div>
          </div>
          <div *ngIf="loading" class="space-y-2">
            <div class="h-7 w-10 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
            <div class="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
          </div>
          <div *ngIf="!loading" class="animate-counter">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ todoCount }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">To Do</p>
          </div>
        </div>

        <!-- In Progress -->
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-gray-100/80 dark:border-slate-700/50 hover:shadow-lg hover:shadow-gray-100/50 dark:hover:shadow-none transition-all duration-300 group">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
          </div>
          <div *ngIf="loading" class="space-y-2">
            <div class="h-7 w-10 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
            <div class="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
          </div>
          <div *ngIf="!loading" class="animate-counter">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ inProgressCount }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">In Progress</p>
          </div>
        </div>

        <!-- Completed -->
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-gray-100/80 dark:border-slate-700/50 hover:shadow-lg hover:shadow-gray-100/50 dark:hover:shadow-none transition-all duration-300 group">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
          </div>
          <div *ngIf="loading" class="space-y-2">
            <div class="h-7 w-10 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
            <div class="h-3 w-20 bg-gray-100 dark:bg-slate-700 rounded animate-pulse"></div>
          </div>
          <div *ngIf="!loading" class="animate-counter">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ completedTasks }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Completed</p>
          </div>
        </div>
      </div>

      <!-- Progress + Quick Actions Row -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        <!-- Progress Card -->
        <div class="lg:col-span-2 bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-gray-100/80 dark:border-slate-700/50">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h2 class="text-sm font-semibold text-gray-900 dark:text-white">Overall Progress</h2>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{{ completedTasks }} of {{ totalTasks }} tasks completed</p>
            </div>
            <span class="text-2xl font-bold text-primary-600 dark:text-primary-400" *ngIf="!loading">{{ completionPercent }}%</span>
          </div>
          <div class="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
            <div class="bg-gradient-to-r from-primary-500 via-primary-400 to-emerald-400 h-3 rounded-full transition-all duration-1000 ease-out relative" [style.width.%]="loading ? 0 : completionPercent">
              <div class="absolute inset-0 bg-white/20 shimmer rounded-full"></div>
            </div>
          </div>
          
          <!-- Mini breakdown -->
          <div class="flex gap-6 mt-5 pt-4 border-t border-gray-50 dark:border-slate-700/50" *ngIf="!loading">
            <div class="flex items-center gap-2 text-xs">
              <span class="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></span>
              <span class="text-gray-500 dark:text-gray-400">To Do: {{ todoCount }}</span>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <span class="w-2 h-2 rounded-full bg-amber-400"></span>
              <span class="text-gray-500 dark:text-gray-400">In Progress: {{ inProgressCount }}</span>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span class="text-gray-500 dark:text-gray-400">Done: {{ completedTasks }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-gray-100/80 dark:border-slate-700/50">
          <h2 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
          <div class="space-y-2.5">
            <a routerLink="/tasks" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/15 hover:text-primary-600 dark:hover:text-primary-400 transition-all group">
              <div class="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 transition-colors">
                <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              </div>
              Create New Task
            </a>
            <a routerLink="/tasks" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-900/15 hover:text-amber-600 dark:hover:text-amber-400 transition-all group">
              <div class="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center group-hover:bg-amber-100 dark:group-hover:bg-amber-900/30 transition-colors">
                <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
              </div>
              View Task Board
            </a>
            <a routerLink="/settings" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-700/40 hover:text-slate-700 dark:hover:text-slate-200 transition-all group">
              <div class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-slate-700/50 flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-slate-700 transition-colors">
                <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              App Settings
            </a>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-100/80 dark:border-slate-700/50 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-100 dark:border-slate-700/50 flex justify-between items-center">
          <h2 class="text-sm font-semibold text-gray-900 dark:text-white">Recent Tasks</h2>
          <a routerLink="/tasks" class="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center gap-1">
            View board
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>
        </div>

        <!-- Loading Skeleton -->
        <div *ngIf="loading" class="p-5 space-y-3">
          <div *ngFor="let i of [1,2,3]" class="flex items-center gap-4 animate-pulse">
            <div class="w-2.5 h-2.5 rounded-full bg-gray-200 dark:bg-slate-700"></div>
            <div class="flex-1 space-y-1.5">
              <div class="h-3.5 bg-gray-100 dark:bg-slate-700 rounded w-2/5"></div>
              <div class="h-2.5 bg-gray-100 dark:bg-slate-700 rounded w-3/5"></div>
            </div>
            <div class="h-5 bg-gray-100 dark:bg-slate-700 rounded-full w-14"></div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!loading && recentTasks.length === 0" class="py-16 text-center">
          <div class="empty-state-icon inline-block mb-3">
            <svg class="w-14 h-14 text-gray-200 dark:text-gray-700 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
          </div>
          <h3 class="text-gray-900 dark:text-white font-semibold text-sm mb-1">No tasks yet</h3>
          <p class="text-gray-500 dark:text-gray-400 text-xs mb-4">Create your first task to get started.</p>
          <a routerLink="/tasks" class="btn-primary inline-flex items-center gap-2 text-xs">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
            Go to Task Board
          </a>
        </div>
        
        <!-- Task List -->
        <div *ngIf="!loading && recentTasks.length > 0">
          <div *ngFor="let task of recentTasks; let last = last" 
            class="flex items-center justify-between px-6 py-3 hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
            [class.border-b]="!last"
            [class.border-gray-50]="!last"
            [ngClass]="{ 'dark:border-slate-700/30': !last }"
          >
            <div class="flex items-center gap-3 min-w-0 flex-1">
              <div class="w-2 h-2 rounded-full flex-shrink-0" [ngClass]="{
                'bg-emerald-400': task.status === 'done',
                'bg-amber-400': task.status === 'in-progress',
                'bg-gray-300 dark:bg-gray-600': task.status === 'todo'
              }"></div>
              <div class="min-w-0 flex-1">
                <p class="font-medium text-gray-900 dark:text-white text-sm truncate" [class.line-through]="task.status === 'done'" [class.opacity-50]="task.status === 'done'">{{ task.title }}</p>
                <p class="text-xs text-gray-400 dark:text-gray-500 truncate" *ngIf="task.description">{{ task.description | slice:0:50 }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 flex-shrink-0 ml-3">
              <span class="text-xs font-medium px-2 py-0.5 rounded-md whitespace-nowrap" [ngClass]="{
                'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400': task.priority === 'high',
                'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400': task.priority === 'medium',
                'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400': task.priority === 'low'
              }">{{ task.priority | titlecase }}</span>
              <span class="text-xs font-medium px-2 py-0.5 rounded-md whitespace-nowrap" [ngClass]="{
                'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400': task.status === 'done',
                'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400': task.status === 'in-progress',
                'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400': task.status === 'todo'
              }">{{ task.status === 'in-progress' ? 'In Progress' : (task.status | titlecase) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit, OnDestroy {
  totalTasks = 0;
  completedTasks = 0;
  todoCount = 0;
  inProgressCount = 0;
  completionPercent = 0;
  recentTasks: Task[] = [];
  loading = true;
  private sub?: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.fetchTasks().subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
    
    this.sub = this.taskService.tasks$.subscribe((tasks: Task[]) => {
      this.totalTasks = tasks.length;
      this.completedTasks = tasks.filter(t => t.status === 'done').length;
      this.todoCount = tasks.filter(t => t.status === 'todo').length;
      this.inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
      this.completionPercent = this.totalTasks > 0 ? Math.round((this.completedTasks / this.totalTasks) * 100) : 0;
      this.recentTasks = tasks.slice(0, 5);
    });
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }
}

