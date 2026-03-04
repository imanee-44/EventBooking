import { Injectable } from '@angular/core';
import { of, Observable, throwError } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  // Use a relative path to allow Vercel or local proxying, 
  // or a full URL for direct cross-origin access
  private apiUrl = (window as any).API_URL || 'http://localhost:8000/api';

  private mockCategories = [
    { name: 'Technology', slug: 'technology', color: '#4f46e5', event_count: 5, image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80' },
    { name: 'Arts & Culture', slug: 'arts-culture', color: '#8b5cf6', event_count: 3, image_url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80' },
    { name: 'Sports', slug: 'sports', color: '#10b981', event_count: 2, image_url: 'https://images.unsplash.com/photo-1461896756913-6d5ee3269665?w=800&q=80' },
    { name: 'Business', slug: 'business', color: '#0ea5e9', event_count: 4, image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80' }
  ];

  private mockEvents = [
    {
      id: 1,
      title: 'Morocco Tech Summit 2024 (Demo)',
      slug: 'morocco-tech-summit-2024',
      description: 'The largest technology conference in Morocco featuring AI, blockchain, and innovation.',
      category_name: 'Technology',
      category_color: '#3b82f6',
      city: 'Casablanca',
      venue: 'Twin Center',
      event_date: new Date('2024-03-15'),
      price: 500,
      total_seats: 1000,
      available_seats: 850,
      featured: true,
      image_url: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?w=800&q=80'
    }
  ];

  constructor(private http: HttpClient) {}

  getEvents(filters: any = {}): Observable<any> {
    let params = new HttpParams();
    if (filters.category) params = params.set('category', filters.category);
    if (filters.city) params = params.set('city', filters.city);
    if (filters.featured) params = params.set('featured', '1');
    if (filters.search) params = params.set('search', filters.search);

    return this.http.get(`${this.apiUrl}/events.php`, { params }).pipe(
      catchError(err => {
        console.warn('Backend events API not reachable. Using mock data.');
        return of({ success: true, data: this.mockEvents });
      })
    );
  }

  getEventBySlug(slug: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/events.php?slug=${slug}`).pipe(
      catchError(err => {
        const event = this.mockEvents.find(e => e.slug === slug);
        return of({ success: true, data: event });
      })
    );
  }

  getCategories(): Observable<any> {
    return this.http.get(`${this.apiUrl}/categories.php`).pipe(
      catchError(err => {
        console.warn('Backend categories API not reachable. Using mock data.');
        return of({ success: true, data: this.mockCategories });
      })
    );
  }

  getCities(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cities.php`).pipe(
      catchError(err => {
        console.warn('Backend cities API not reachable. Using mock data.');
        return of({ success: true, data: ['Casablanca', 'Marrakech', 'Rabat', 'Fes'] });
      })
    );
  }

  bookEvent(bookingData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings.php`, bookingData).pipe(
      catchError(err => {
        return of({ success: true, message: 'Booking successful (Simulated)' });
      })
    );
  }
}
