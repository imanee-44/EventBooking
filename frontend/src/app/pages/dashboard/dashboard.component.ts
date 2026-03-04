import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-page section">
      <div class="container">
        <div class="dashboard-header reveal">
          <div class="welcome-text">
            <h1>Personal <span class="accent-gradient">Space</span></h1>
            <p>Welcome back, {{currentUser?.name}}. Manage your adventure.</p>
          </div>
          <div class="user-stats">
             <div class="stat-pill">
               <span class="label">Bookings</span>
               <span class="value">{{bookings.length}}</span>
             </div>
          </div>
        </div>

        <div class="dashboard-grid">
          <!-- Main Content: Bookings -->
          <div class="dashboard-main">
            <section class="booking-section">
              <h2 class="sub-title">Your <span class="text-gradient">Bookings</span></h2>
              
              <div *ngIf="bookings.length === 0" class="empty-bookings card-premium">
                <p>You haven't booked any events yet.</p>
                <button class="btn btn-primary btn-sm mt-1" routerLink="/events">Find Events</button>
              </div>

              <div class="booking-list" *ngIf="bookings.length > 0">
                <div *ngFor="let booking of bookings" class="booking-card card-premium reveal">
                  <div class="booking-img">
                    <img [src]="booking.image_url" [alt]="booking.title">
                  </div>
                  <div class="booking-info">
                    <span class="ref">REF: {{booking.reference}}</span>
                    <h3>{{booking.title}}</h3>
                    <div class="meta">
                      <span>{{booking.event_date | date:'EEE, MMM dd'}}</span>
                      <span>{{booking.city}}</span>
                    </div>
                  </div>
                  <div class="booking-status">
                    <span class="status-badge" [class.confirmed]="booking.status === 'confirmed'">
                      {{booking.status}}
                    </span>
                    <button class="btn btn-outline btn-compact">Details</button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- Sidebar: Recommendations -->
          <aside class="dashboard-sidebar">
            <div class="recommendations card-premium reveal" style="animation-delay: 0.2s">
              <h3>Recommended <span class="accent-text">For You</span></h3>
              <p class="desc">Based on your interests</p>
              
              <div class="rec-list">
                <div *ngFor="let rec of recommendations" class="rec-item" [routerLink]="['/events', rec.slug]">
                  <img [src]="rec.image_url" [alt]="rec.title">
                  <div class="rec-info">
                    <h4>{{rec.title}}</h4>
                    <span>{{rec.city}}</span>
                  </div>
                </div>
              </div>

              <button class="btn btn-outline btn-full btn-sm mt-1" routerLink="/events">Explore More</button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
      padding-top: 8rem;
      min-height: 100vh;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 4rem;
    }

    .welcome-text h1 {
      font-size: 3.5rem;
      margin-bottom: 0.5rem;
    }

    .stat-pill {
      background: rgba(255,255,255,0.03);
      padding: 1rem 2rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .stat-pill .label { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; }
    .stat-pill .value { font-size: 1.5rem; font-weight: 800; color: var(--accent); }

    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 3rem;
    }

    .sub-title {
      font-size: 2rem;
      margin-bottom: 2rem;
    }

    .booking-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .booking-card {
      display: grid;
      grid-template-columns: 120px 1fr 200px;
      gap: 2rem;
      padding: 1.5rem;
      align-items: center;
    }

    .booking-img {
      height: 80px;
      border-radius: var(--radius-md);
      overflow: hidden;
    }

    .booking-img img { width: 100%; height: 100%; object-fit: cover; }

    .ref { font-size: 0.7rem; color: var(--text-muted); font-family: monospace; }
    .booking-info h3 { font-size: 1.25rem; margin: 0.25rem 0 0.5rem; }
    .meta { display: flex; gap: 1rem; font-size: 0.85rem; color: var(--text-secondary); }

    .booking-status {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1rem;
    }

    .status-badge {
      padding: 0.4rem 0.8rem;
      border-radius: 50px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      background: rgba(255,255,255,0.05);
    }

    .status-badge.confirmed { color: var(--accent); background: var(--accent-soft); }

    .empty-bookings {
      padding: 4rem;
      text-align: center;
      color: var(--text-muted);
    }

    /* Side Recommendations */
    .recommendations { padding: 2.5rem; }
    .recommendations h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .recommendations .desc { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 2rem; }

    .rec-list { display: flex; flex-direction: column; gap: 1.5rem; }

    .rec-item {
      display: flex;
      gap: 1rem;
      cursor: pointer;
      transition: var(--transition-smooth);
    }

    .rec-item:hover { transform: translateX(5px); }

    .rec-item img {
      width: 70px;
      height: 70px;
      border-radius: var(--radius-md);
      object-fit: cover;
    }

    .rec-info h4 { font-size: 0.95rem; margin-bottom: 0.25rem; }
    .rec-info span { font-size: 0.75rem; color: var(--text-muted); }

    .mt-1 { margin-top: 1.5rem; }
    .btn-full { width: 100%; justify-content: center; }

    @media (max-width: 991px) {
      .dashboard-grid { grid-template-columns: 1fr; }
      .booking-card { grid-template-columns: 100px 1fr; }
      .booking-status { grid-column: span 2; flex-direction: row; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem; margin-top: 0.5rem; }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any;
  bookings: any[] = [];
  recommendations: any[] = [];

  constructor(
    private authService: AuthService,
    private eventService: EventService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Simulated bookings - normally these would come from eventService
    this.bookings = [
      {
        id: 1,
        title: 'Morocco Tech Summit 2024',
        reference: 'BK-789X2',
        event_date: new Date('2024-03-15'),
        city: 'Casablanca',
        status: 'confirmed',
        image_url: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?w=400'
      }
    ];

    // Get recommendations
    this.eventService.getEvents({ featured: true }).subscribe(res => {
      this.recommendations = res.data.slice(0, 3);
    });
  }
}
