import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  // Example: Get all events
  async getEvents() {
    const { data, error } = await this.supabase
      .from('events')
      .select('*, categories(*)')
      .order('event_date', { ascending: true });
      
    if (error) throw error;
    return data;
  }
  
  // Example: Get featured events
  async getFeaturedEvents() {
    const { data, error } = await this.supabase
      .from('events')
      .select('*, categories(*)')
      .eq('featured', true)
      .order('event_date', { ascending: true })
      .limit(6);
      
    if (error) throw error;
    return data;
  }

  // Example: Get categories
  async getCategories() {
    const { data, error } = await this.supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });
      
    if (error) throw error;
    return data;
  }
}
