import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Destination = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  highlights: string[];
  best_season: string;
};

export type TourPackage = {
  id: string;
  title: string;
  description: string;
  destination_id: string;
  duration_days: number;
  price_per_person: number;
  image_url: string;
  included_activities: string[];
  max_travelers: number;
  difficulty_level: string;
};

export type Vehicle = {
  id: string;
  name: string;
  seating_capacity: number;
  image_url: string;
  daily_rate: number;
  features: string[];
  ac: boolean;
  wifi: boolean;
  available_count: number;
  status: string;
};

export type Testimonial = {
  id: string;
  client_name: string;
  client_location: string;
  client_image_url: string;
  rating: number;
  review_text: string;
  tour_package_id: string;
};

export type Booking = {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  tour_package_id: string;
  vehicle_id: string;
  travelers_count: number;
  travel_date: string;
  special_requests?: string;
};
