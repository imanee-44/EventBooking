import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthModalComponent } from '../auth-modal/auth-modal.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, AuthModalComponent],
  template: `
    <header [class.scrolled]="isScrolled" class="header">
      <div class="container header-content">
        <a routerLink="/" class="logo">
          <div class="logo-icon">
            <div class="peak-layer layer-1"></div>
            <div class="peak-layer layer-2"></div>
            <div class="peak-layer layer-3"></div>
            <span class="sigma-symbol">Σ</span>
          </div>
          <span class="logo-text">SUM<span class="accent-text">MIT</span></span>
        </a>

        <nav class="nav-links" [class.mobile-active]="isMobileMenuOpen">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="isMobileMenuOpen = false">Home</a>
          <a routerLink="/events" routerLinkActive="active" (click)="isMobileMenuOpen = false">Explore</a>
          <a *ngIf="currentUser" routerLink="/dashboard" routerLinkActive="active" (click)="isMobileMenuOpen = false">Personal Space</a>
          <a href="#" (click)="isMobileMenuOpen = false">About</a>
          
          <!-- Mobile Only Actions -->
          <div class="mobile-only-actions">
            <ng-container *ngIf="!currentUser; else mobileLogout">
              <button class="btn btn-outline" (click)="openAuth('login'); isMobileMenuOpen = false">Log In</button>
              <button class="btn btn-primary" (click)="openAuth('register'); isMobileMenuOpen = false">Join</button>
            </ng-container>
            <ng-template #mobileLogout>
              <span class="user-greeting">Hi, {{currentUser.name}}</span>
              <button class="btn btn-outline" (click)="logout(); isMobileMenuOpen = false">Log Out</button>
            </ng-template>
          </div>
        </nav>

        <div class="header-actions">
          <ng-container *ngIf="!currentUser; else userMenu">
            <button class="btn btn-outline btn-compact" (click)="openAuth('login')">Log In</button>
            <button class="btn btn-primary btn-compact" (click)="openAuth('register')">Join</button>
          </ng-container>
          
          <ng-template #userMenu>
            <div class="user-profile">
               <span class="user-name">{{currentUser.name}}</span>
               <button class="btn-logout" (click)="logout()">Sign Out</button>
            </div>
          </ng-template>
          
          <button class="menu-toggle" (click)="toggleMenu()">
            <span [class.active]="isMobileMenuOpen"></span>
          </button>
        </div>
      </div>
    </header>

    <app-auth-modal *ngIf="showAuthModal" [initialMode]="authMode" (onClose)="showAuthModal = false"></app-auth-modal>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      padding: 1.5rem 0;
      transition: var(--transition-smooth);
    }

    .header.scrolled {
      padding: 1rem 0;
      background: rgba(5, 5, 5, 0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-color);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      text-decoration: none;
      font-size: 1.5rem;
      letter-spacing: 0.2rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      position: relative;
      z-index: 1001;
    }

    .logo-icon {
      position: relative;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .peak-layer {
      position: absolute;
      bottom: 5px;
      width: 0;
      height: 0;
      border-left: 15px solid transparent;
      border-right: 15px solid transparent;
      border-bottom: 25px solid var(--accent);
      filter: blur(0.5px);
      transition: var(--transition-smooth);
    }

    .layer-1 { opacity: 0.1; transform: scale(1.4) translateY(4px); border-bottom-color: var(--text-muted); }
    .layer-2 { opacity: 0.4; transform: scale(1.1) translateX(-4px); border-bottom-color: var(--accent-muted); }
    .layer-3 { opacity: 1; transform: scale(0.8) translateX(4px); border-bottom-color: var(--accent); }

    .sigma-symbol {
      position: absolute;
      font-size: 1rem;
      font-weight: 900;
      color: white;
      text-shadow: 0 0 10px rgba(0,0,0,0.5);
      top: 55%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
    }

    .logo:hover .peak-layer {
      transform: scale(1.1) translateY(-2px);
      filter: brightness(1.2) drop-shadow(0 0 8px var(--accent));
    }

    .logo-text {
      color: var(--text-primary);
      font-weight: 800;
      background: linear-gradient(to right, #fff, var(--text-secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .accent-text {
      color: var(--accent);
      -webkit-text-fill-color: var(--accent);
    }

    .nav-links {
      display: flex;
      gap: 3rem;
    }

    .nav-links a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: var(--transition-smooth);
    }

    .nav-links a:hover, .nav-links a.active {
      color: var(--text-primary);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .btn-compact {
      padding: 0.6rem 1.5rem;
      font-size: 0.85rem;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .user-name {
      font-weight: 600;
      font-size: 0.9rem;
    }

    .btn-logout {
      background: none;
      border: none;
      color: var(--accent);
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      text-transform: uppercase;
    }

    .menu-toggle {
      display: none;
      background: none;
      border: none;
      width: 30px;
      height: 24px;
      position: relative;
      cursor: pointer;
      z-index: 1001;
    }

    .menu-toggle span, .menu-toggle span::before, .menu-toggle span::after {
      display: block;
      width: 100%;
      height: 2px;
      background: var(--text-primary);
      position: absolute;
      transition: var(--transition-smooth);
    }

    .menu-toggle span { top: 11px; }
    .menu-toggle span::before { content: ''; top: -8px; }
    .menu-toggle span::after { content: ''; top: 8px; }

    .menu-toggle span.active { background: transparent; }
    .menu-toggle span.active::before { transform: rotate(45deg); top: 0; }
    .menu-toggle span.active::after { transform: rotate(-45deg); top: 0; }

    .mobile-only-actions {
      display: none;
      flex-direction: column;
      gap: 1rem;
      width: 100%;
      padding: 0 2rem;
      margin-top: 2rem;
    }

    .user-greeting {
      display: block;
      text-align: center;
      font-size: 1.2rem;
      color: var(--text-muted);
      margin-bottom: 1rem;
    }

    @media (max-width: 991px) {
      .menu-toggle {
        display: block;
      }

      .nav-links {
        position: fixed;
        top: 0;
        right: -100%;
        width: 100%;
        height: 100vh;
        background: var(--bg-primary);
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        transition: var(--transition-smooth);
        z-index: 1000;
      }

      .nav-links.mobile-active {
        right: 0;
      }

      .nav-links a {
        font-size: 2rem;
        font-weight: 800;
      }

      .header-actions .btn-compact, .header-actions .user-profile {
        display: none;
      }

      .mobile-only-actions {
        display: flex;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  isScrolled = false;
  isMobileMenuOpen = false;
  showAuthModal = false;
  authMode: 'login' | 'register' = 'login';
  currentUser: any = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  openAuth(mode: 'login' | 'register') {
    this.authMode = mode;
    this.showAuthModal = true;
  }

  logout() {
    this.authService.logout();
  }
}
