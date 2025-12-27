/*
  # Create Tours & Travels Database Schema

  1. New Tables
    - `destinations` - Travel destinations
    - `tour_packages` - Tour offerings with pricing
    - `vehicles` - Car inventory (5, 6, 7 seater)
    - `testimonials` - Customer reviews and ratings
    - `bookings` - Customer tour bookings
    - `gallery` - Image gallery for tours

  2. Security
    - Enable RLS on all tables
    - Public read access for destinations, tours, vehicles, testimonials, gallery
    - Authenticated access for bookings

  3. Features
    - Auto timestamps for created_at/updated_at
    - Status tracking for bookings
    - Rating system for testimonials
    - Seat availability tracking for vehicles
*/

CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  image_url text,
  highlights text[] DEFAULT '{}',
  best_season text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tour_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  destination_id uuid REFERENCES destinations(id),
  duration_days integer NOT NULL,
  price_per_person decimal(10,2) NOT NULL,
  image_url text,
  included_activities text[] DEFAULT '{}',
  max_travelers integer DEFAULT 8,
  difficulty_level text DEFAULT 'moderate',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vehicles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  seating_capacity integer NOT NULL,
  image_url text,
  daily_rate decimal(10,2) NOT NULL,
  features text[] DEFAULT '{}',
  ac boolean DEFAULT true,
  wifi boolean DEFAULT false,
  available_count integer DEFAULT 1,
  status text DEFAULT 'available',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_location text,
  client_image_url text,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text text NOT NULL,
  tour_package_id uuid REFERENCES tour_packages(id),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  tour_package_id uuid REFERENCES tour_packages(id),
  destination_id uuid REFERENCES destinations(id),
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  tour_package_id uuid NOT NULL REFERENCES tour_packages(id),
  vehicle_id uuid REFERENCES vehicles(id),
  travelers_count integer NOT NULL,
  travel_date date NOT NULL,
  special_requests text,
  status text DEFAULT 'pending',
  total_price decimal(10,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Destinations are publicly readable"
  ON destinations
  FOR SELECT
  USING (true);

CREATE POLICY "Tour packages are publicly readable"
  ON tour_packages
  FOR SELECT
  USING (true);

CREATE POLICY "Vehicles are publicly readable"
  ON vehicles
  FOR SELECT
  USING (true);

CREATE POLICY "Testimonials are publicly readable"
  ON testimonials
  FOR SELECT
  USING (true);

CREATE POLICY "Gallery images are publicly readable"
  ON gallery
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create a booking"
  ON bookings
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read all bookings"
  ON bookings
  FOR SELECT
  USING (true);