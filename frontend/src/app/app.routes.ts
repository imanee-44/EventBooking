import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { EventDetailsComponent } from './pages/event-details/event-details.component';
import { EventsListComponent } from './pages/events-list/events-list.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CategoryDetailsComponent } from './pages/category-details/category-details.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'events', component: EventsListComponent },
  { path: 'events/:slug', component: EventDetailsComponent },
  { path: 'categories/:name', component: CategoryDetailsComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**', redirectTo: '' }
];
