import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="landing-page">
      <div class="page-background"></div>
      
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="container hero-content text-center reveal">
          <span class="tagline">Discover events worth showing up for</span>
          <h1 class="hero-title">Experience <span class="accent-gradient">Every Peak</span></h1>
          <p class="hero-subtitle">Good times, one click away. Your all-in-one destination for Morocco's most exclusive tech summits, art festivals, and cultural gatherings.</p>
          
          <div class="hero-cta">
            <button class="btn btn-primary" routerLink="/events">Explore Now</button>
            <button class="btn btn-outline">Post your event</button>
          </div>

          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-num">500+</span>
              <span class="stat-label">Events</span>
            </div>
            <div class="stat-line"></div>
            <div class="stat-item">
              <span class="stat-num">40k+</span>
              <span class="stat-label">Tickets Sold</span>
            </div>
            <div class="stat-line"></div>
            <div class="stat-item">
              <span class="stat-num">12</span>
              <span class="stat-label">Cities</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Categories Bento Grid -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Browse <span class="text-gradient">Categories</span></h2>
            <a routerLink="/events" class="view-all">View all</a>
          </div>
          
          <div class="grid-bento">
            <div *ngFor="let cat of categories; let i = index" 
                 class="category-tile card-premium"
                 [ngClass]="{'bento-big': i === 0}"
                 [style.--tile-color]="cat.color"
                 [routerLink]="['/categories', cat.slug]"
                 style="cursor: pointer">
              <div class="tile-bg" [style.background-image]="'url(' + getCategoryImage(cat) + ')'"></div>
              <div class="tile-content">
                <h3>{{cat.name}}</h3>
                <p>{{cat.event_count}} Active Events</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Events -->
      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Top <span class="text-gradient">Experiences</span></h2>
          </div>

          <div class="events-grid">
            <div *ngFor="let event of featuredEvents" class="event-card-premium reveal">
              <div class="card-image">
                <img [src]="event.image_url" [alt]="event.title">
                <span class="tag">{{event.category_name}}</span>
              </div>
              <div class="card-info">
                <div class="card-meta">
                  <span class="date">{{event.event_date | date:'MMM dd, yyyy'}}</span>
                  <span class="city">{{event.city}}</span>
                </div>
                <h3>{{event.title}}</h3>
                <div class="card-footer">
                  <span class="price">{{event.price == 0 ? 'Free' : (event.price | currency:'MAD':'symbol':'1.0-0')}}</span>
                  <button class="btn btn-primary btn-sm" [routerLink]="['/events', event.slug]">View</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .landing-page {
      position: relative;
    }

    .page-background {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: linear-gradient(to bottom, 
        rgba(5, 5, 5, 0.4) 0%, 
        rgba(5, 5, 5, 0.7) 50%,
        rgba(5, 5, 5, 0.95) 100%),
        url('https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070');
      background-size: cover;
      background-position: center;
      z-index: -1;
      opacity: 0.8;
      transition: var(--transition-smooth);
    }

    .hero-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      position: relative;
      padding-top: 5rem;
    }

    .tagline {
      display: inline-block;
      font-size: 0.9rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4em;
      color: var(--accent);
      margin-bottom: 1.5rem;
      border: 1px solid var(--accent-muted);
      padding: 0.5rem 1.5rem;
      border-radius: 100px;
      background: var(--accent-soft);
      backdrop-filter: blur(10px);
    }

    .hero-content {
      position: relative;
      z-index: 10;
      padding-top: 2rem;
    }

    .hero-title {
      font-size: clamp(2.5rem, 10vw, 6rem);
      line-height: 1.1;
      margin-bottom: 2rem;
      letter-spacing: -0.04em;
    }

    .hero-subtitle {
      font-size: clamp(1rem, 4vw, 1.25rem);
      color: var(--text-secondary);
      max-width: 650px;
      margin: 0 auto 3rem;
    }

    .hero-cta {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: clamp(3rem, 10vw, 6rem);
      flex-wrap: wrap;
    }

    .stats-grid {
      display: inline-flex;
      align-items: center;
      gap: clamp(1rem, 3vw, 3rem);
      background: rgba(255, 255, 255, 0.03);
      padding: 1.2rem 2.5rem;
      border-radius: 100px;
      border: 1px solid var(--border-color);
      backdrop-filter: blur(20px);
      max-width: 100%;
    }

    .stat-num {
      display: block;
      font-size: clamp(1.2rem, 3vw, 1.5rem);
      font-weight: 800;
      color: var(--text-primary);
    }

    .stat-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    .stat-line {
      width: 1px;
      height: 25px;
      background: var(--border-color);
    }

    /* Bento Grid */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 3rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .section-title {
      font-size: clamp(2rem, 5vw, 3rem);
      max-width: 500px;
    }

    .view-all {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--accent);
      font-size: 0.9rem;
    }

    .grid-bento {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-auto-rows: minmax(200px, auto);
      gap: 1.5rem;
    }

    .bento-big {
      grid-column: span 2;
      grid-row: span 2;
    }

    .category-tile {
      position: relative;
      padding: clamp(1.5rem, 3vw, 2rem);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      min-height: 240px;
      background: #0f0f0f;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--border-color);
    }

    .tile-content {
      position: relative;
      z-index: 5;
    }

    .tile-content h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      text-shadow: 0 2px 10px rgba(0,0,0,0.8);
    }

    .tile-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      opacity: 0.85;
      transition: var(--transition-smooth);
      z-index: 1;
    }

    .category-tile::after {
      content: '';
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: linear-gradient(to top, 
        rgba(0,0,0,0.95) 0%, 
        rgba(0,0,0,0.4) 50%,
        transparent 100%);
      z-index: 2;
    }

    /* Events Grid */
    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
    }

    @media (max-width: 1024px) {
      .grid-bento {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .hero-cta { flex-direction: column; width: 100%; max-width: 300px; margin-left: auto; margin-right: auto; }
      .btn { width: 100%; justify-content: center; }
      .stats-grid { padding: 1rem 1.5rem; gap: 1.5rem; }
      .stat-line { display: none; }
      .stats-grid { flex-wrap: wrap; justify-content: center; border-radius: 24px; }
      .grid-bento { grid-template-columns: 1fr; }
      .bento-big { grid-column: span 1; grid-row: span 1; }
      .events-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 480px) {
      .hero-title { font-size: 2.5rem; }
      .stats-grid { display: none; }
    }
  `]
})
export class HomeComponent implements OnInit {
  categories: any[] = [];
  featuredEvents: any[] = [];

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.eventService.getCategories().subscribe(res => {
      this.categories = res.data;
    });

    this.eventService.getEvents({ featured: true }).subscribe(res => {
      this.featuredEvents = res.data;
    });
  }

  getCategoryImage(cat: any): string {
    if (cat.image_url && cat.image_url.trim() !== '') {
      return cat.image_url;
    }

    // Fallback based on name or slug
    const name = (cat.name || '').toLowerCase();
    const slug = (cat.slug || '').toLowerCase();

    if (name.includes('tech') || slug.includes('tech')) 
      return 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80';
    if (name.includes('art') || name.includes('cultur') || slug.includes('art')) 
      return 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80';
    if (name.includes('sport') || name.includes('fitness') || name.includes('gym') || slug.includes('sport')) 
      return 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80';
    if (name.includes('business') || slug.includes('business')) 
      return 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80';
    if (name.includes('entert') || name.includes('music') || slug.includes('entert')) 
      return 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80';
    if (name.includes('educat') || name.includes('work') || slug.includes('educat')) 
      return 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80';
    if (name.includes('food') || name.includes('drink') || slug.includes('food')) 
      return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80';
    if (name.includes('health') || name.includes('well') || slug.includes('health')) 
      return 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80';

    // Default catch-all image
    return 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80';
  }
}
