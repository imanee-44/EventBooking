import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-category-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="category-details-page" *ngIf="category">
      <!-- Category Hero -->
      <section class="category-hero" [style.background-image]="'url(' + getHeroImage() + ')'">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="content-left">
            <span class="category-tag" [style.background]="category.color || 'var(--accent)'">
              {{ category.name }}
            </span>
            <h1 class="title">{{ category.name }}</h1>
            <p class="description">
              Explore the best {{ category.name.toLowerCase() }} events happening across Morocco. 
              Find your next experience today.
            </p>
            <div class="cat-stats">
              <div class="stat">
                 <span class="num">{{events.length}}</span>
                 <span class="label">Upcoming Events</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Events Listing -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Available <span class="text-gradient">Experiences</span></h2>
          </div>

          <div class="events-grid" *ngIf="events.length > 0">
            <div *ngFor="let event of events" class="event-card-premium">
              <div class="card-image">
                <img [src]="event.image_url" [alt]="event.title">
              </div>
              <div class="card-info">
                <div class="card-meta">
                  <span class="date">{{event.event_date | date:'MMM dd, yyyy'}}</span>
                  <span class="city">{{event.city}}</span>
                </div>
                <h3>{{event.title}}</h3>
                <div class="card-footer">
                  <span class="price">{{event.price == 0 ? 'Free' : (event.price | currency:'MAD':'symbol':'1.0-0')}}</span>
                  <button class="btn btn-primary btn-sm" [routerLink]="['/events', event.slug]">View Details</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div *ngIf="events.length === 0" class="empty-state">
            <div class="empty-icon">🏜️</div>
            <h3>No events found in this category yet</h3>
            <p>We're constantly adding new events. Check back soon or explore other categories!</p>
            <button class="btn btn-outline" routerLink="/">Back to Home</button>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .category-details-page {
      min-height: 100vh;
      background: var(--bg-primary);
    }

    .category-hero {
      height: 60vh;
      min-height: 500px;
      background-size: cover;
      background-position: center;
      position: relative;
      display: flex;
      align-items: center;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to right, 
        rgba(5, 5, 5, 0.9) 0%, 
        rgba(5, 5, 5, 0.6) 50%, 
        rgba(5, 5, 5, 0.3) 100%);
    }

    .hero-content {
      position: relative;
      z-index: 10;
    }

    .content-left {
      max-width: 700px;
    }

    .category-tag {
      display: inline-block;
      padding: 0.5rem 1.5rem;
      border-radius: 100px;
      color: white;
      font-weight: 800;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 2rem;
      box-shadow: 0 10px 20px rgba(0,0,0,0.3);
    }

    .title {
      font-size: clamp(3rem, 10vw, 5rem);
      line-height: 1.1;
      margin-bottom: 1.5rem;
      font-weight: 800;
    }

    .description {
      font-size: clamp(1.1rem, 3vw, 1.25rem);
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 3rem;
    }

    .cat-stats .num {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--accent);
    }

    .stat .label {
      font-size: 0.9rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-top: 0.5rem;
    }

    .section-title {
      font-size: clamp(2rem, 5vw, 3rem);
    }

    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 3rem;
    }

    .empty-state {
      text-align: center;
      padding: 10rem 0;
    }

    @media (max-width: 768px) {
      .category-hero { height: auto; padding: 10rem 0 5rem; }
      .events-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CategoryDetailsComponent implements OnInit {
  category: any;
  events: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['name'];
      this.loadCategoryData(slug);
    });
  }

  loadCategoryData(slug: string) {
    this.eventService.getCategories().subscribe(res => {
      this.category = res.data.find((c: any) => c.slug === slug || c.name === slug);
      if (this.category) {
        this.loadCategoryEvents(this.category.name);
      }
    });
  }

  loadCategoryEvents(categoryName: string) {
    this.eventService.getEvents({ category: categoryName }).subscribe(res => {
      this.events = res.data;
    });
  }

  getHeroImage(): string {
    const cat = this.category;
    if (cat.image_url) return cat.image_url;
    
    const name = cat.name.toLowerCase();
    if (name.includes('tech')) return 'https://images.unsplash.com/photo-1451187534959-4ec5673ea0ef?q=80&w=2070';
    if (name.includes('art')) return 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?q=80&w=2072';
    if (name.includes('sport')) return 'https://images.unsplash.com/photo-1541252260730-0412e3e2191e?q=80&w=2074';
    if (name.includes('business')) return 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070';
    if (name.includes('entert')) return 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070';
    if (name.includes('food')) return 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974';
    
    return 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070';
  }
}
