import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <div class="logo-icon">
                <div class="peak-layer layer-1"></div>
                <div class="peak-layer layer-2"></div>
                <div class="peak-layer layer-3"></div>
                <span class="sigma-symbol">Σ</span>
              </div>
              <span class="logo-text">SUM<span class="accent-text">MIT</span></span>
            </div>
            <p class="brand-desc">
              Discover and book the most exclusive events across Morocco. 
              Elevating the way you experience entertainment.
            </p>
          </div>

          <div class="footer-links">
            <h4>Platform</h4>
            <a routerLink="/events">Explore Events</a>
            <a href="#">Categories</a>
            <a href="#">For Organizers</a>
            <a href="#">Pricing</a>
          </div>

          <div class="footer-links">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>

          <div class="footer-newsletter">
            <h4>Stay Connected</h4>
            <div class="input-group">
              <input type="email" placeholder="Your email">
              <button class="btn btn-primary btn-icon">→</button>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; 2024 SUMMIT Events. All rights reserved.</p>
          <div class="social-links">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      padding: 6rem 0 3rem;
      border-top: 1px solid var(--border-color);
      background: var(--bg-primary);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 2fr;
      gap: 4rem;
      margin-bottom: 5rem;
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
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
    }

    .layer-1 { opacity: 0.1; transform: scale(1.4) translateY(4px); border-bottom-color: var(--text-muted); }
    .layer-2 { opacity: 0.4; transform: scale(1.1) translateX(-4px); border-bottom-color: var(--accent-muted); }
    .layer-3 { opacity: 1; transform: scale(0.8) translateX(4px); border-bottom-color: var(--accent); }

    .sigma-symbol {
      position: absolute;
      font-size: 1rem;
      font-weight: 900;
      color: white;
      top: 55%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
    }

    .logo-text {
      font-size: 1.5rem;
      letter-spacing: 0.2rem;
      font-weight: 800;
    }

    .accent-text {
      color: var(--accent);
    }

    .brand-desc {
      color: var(--text-secondary);
      max-width: 300px;
    }

    h4 {
      font-size: 1rem;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
    }

    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .footer-links a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      transition: var(--transition-smooth);
    }

    .footer-links a:hover {
      color: var(--accent);
      transform: translateX(4px);
    }

    .input-group {
      display: flex;
      background: var(--bg-secondary);
      padding: 0.5rem;
      border-radius: 100px;
      border: 1px solid var(--border-color);
    }

    .input-group input {
      background: none;
      border: none;
      padding: 0.5rem 1rem;
      color: white;
      width: 100%;
      outline: none;
    }

    .btn-icon {
      width: 40px;
      height: 40px;
      padding: 0;
      justify-content: center;
      border-radius: 50%;
    }

    .footer-bottom {
      padding-top: 2rem;
      border-top: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    .social-links {
      display: flex;
      gap: 2rem;
    }

    @media (max-width: 991px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 576px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FooterComponent {}
