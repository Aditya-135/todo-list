import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group relative hover:border-primary-300 dark:hover:border-primary-500 active:shadow-lg active:scale-[1.02]"
    >
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-semibold text-gray-800 dark:text-white line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-sm">{{ task.title }}</h3>
        
        <button class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 p-1 opacity-0 group-hover:opacity-100 transition-all hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md" (click)="edit.emit(task); $event.stopPropagation()">
           <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
        </button>
      </div>
      
      <p class="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2 min-h-[32px] leading-relaxed">{{ task.description || 'No description provided' }}</p>
      
      <div class="flex items-center justify-between mt-auto">
        <span class="text-xs font-semibold px-2 py-0.5 rounded-md" [ngClass]="{
          'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400': task.priority === 'high',
          'bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400': task.priority === 'medium',
          'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400': task.priority === 'low'
        }">{{ task.priority | titlecase }}</span>
        
        <div class="flex items-center text-xs text-gray-400 dark:text-gray-500" *ngIf="task.dueDate">
          <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          {{ task.dueDate | date:'MMM d' }}
        </div>
      </div>
    </div>
  `
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() edit = new EventEmitter<Task>();
}
