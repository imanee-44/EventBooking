import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = (window as any).API_URL || 'http://localhost:8000/api';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$: Observable<any> = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('summit_user');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth.php?action=login`, credentials).pipe(
      tap((res: any) => {
        if (res.success) {
          const user = {
            id: res.data.id,
            email: res.data.email,
            name: `${res.data.first_name} ${res.data.last_name}`,
            role: res.data.role
          };
          localStorage.setItem('summit_user', JSON.stringify(user));
          this.currentUserSubject.next(user);
        }
      }),
      catchError(err => {
        // Fallback for demo if server is down
        if (err.status === 0) {
           console.warn('Backend server not reachable. Using mock login for demo.');
           return this.mockLogin(credentials);
        }
        return throwError(() => err);
      })
    );
  }

  private mockLogin(credentials: any): Observable<any> {
    const mockUser = { id: 1, email: credentials.email, name: 'Demo User', role: 'user' };
    localStorage.setItem('summit_user', JSON.stringify(mockUser));
    this.currentUserSubject.next(mockUser);
    return of({ success: true, data: mockUser });
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth.php?action=register`, userData).pipe(
      map((res: any) => {
        if (res.success) return res;
        throw res;
      }),
      catchError(err => {
        if (err.status === 0) {
          console.warn('Backend server not reachable. Using mock register for demo.');
          return this.mockRegister(userData);
        }
        return throwError(() => err);
      })
    );
  }

  private mockRegister(userData: any): Observable<any> {
    const mockUser = { id: Date.now(), email: userData.email, name: `${userData.first_name} ${userData.last_name}`, role: 'user' };
    localStorage.setItem('summit_user', JSON.stringify(mockUser));
    this.currentUserSubject.next(mockUser);
    return of({ success: true, data: mockUser });
  }

  logout() {
    localStorage.removeItem('summit_user');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }
}
