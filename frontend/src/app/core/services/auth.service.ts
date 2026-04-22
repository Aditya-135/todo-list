import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API_URL = 'http://localhost:5000/api/auth';

  private userSubject = new BehaviorSubject<any>(this.getStoredUser());
  user$ = this.userSubject.asObservable();

  private isLoggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  // ✅ LOGIN
  login(email: string, password: string) {
    return this.http.post<any>(`${this.API_URL}/login`, { email, password })
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));

          this.userSubject.next(res.user);
          this.isLoggedInSubject.next(true);

          this.router.navigate(['/dashboard']);
        })
      );
  }

  // ✅ LOGOUT
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    this.userSubject.next(null);
    this.isLoggedInSubject.next(false);

    this.router.navigate(['/login']);
  }

  // ✅ GET TOKEN
  getToken() {
    return localStorage.getItem('token');
  }

  // ✅ SAFE USER LOAD
  getStoredUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ✅ UPDATE LOCAL USER
  updateUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    this.userSubject.next(user);
  }

  // ✅ UPDATE SERVER USER
  updateUserToServer(user: any) {
    return this.http.put(
      'http://localhost:5000/api/user/update',
      user
    );
  }

  // ✅ AUTH CHECK
  get isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}