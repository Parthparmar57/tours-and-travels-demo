/*
  # Insert Sample Data for Tours & Travels

  1. Sample destinations with descriptions and highlights
  2. Tour packages with pricing and activities
  3. Vehicles with seating capacity
  4. Testimonials with ratings
  5. Gallery images
*/

INSERT INTO destinations (name, description, image_url, highlights, best_season)
VALUES
  (
    'Maldives Paradise',
    'Experience the crystal-clear waters and pristine beaches of the Maldives',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Snorkeling', 'Water Sports', 'Luxury Resorts', 'Island Hopping'],
    'November - April'
  ),
  (
    'Swiss Alps Adventure',
    'Majestic mountains, charming villages, and world-class skiing',
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    ARRAY['Mountain Hiking', 'Skiing', 'Alpine Views', 'Village Tours'],
    'December - February'
  ),
  (
    'Japan Cherry Blossoms',
    'Experience the beauty of blooming cherry blossoms across Japan',
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    ARRAY['Cherry Blossoms', 'Temple Tours', 'Traditional Culture', 'Local Cuisine'],
    'March - April'
  ),
  (
    'Iceland Northern Lights',
    'Chase the magical Aurora Borealis in the land of fire and ice',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Northern Lights', 'Glacier Tours', 'Hot Springs', 'Waterfall Hikes'],
    'September - March'
  ),
  (
    'Thailand Exotic',
    'Vibrant culture, stunning temples, and tropical beaches',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Temple Visits', 'Beach Relaxation', 'Night Markets', 'Muay Thai'],
    'November - February'
  );

INSERT INTO tour_packages (title, description, destination_id, duration_days, price_per_person, image_url, included_activities, max_travelers)
VALUES
  (
    'Maldives 7-Day Escape',
    'Week-long luxury beach vacation with water sports',
    (SELECT id FROM destinations WHERE name = 'Maldives Paradise' LIMIT 1),
    7,
    1299.99,
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Island Tour', 'Snorkeling', 'Spa', 'Sunset Cruise'],
    6
  ),
  (
    'Swiss Alps Premium Tour',
    'Experience alpine villages and mountain adventures',
    (SELECT id FROM destinations WHERE name = 'Swiss Alps Adventure' LIMIT 1),
    5,
    1899.99,
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    ARRAY['Hiking', 'Cable Car Rides', 'Cheese Factory', 'Traditional Lodging'],
    8
  ),
  (
    'Japan Wonder 10 Days',
    'Tokyo, Kyoto, and mountain temples exploration',
    (SELECT id FROM destinations WHERE name = 'Japan Cherry Blossoms' LIMIT 1),
    10,
    2499.99,
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    ARRAY['Temple Tours', 'Bullet Train', 'Anime District', 'Traditional Tea'],
    6
  ),
  (
    'Iceland Magic 8 Days',
    'Northern lights, glaciers, and geysers',
    (SELECT id FROM destinations WHERE name = 'Iceland Northern Lights' LIMIT 1),
    8,
    2199.99,
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Aurora Hunting', 'Ice Cave', 'Hot Spring', 'Waterfall Trek'],
    5
  ),
  (
    'Thailand Golden Tour',
    'Bangkok, Phuket, and island adventures',
    (SELECT id FROM destinations WHERE name = 'Thailand Exotic' LIMIT 1),
    6,
    899.99,
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    ARRAY['Temple Tour', 'Island Hopping', 'Night Bazaar', 'Beach Party'],
    8
  );

INSERT INTO vehicles (name, seating_capacity, image_url, daily_rate, features, ac, wifi, available_count)
VALUES
  (
    'Luxury SUV 5-Seater',
    5,
    'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
    150.00,
    ARRAY['Leather Seats', 'Cruise Control', 'Premium Sound', 'Bluetooth'],
    true,
    true,
    8
  ),
  (
    'Premium Van 6-Seater',
    6,
    'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
    180.00,
    ARRAY['Reclining Seats', 'Entertainment System', 'Climate Control', 'Power Doors'],
    true,
    true,
    5
  ),
  (
    'Spacious Coach 7-Seater',
    7,
    'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
    220.00,
    ARRAY['Comfortable Seating', 'Full Kitchen', 'Bathroom', 'Solar Panels'],
    true,
    true,
    3
  );

INSERT INTO testimonials (client_name, client_location, client_image_url, rating, review_text, tour_package_id)
VALUES
  (
    'Sarah Johnson',
    'New York, USA',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    5,
    'Absolutely amazing experience! The Maldives trip was unforgettable. Highly recommend!',
    (SELECT id FROM tour_packages WHERE title = 'Maldives 7-Day Escape' LIMIT 1)
  ),
  (
    'Marco Rossi',
    'Milan, Italy',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    5,
    'The Swiss Alps tour exceeded all expectations. Professional guides and stunning views.',
    (SELECT id FROM tour_packages WHERE title = 'Swiss Alps Premium Tour' LIMIT 1)
  ),
  (
    'Yuki Tanaka',
    'Tokyo, Japan',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    5,
    'Perfect journey through Japan! Every detail was carefully planned.',
    (SELECT id FROM tour_packages WHERE title = 'Japan Wonder 10 Days' LIMIT 1)
  ),
  (
    'Emma Wilson',
    'London, UK',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    5,
    'Iceland was magical! Saw the Northern Lights and created memories for lifetime.',
    (SELECT id FROM tour_packages WHERE title = 'Iceland Magic 8 Days' LIMIT 1)
  ),
  (
    'Raj Patel',
    'Mumbai, India',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    5,
    'Thailand adventure was incredibly fun and affordable. Great team!',
    (SELECT id FROM tour_packages WHERE title = 'Thailand Golden Tour' LIMIT 1)
  );

INSERT INTO gallery (title, image_url, tour_package_id, display_order)
VALUES
  (
    'Beach Sunset',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    (SELECT id FROM tour_packages WHERE title = 'Maldives 7-Day Escape' LIMIT 1),
    1
  ),
  (
    'Mountain Peak',
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    (SELECT id FROM tour_packages WHERE title = 'Swiss Alps Premium Tour' LIMIT 1),
    1
  ),
  (
    'Temple View',
    'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
    (SELECT id FROM tour_packages WHERE title = 'Japan Wonder 10 Days' LIMIT 1),
    1
  ),
  (
    'Aurora Borealis',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    (SELECT id FROM tour_packages WHERE title = 'Iceland Magic 8 Days' LIMIT 1),
    1
  ),
  (
    'Island Beach',
    'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
    (SELECT id FROM tour_packages WHERE title = 'Thailand Golden Tour' LIMIT 1),
    1
  );