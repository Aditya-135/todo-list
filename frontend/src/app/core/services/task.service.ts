import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private API_URL = 'http://localhost:5000/api/tasks';

  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();
  filteredTasks$ = this.tasks$;

  constructor(private http: HttpClient) {}

  // 🔥 GET TOKEN HEADER
  private getHeaders() {
    const token = localStorage.getItem('token');

    console.log("TOKEN FROM STORAGE:", token); // 🔥 DEBUG

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // ✅ FETCH TASKS
  fetchTasks() {
    return this.http.get<Task[]>(this.API_URL, this.getHeaders())
      .pipe(
        tap(tasks => this.tasksSubject.next(tasks))
      );
  }

  // ✅ CREATE TASK
  createTask(task: any) {
    return this.http.post<Task>(this.API_URL, task, this.getHeaders())
      .pipe(
        tap(newTask => {
          const current = this.tasksSubject.value;
          this.tasksSubject.next([newTask, ...current]);
        })
      );
  }

  // ✅ UPDATE TASK
  updateTask(id: string, updates: any) {
    return this.http.put<Task>(`${this.API_URL}/${id}`, updates, this.getHeaders())
      .pipe(
        tap(updated => {
          const updatedTasks = this.tasksSubject.value.map(t =>
            t._id === id ? updated : t
          );
          this.tasksSubject.next(updatedTasks);
        })
      );
  }

  // ✅ DELETE TASK
  deleteTask(id: string) {
    return this.http.delete(`${this.API_URL}/${id}`, this.getHeaders())
      .pipe(
        tap(() => {
          const filtered = this.tasksSubject.value.filter(t => t._id !== id);
          this.tasksSubject.next(filtered);
        })
      );
  }
}