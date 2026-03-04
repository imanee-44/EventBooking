import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div *ngIf="event" class="details-page">
      <!-- Full Width Hero -->
      <section class="hero-header">
        <div class="hero-bg" [style.background-image]="'url(' + event.image_url + ')'"></div>
        <div class="hero-overlay"></div>
        <div class="container hero-content-wrap">
          <div class="hero-main reveal">
            <div class="badge-row">
              <span class="category-badge">{{event.category_name}}</span>
              <span *ngIf="isMember" class="member-badge">
                <span class="icon">✨</span> Accès Privilégié
              </span>
            </div>
            <h1 class="title">{{event.title}}</h1>
            <div class="meta-strip">
              <div class="meta-pill">
                 <span class="icon">📅</span>
                 {{event.event_date | date:'EEEE, MMM dd, yyyy'}}
              </div>
              <div class="meta-pill">
                 <span class="icon">📍</span>
                 {{event.venue}}, {{event.city}}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Content Grid -->
      <section class="section">
        <div class="container">
          <div class="details-grid">
            <div class="content-left">
              <!-- Member Message -->
              <div *ngIf="isMember" class="member-welcome-card reveal">
                <div class="welcome-content">
                  <h3>Welcome back, {{memberName}}!</h3>
                  <p>As a Summit member, you've unlocked priority seating and exclusive backstage access for this event.</p>
                </div>
              </div>

              <div class="card-premium info-card reveal">
                <h2>About the Event</h2>
                <div class="description">
                  {{event.description}}
                </div>
              </div>

              <div class="card-premium info-card reveal" style="animation-delay: 0.1s">
                <h2>Location</h2>
                <div class="location-box">
                  <div class="venue-info">
                    <h3>{{event.venue}}</h3>
                    <p>{{event.city}}, Morocco</p>
                  </div>
                  <button class="btn btn-outline btn-sm">Get Directions</button>
                </div>
              </div>
            </div>

            <div class="sidebar-right">
              <div class="sticky-sidebar">
                <div class="booking-card reveal" style="animation-delay: 0.2s">
                  <div class="price-header">
                    <span class="label">Tickets starting at</span>
                    <span class="val">{{event.price == 0 ? 'Free' : (event.price | currency:'MAD':'symbol':'1.0-0')}}</span>
                  </div>

                  <div class="booking-controls" *ngIf="event.available_seats > 0">
                    <div class="ticket-input">
                      <label>Tickets</label>
                      <div class="counter">
                        <button (click)="changeQty(-1)">-</button>
                        <span>{{numTickets}}</span>
                        <button (click)="changeQty(1)">+</button>
                      </div>
                    </div>
                    
                    <button class="btn btn-primary btn-full" (click)="bookNow()">
                      {{ isMember ? 'Reserve with Member Priority' : 'Get Tickets' }}
                    </button>
                    
                    <p class="remaining">{{event.available_seats}} seats left</p>
                  </div>

                  <div class="sold-out" *ngIf="event.available_seats <= 0">
                    <h3>SOLD OUT</h3>
                    <p>Join the waitlist to be notified of new openings.</p>
                    <button class="btn btn-outline btn-full">Waitlist</button>
                  </div>

                  <div class="trust-footer">
                    <p>Secure Checkout</p>
                    <div class="logos">
                       <span>Visa</span> • <span>Mastercard</span> • <span>PayPal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .details-page {
      background: var(--bg-primary);
      min-height: 100vh;
    }

    .hero-header {
      height: clamp(400px, 70vh, 70vh);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: flex-end;
      padding-bottom: clamp(3rem, 10vw, 6rem);
    }

    .hero-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      transition: transform 10s linear;
    }

    .hero-header:hover .hero-bg {
      transform: scale(1.1);
    }

    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, 
        rgba(5, 5, 5, 0.2) 0%, 
        rgba(5, 5, 5, 0.6) 50%, 
        rgba(5, 5, 5, 0.95) 100%
      );
    }

    .hero-content-wrap {
      position: relative;
      z-index: 10;
      width: 100%;
    }

    .badge-row {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .category-badge {
      display: inline-block;
      padding: 0.5rem 1.25rem;
      background: var(--accent);
      color: #000;
      border-radius: 100px;
      font-weight: 800;
      font-size: 0.75rem;
      text-transform: uppercase;
    }

    .member-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1.25rem;
      background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
      color: #000;
      border-radius: 100px;
      font-weight: 800;
      font-size: 0.75rem;
      text-transform: uppercase;
      box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
    }

    .member-welcome-card {
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%);
      border: 1px solid rgba(255, 215, 0, 0.2);
      border-radius: var(--radius-lg);
      padding: 2rem;
      margin-bottom: 2rem;
      backdrop-filter: blur(10px);
    }

    .member-welcome-card h3 {
      color: #FFD700;
      margin-bottom: 0.5rem;
    }

    .member-welcome-card p {
      margin-bottom: 0;
      font-size: 0.95rem;
      color: var(--text-secondary);
    }

    .title {
      font-size: clamp(2rem, 8vw, 4.5rem);
      line-height: 1.1;
      margin-bottom: 2rem;
      max-width: 900px;
      letter-spacing: -0.02em;
    }

    .meta-strip {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .meta-pill {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      padding: 0.6rem 1.25rem;
      border-radius: 100px;
      border: 1px solid var(--border-color);
      font-size: 0.9rem;
    }

    .details-grid {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: clamp(2rem, 5vw, 4rem);
    }

    .info-card {
      padding: clamp(1.5rem, 5vw, 3rem);
      margin-bottom: 2.5rem;
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(10px);
    }

    .info-card h2 {
      margin-bottom: clamp(1.5rem, 4vw, 2rem);
      font-size: clamp(1.5rem, 4vw, 1.75rem);
    }

    .description {
      color: var(--text-secondary);
      line-height: 1.8;
      font-size: clamp(1rem, 3vw, 1.1rem);
      white-space: pre-wrap;
    }

    .location-box {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255, 255, 255, 0.02);
      padding: clamp(1.25rem, 4vw, 2rem);
      border-radius: var(--radius-md);
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .sidebar-right {
      position: relative;
    }

    .sticky-sidebar {
      position: sticky;
      top: 100px;
    }

    .booking-card {
      background: rgba(255, 255, 255, 0.04);
      backdrop-filter: blur(20px);
      border-radius: var(--radius-xl);
      padding: clamp(1.5rem, 5vw, 2.5rem);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-premium);
    }

    .price-header {
      margin-bottom: 2rem;
    }

    .price-header .label {
      display: block;
      color: var(--text-muted);
      font-size: 0.85rem;
      margin-bottom: 0.5rem;
    }

    .price-header .val {
      font-size: clamp(2rem, 5vw, 2.5rem);
      font-weight: 800;
      color: var(--accent);
    }

    .ticket-input {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding: 0.75rem 1rem;
      background: rgba(255, 255, 255, 0.03);
      border-radius: var(--radius-md);
    }

    .ticket-input label {
      font-weight: 600;
      font-size: 0.9rem;
    }

    .counter {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    .counter button {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: none;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition-smooth);
    }

    .counter button:hover {
      background: var(--accent);
      color: black;
      border-color: var(--accent);
    }

    .btn-full {
      width: 100%;
      justify-content: center;
      padding: 1.1rem;
      font-size: 1rem;
    }

    .remaining {
      text-align: center;
      margin-top: 1rem;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .trust-footer {
      margin-top: 2rem;
      text-align: center;
      font-size: 0.7rem;
      color: var(--text-muted);
      border-top: 1px solid var(--border-color);
      padding-top: 1.5rem;
    }

    .logos {
      margin-top: 0.5rem;
      font-weight: 600;
      color: var(--text-secondary);
    }

    @media (max-width: 1024px) {
      .details-grid { grid-template-columns: 1fr; }
      .hero-header { height: 50vh; min-height: 450px; }
      .sticky-sidebar { position: static; }
    }

    @media (max-width: 768px) {
      .hero-header { height: auto; min-height: 400px; padding-top: 8rem; }
      .meta-strip { flex-direction: column; }
      .meta-pill { width: 100%; }
      .location-box { flex-direction: column; align-items: stretch; }
      .location-box .btn { width: 100%; justify-content: center; }
    }
  `]
})
export class EventDetailsComponent implements OnInit {
  event: any;
  numTickets: number = 1;
  isMember: boolean = false;
  memberName: string = '';

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.loadEvent(params['slug']);
    });

    this.authService.currentUser$.subscribe(user => {
      this.isMember = !!user;
      this.memberName = user ? user.name : '';
    });
  }

  loadEvent(slug: string) {
    this.eventService.getEventBySlug(slug).subscribe((res: any) => {
      if (res.success) this.event = res.data;
    });
  }

  changeQty(delta: number) {
    const next = this.numTickets + delta;
    if (next >= 1 && next <= this.event.available_seats) {
      this.numTickets = next;
    }
  }

  bookNow() {
    if (this.isMember) {
      alert(`Priority booking confirmed for ${this.memberName}! Redirecting to checkout with your member badge applied.`);
    } else {
      alert(`Redirecting to secure payment for ${this.numTickets} tickets. Sign up to get priority access next time!`);
    }
  }
}
