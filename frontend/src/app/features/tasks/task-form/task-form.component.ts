import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" (click)="close.emit()">
      <div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden transform transition-all animate-scale-up border border-transparent dark:border-slate-700" (click)="$event.stopPropagation()">
        
        <div class="px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center bg-gray-50/50 dark:bg-slate-800/80">
          <h2 class="text-lg font-bold text-gray-800 dark:text-white">{{ task ? 'Edit Task' : 'Create New Task' }}</h2>
          <button (click)="close.emit()" class="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 p-2 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Task Title <span class="text-red-500">*</span></label>
              <input type="text" formControlName="title" class="input-field dark:bg-slate-900 dark:border-slate-600 dark:text-white" placeholder="e.g. Design Landing Page" [ngClass]="{'border-red-300 dark:border-red-500 ring-1 ring-red-100 dark:ring-red-900/30': submitted && f['title'].errors}">
              <p *ngIf="submitted && f['title'].errors" class="mt-1 text-xs text-red-500 dark:text-red-400">Title is required</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea formControlName="description" rows="3" class="input-field max-h-32 dark:bg-slate-900 dark:border-slate-600 dark:text-white" placeholder="Add more details about this task..."></textarea>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                <select formControlName="status" class="input-field cursor-pointer dark:bg-slate-900 dark:border-slate-600 dark:text-white">
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
                <select formControlName="priority" class="input-field cursor-pointer dark:bg-slate-900 dark:border-slate-600 dark:text-white">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
              <input type="date" formControlName="dueDate" class="input-field w-full dark:bg-slate-900 dark:border-slate-600 dark:text-white dark:[color-scheme:dark]">
            </div>
          </div>

          <!-- Error Message -->
          <div *ngIf="apiError" class="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p class="text-sm text-red-600 dark:text-red-400 font-medium">{{ apiError }}</p>
          </div>

          <div class="mt-6 flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-700">
             <div>
                <button type="button" *ngIf="task && task._id" (click)="onDelete()" class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/30 px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5">
                   <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                   Delete
                </button>
             </div>
             <div class="flex space-x-3">
               <button type="button" class="btn-secondary dark:bg-slate-700 dark:text-gray-200 dark:border-slate-600 dark:hover:bg-slate-600 text-sm" (click)="close.emit()">Cancel</button>
               <button type="submit" class="btn-primary flex items-center gap-2 text-sm" [disabled]="loading">
                 <span *ngIf="loading" class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                 {{ task ? 'Save Changes' : 'Create Task' }}
               </button>
             </div>
          </div>
        </form>
      </div>
    </div>
  `
})
export class TaskFormComponent implements OnInit {
  @Input() task?: Task;
  @Input() initialStatus: 'todo'|'in-progress'|'done' = 'todo';
  @Output() close = new EventEmitter<void>();
  
  form!: FormGroup;
  submitted = false;
  loading = false;
  apiError = '';

  constructor(
    private fb: FormBuilder, 
    private taskService: TaskService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      title: [this.task?.title || '', Validators.required],
      description: [this.task?.description || ''],
      status: [this.task?.status || this.initialStatus],
      priority: [this.task?.priority || 'medium'],
      dueDate: [this.task?.dueDate ? new Date(this.task.dueDate).toISOString().split('T')[0] : '']
    });
  }

  get f() { return this.form.controls; }

  onSubmit() {
    this.submitted = true;
    this.apiError = '';
    if (this.form.invalid) return;

    this.loading = true;
    const taskData = this.form.value;

    if (this.task?._id) {
      this.taskService.updateTask(this.task._id, taskData).subscribe({
        next: () => {
          this.toastService.success('Task updated successfully');
          this.close.emit();
        },
        error: (err) => {
          this.apiError = err?.error?.message || 'Failed to update task';
          this.toastService.error(this.apiError);
          this.loading = false;
        }
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          this.toastService.success('Task created successfully');
          this.close.emit();
        },
        error: (err) => {
          this.apiError = err?.error?.message || 'Failed to create task';
          this.toastService.error(this.apiError);
          this.loading = false;
        }
      });
    }
  }

  onDelete() {
    if (this.task?._id && confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(this.task._id).subscribe({
        next: () => {
          this.toastService.success('Task deleted');
          this.close.emit();
        },
        error: () => this.toastService.error('Failed to delete task')
      });
    }
  }
}
