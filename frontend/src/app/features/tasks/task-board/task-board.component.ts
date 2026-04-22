import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../../../core/services/task.service';
import { ToastService } from '../../../core/services/toast.service';
import { Task } from '../../../core/models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, TaskCardComponent, TaskFormComponent],
  template: `
    <div class="h-full flex flex-col animate-fade-in-up">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Task Board</h1>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Drag tasks between columns to update status</p>
        </div>
        <button (click)="openForm()" class="btn-primary shadow-primary-500/20 shadow-lg flex items-center gap-2 text-sm">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
           New Task
        </button>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex-1 flex gap-6 overflow-x-auto pb-4">
        <div *ngFor="let i of [1,2,3]" class="w-80 min-w-[320px] bg-gray-50/80 dark:bg-slate-800/80 rounded-2xl p-4 border border-gray-100 dark:border-slate-700">
          <div class="animate-pulse">
            <div class="h-5 bg-gray-200 dark:bg-slate-700 rounded w-24 mb-4"></div>
            <div class="space-y-3">
              <div class="h-28 bg-gray-200 dark:bg-slate-700 rounded-xl"></div>
              <div class="h-28 bg-gray-200 dark:bg-slate-700 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Board -->
      <div *ngIf="!loading" class="flex-1 flex gap-5 overflow-x-auto pb-4 kanban-scroll snap-x">
        <!-- Todo Column -->
        <div class="w-80 min-w-[320px] flex flex-col bg-gray-50/80 dark:bg-slate-800/60 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 snap-center transition-colors">
          <div class="flex items-center justify-between mb-4 px-1">
            <h3 class="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2 text-sm">
               <span class="w-2.5 h-2.5 rounded-full bg-gray-400"></span> To Do
               <span class="bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-400 text-xs py-0.5 px-2 rounded-full ml-1">{{ todoTasks.length }}</span>
            </h3>
            <button (click)="openForm('todo')" class="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 p-1 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button>
          </div>
          <div
            cdkDropList
            id="todo-list"
            [cdkDropListData]="todoTasks"
            [cdkDropListConnectedTo]="['inprogress-list', 'done-list']"
            (cdkDropListDropped)="onDrop($event, 'todo')"
            class="flex-1 overflow-y-auto kanban-scroll space-y-3 pb-2 pr-1 content-start min-h-[60px]"
          >
             <app-task-card *ngFor="let task of todoTasks" cdkDrag [cdkDragData]="task" [task]="task" (edit)="openForm(undefined, task)"></app-task-card>
             <div *ngIf="todoTasks.length === 0" class="border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl p-8 text-center transition-colors">
                <div class="empty-state-icon inline-block mb-2">
                  <svg class="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                </div>
                <p class="text-gray-400 dark:text-gray-500 text-xs">Drop tasks here</p>
             </div>
          </div>
        </div>

        <!-- In Progress Column -->
        <div class="w-80 min-w-[320px] flex flex-col bg-amber-50/40 dark:bg-amber-900/10 rounded-2xl p-4 border border-amber-100 dark:border-amber-900/20 snap-center transition-colors">
          <div class="flex items-center justify-between mb-4 px-1">
            <h3 class="font-semibold text-amber-700 dark:text-amber-500 flex items-center gap-2 text-sm">
               <span class="w-2.5 h-2.5 rounded-full bg-amber-400 dark:bg-amber-500"></span> In Progress
               <span class="bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs py-0.5 px-2 rounded-full ml-1">{{ inProgressTasks.length }}</span>
            </h3>
            <button (click)="openForm('in-progress')" class="text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 p-1 rounded-md hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button>
          </div>
          <div
            cdkDropList
            id="inprogress-list"
            [cdkDropListData]="inProgressTasks"
            [cdkDropListConnectedTo]="['todo-list', 'done-list']"
            (cdkDropListDropped)="onDrop($event, 'in-progress')"
            class="flex-1 overflow-y-auto kanban-scroll space-y-3 pb-2 pr-1 content-start min-h-[60px]"
          >
             <app-task-card *ngFor="let task of inProgressTasks" cdkDrag [cdkDragData]="task" [task]="task" (edit)="openForm(undefined, task)"></app-task-card>
             <div *ngIf="inProgressTasks.length === 0" class="border-2 border-dashed border-amber-200/50 dark:border-amber-500/20 rounded-xl p-8 text-center transition-colors">
                <div class="empty-state-icon inline-block mb-2">
                  <svg class="w-8 h-8 text-amber-300/60 dark:text-amber-600/40 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <p class="text-amber-400/70 dark:text-amber-600/50 text-xs">Drop tasks here</p>
             </div>
          </div>
        </div>

        <!-- Done Column -->
        <div class="w-80 min-w-[320px] flex flex-col bg-emerald-50/40 dark:bg-emerald-900/10 rounded-2xl p-4 border border-emerald-100 dark:border-emerald-900/20 snap-center transition-colors">
          <div class="flex items-center justify-between mb-4 px-1">
            <h3 class="font-semibold text-emerald-700 dark:text-emerald-500 flex items-center gap-2 text-sm">
               <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 dark:bg-emerald-500"></span> Done
               <span class="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs py-0.5 px-2 rounded-full ml-1">{{ doneTasks.length }}</span>
            </h3>
            <button (click)="openForm('done')" class="text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 p-1 rounded-md hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button>
          </div>
          <div
            cdkDropList
            id="done-list"
            [cdkDropListData]="doneTasks"
            [cdkDropListConnectedTo]="['todo-list', 'inprogress-list']"
            (cdkDropListDropped)="onDrop($event, 'done')"
            class="flex-1 overflow-y-auto kanban-scroll space-y-3 pb-2 pr-1 content-start min-h-[60px]"
          >
             <app-task-card *ngFor="let task of doneTasks" cdkDrag [cdkDragData]="task" [task]="task" (edit)="openForm(undefined, task)"></app-task-card>
             <div *ngIf="doneTasks.length === 0" class="border-2 border-dashed border-emerald-200/50 dark:border-emerald-500/20 rounded-xl p-8 text-center transition-colors">
                <div class="empty-state-icon inline-block mb-2">
                  <svg class="w-8 h-8 text-emerald-300/60 dark:text-emerald-600/40 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p class="text-emerald-400/70 dark:text-emerald-600/50 text-xs">Drop tasks here</p>
             </div>
          </div>
        </div>
      </div>
    </div>

    <app-task-form 
      *ngIf="showForm" 
      [task]="selectedTask" 
      [initialStatus]="formInitialStatus"
      (close)="closeForm()">
    </app-task-form>
  `
})
export class TaskBoardComponent implements OnInit {
  todoTasks: Task[] = [];
  inProgressTasks: Task[] = [];
  doneTasks: Task[] = [];
  loading = true;

  showForm = false;
  selectedTask?: Task;
  formInitialStatus: 'todo' | 'in-progress' | 'done' = 'todo';

  private sub?: Subscription;

  constructor(
    private taskService: TaskService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.taskService.fetchTasks().subscribe({
      next: () => this.loading = false,
      error: () => {
        this.loading = false;
        this.toastService.error('Failed to load tasks. Please try again.');
      }
    });

    this.sub = this.taskService.filteredTasks$.subscribe(tasks => {
      this.todoTasks = tasks.filter(t => t.status === 'todo');
      this.inProgressTasks = tasks.filter(t => t.status === 'in-progress');
      this.doneTasks = tasks.filter(t => t.status === 'done');
    });
  }

  openForm(status?: string, task?: Task) {
    this.selectedTask = task;
    this.formInitialStatus = (status || 'todo') as 'todo' | 'in-progress' | 'done';
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedTask = undefined;
  }

  onDrop(event: CdkDragDrop<Task[]>, newStatus: 'todo' | 'in-progress' | 'done') {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const task = event.previousContainer.data[event.previousIndex];
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // Update backend
      if (task._id) {
        this.taskService.updateTask(task._id, { status: newStatus }).subscribe({
          next: () => {
            const statusLabels: Record<string, string> = { 'todo': 'To Do', 'in-progress': 'In Progress', 'done': 'Done' };
            this.toastService.success(`Moved "${task.title}" to ${statusLabels[newStatus]}`);
          },
          error: () => this.toastService.error('Failed to update task status')
        });
      }
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
