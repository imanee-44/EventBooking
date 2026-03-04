import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-events-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-bg-image"></div>
      <header class="page-header section">
        <div class="container text-center">
          <h1>Explore <span class="accent-gradient">Events</span></h1>
          <p class="subtitle">Discover curated gatherings across Morocco.</p>
        </div>
      </header>

      <section class="section pt-0 content-section">
        <div class="container">
          <!-- Advanced Filter UI -->
          <div class="filter-panel card-premium">
            <div class="filter-row">
              <div class="search-box">
                <input type="text" [(ngModel)]="filters.search" placeholder="Search by name or venue..." (input)="applyFilters()">
              </div>
              
              <div class="select-group">
                <select [(ngModel)]="filters.category" (change)="applyFilters()">
                  <option value="">All Categories</option>
                  <option *ngFor="let cat of categories" [value]="cat.name">{{cat.name}}</option>
                </select>
                
                <select [(ngModel)]="filters.city" (change)="applyFilters()">
                  <option value="">All Cities</option>
                  <option *ngFor="let city of cities" [value]="city">{{city}}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Results Header -->
          <div class="results-meta">
            <span>{{events.length}} results found</span>
            <button class="btn btn-sm btn-outline" (click)="resetFilters()">Clear Filters</button>
          </div>

          <!-- Event Grid -->
          <div class="events-grid">
            <div *ngFor="let event of events" class="event-card-premium">
              <div class="card-image">
                <img [src]="event.image_url" [alt]="event.title">
                <span class="category-tag">{{event.category_name}}</span>
              </div>
              <div class="card-body">
                <div class="meta-row">
                  <span class="date">{{event.event_date | date:'EEE, MMM dd'}}</span>
                  <span class="dot"></span>
                  <span class="location">{{event.city}}</span>
                </div>
                <h3>{{event.title}}</h3>
                <div class="card-bottom">
                  <div class="price-wrap">
                    <span class="price-label">Tickets from</span>
                    <span class="price-val">{{event.price == 0 ? 'Free' : (event.price | currency:'MAD':'symbol':'1.0-0')}}</span>
                  </div>
                  <button class="btn btn-primary btn-icon-only" [routerLink]="['/events', event.slug]">→</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div *ngIf="events.length === 0" class="empty-state">
            <h3>No matches found</h3>
            <p>Try refining your search or changing filters.</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .page-container {
      min-height: 100vh;
      padding-top: 5rem;
      position: relative;
      overflow: hidden;
    }

    .page-bg-image {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, 
        rgba(5, 5, 5, 0.7) 0%, 
        rgba(5, 5, 5, 0.9) 100%),
        url('https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070');
      background-size: cover;
      background-position: center;
      z-index: 0;
      opacity: 0.5;
    }

    .page-header {
      position: relative;
      z-index: 1;
    }

    .page-header h1 {
      font-size: clamp(2.5rem, 8vw, 4rem);
      margin-bottom: 1rem;
    }

    .subtitle {
      color: var(--text-secondary);
      font-size: clamp(1rem, 3vw, 1.1rem);
      max-width: 600px;
      margin: 0 auto;
    }

    /* Filter Panel */
    .filter-panel {
      padding: clamp(1rem, 3vw, 1.5rem);
      margin-top: -3.5rem;
      margin-bottom: clamp(2rem, 5vw, 4rem);
      background: rgba(255, 255, 255, 0.02);
      backdrop-filter: blur(20px);
      border-radius: var(--radius-lg);
    }

    .filter-row {
      display: flex;
      gap: 1.5rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 250px;
    }

    .search-box input {
      width: 100%;
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border-color);
      padding: 0.8rem 1.5rem;
      border-radius: 100px;
      color: white;
      outline: none;
      transition: var(--transition-smooth);
      font-size: 0.95rem;
    }

    .search-box input:focus {
      border-color: var(--accent);
      background: rgba(255,255,255,0.08);
      box-shadow: 0 0 0 4px var(--accent-soft);
    }

    .select-group {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    select {
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border-color);
      padding: 0.8rem 1.5rem;
      border-radius: 100px;
      color: white;
      outline: none;
      cursor: pointer;
      font-size: 0.9rem;
      min-width: 160px;
    }

    /* Results */
    .results-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      color: var(--text-muted);
      font-size: 0.9rem;
      gap: 1rem;
      flex-wrap: wrap;
    }

    /* Grid */
    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2.5rem;
    }

    .event-card-premium {
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(10px);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-color);
      transition: var(--transition-smooth);
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .card-image {
      height: clamp(200px, 30vw, 240px);
      position: relative;
      overflow: hidden;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .event-card-premium:hover .card-image img {
      transform: scale(1.08);
    }

    .category-tag {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: var(--accent);
      color: black;
      padding: 0.4rem 1rem;
      border-radius: 50px;
      font-size: 0.7rem;
      font-weight: 800;
      text-transform: uppercase;
      z-index: 2;
    }

    .card-body {
      padding: clamp(1.5rem, 4vw, 2rem);
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .meta-row {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 1rem;
    }

    .dot {
      width: 4px;
      height: 4px;
      background: var(--text-muted);
      border-radius: 50%;
    }

    .card-body h3 {
      font-size: clamp(1.2rem, 3vw, 1.5rem);
      margin-bottom: 2rem;
      font-weight: 700;
      line-height: 1.3;
      flex: 1;
    }

    .card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1.5rem;
      border-top: 1px solid var(--border-color);
    }

    .price-label {
      display: block;
      font-size: 0.7rem;
      color: var(--text-muted);
      text-transform: uppercase;
      margin-bottom: 0.2rem;
    }

    .price-val {
      font-size: 1.25rem;
      font-weight: 800;
      color: var(--accent);
    }

    .btn-icon-only {
      width: 44px;
      height: 44px;
      padding: 0;
      justify-content: center;
      font-size: 1.2rem;
    }

    .content-section {
      position: relative;
      z-index: 1;
    }

    .empty-state {
      text-align: center;
      padding: 8rem 0;
      color: var(--text-muted);
    }

    @media (max-width: 768px) {
      .filter-row { flex-direction: column; align-items: stretch; }
      .select-group { width: 100%; display: grid; grid-template-columns: 1fr 1fr; }
      .select-group select { min-width: 0; width: 100%; font-size: 0.8rem; padding: 0.8rem 1rem; }
      .events-grid { grid-template-columns: 1fr; }
      .page-header { padding-bottom: 4rem; }
    }

    @media (max-width: 480px) {
      .select-group { grid-template-columns: 1fr; }
      .results-meta { flex-direction: column; align-items: flex-start; }
    }
  `]
})
export class EventsListComponent implements OnInit {
  events: any[] = [];
  categories: any[] = [];
  cities: string[] = [];
  filters = {
    category: '',
    city: '',
    search: ''
  };

  constructor(
    private eventService: EventService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.filters.category = params['category'];
      }
      this.loadEvents();
    });
    this.loadCategories();
    this.loadCities();
  }

  loadEvents() {
    this.eventService.getEvents(this.filters).subscribe((res: any) => {
      this.events = res.data;
    });
  }

  loadCategories() {
    this.eventService.getCategories().subscribe((res: any) => {
      this.categories = res.data;
    });
  }

  loadCities() {
    this.eventService.getCities().subscribe((res: any) => {
      this.cities = res.data;
    });
  }

  applyFilters() {
    this.loadEvents();
  }

  resetFilters() {
    this.filters = { category: '', city: '', search: '' };
    this.loadEvents();
  }
}
