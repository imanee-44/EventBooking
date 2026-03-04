import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-overlay" (click)="close()">
      <div class="modal-content glass" (click)="$event.stopPropagation()">
        <button class="close-btn" (click)="close()">&times;</button>
        
        <div class="tabs">
          <button [class.active]="mode === 'login'" (click)="mode = 'login'">Login</button>
          <button [class.active]="mode === 'register'" (click)="mode = 'register'">Register</button>
        </div>

        <form (ngSubmit)="onSubmit()" class="auth-form">
          <div *ngIf="mode === 'register'" class="form-row">
            <div class="form-group">
              <label>First Name</label>
              <input type="text" [(ngModel)]="form.first_name" name="first_name" required>
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input type="text" [(ngModel)]="form.last_name" name="last_name" required>
            </div>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="form.email" name="email" required>
          </div>

          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="form.password" name="password" required>
          </div>

          <div *ngIf="error" class="error-msg">{{error}}</div>

          <button type="submit" class="btn btn-primary btn-full mt-2" [disabled]="loading">
            {{ loading ? 'Processing...' : (mode === 'login' ? 'Sign In' : 'Create Account') }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(8px);
      z-index: 2000;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .modal-content {
      width: 90%;
      max-width: 450px;
      padding: 3rem;
      border-radius: var(--radius-xl);
      position: relative;
    }

    .close-btn {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      background: none;
      border: none;
      color: var(--text-muted);
      font-size: 2rem;
      cursor: pointer;
    }

    .tabs {
      display: flex;
      gap: 2rem;
      margin-bottom: 3rem;
      border-bottom: 1px solid var(--border-color);
    }

    .tabs button {
      background: none;
      border: none;
      color: var(--text-muted);
      font-size: 1.2rem;
      font-weight: 700;
      padding-bottom: 1rem;
      cursor: pointer;
      position: relative;
    }

    .tabs button.active {
      color: var(--text-primary);
    }

    .tabs button.active::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--accent);
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    label {
      font-size: 0.85rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    input {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-color);
      padding: 0.8rem 1.2rem;
      border-radius: var(--radius-md);
      color: white;
      outline: none;
      width: 100%;
    }

    input:focus {
      border-color: var(--accent);
    }

    .error-msg {
      color: #ef4444;
      font-size: 0.85rem;
      background: rgba(239, 68, 68, 0.1);
      padding: 0.75rem;
      border-radius: var(--radius-md);
    }

    .mt-2 { margin-top: 1rem; }
    .btn-full { width: 100%; justify-content: center; }

    @media (max-width: 576px) {
      .modal-content { padding: 2rem; }
    }
  `]
})
export class AuthModalComponent implements OnInit {
  @Input() initialMode: 'login' | 'register' = 'login';
  @Output() onClose = new EventEmitter<void>();
  
  mode: 'login' | 'register' = 'login';
  loading = false;
  error = '';
  
  form = {
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.mode = this.initialMode;
  }

  close() {
    this.onClose.emit();
  }

  onSubmit() {
    this.loading = true;
    this.error = '';

    const obs = this.mode === 'login' 
      ? this.authService.login(this.form)
      : this.authService.register(this.form);

    obs.subscribe({
      next: (res: any) => {
        this.loading = false;
        if (res.success) {
          this.close();
          this.router.navigate(['/dashboard']);
        } else {
          this.error = res.message || 'Operation failed';
        }
      },
      error: (err: any) => {
        this.loading = false;
        this.error = err.error?.message || 'Connection error. Please try again.';
      }
    });
  }
}
