-- Adding sample data for testing the delivery dispatcher system
-- Insert sample users
INSERT INTO users (id, email, password_hash, role, name, phone) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'admin@dispatcher.com', '$2b$10$hash1', 'admin', 'System Admin', '+1234567890'),
  ('550e8400-e29b-41d4-a716-446655440002', 'pizza@restaurant.com', '$2b$10$hash2', 'restaurant', 'Mario Pizza', '+1234567891'),
  ('550e8400-e29b-41d4-a716-446655440003', 'burger@restaurant.com', '$2b$10$hash3', 'restaurant', 'Burger Palace', '+1234567892'),
  ('550e8400-e29b-41d4-a716-446655440004', 'driver1@delivery.com', '$2b$10$hash4', 'driver', 'John Driver', '+1234567893'),
  ('550e8400-e29b-41d4-a716-446655440005', 'driver2@delivery.com', '$2b$10$hash5', 'driver', 'Jane Rider', '+1234567894');

-- Insert restaurant profiles
INSERT INTO restaurant_profiles (user_id, business_name, address, location) VALUES
  ('550e8400-e29b-41d4-a716-446655440002', 'Mario Pizza', '123 Main St, Downtown', ST_GeogFromText('POINT(-74.006 40.7128)')),
  ('550e8400-e29b-41d4-a716-446655440003', 'Burger Palace', '456 Oak Ave, Midtown', ST_GeogFromText('POINT(-74.0059 40.7589)'));

-- Insert driver profiles
INSERT INTO driver_profiles (user_id, vehicle_type, license_plate, is_online, current_location, rating, total_deliveries) VALUES
  ('550e8400-e29b-41d4-a716-446655440004', 'motorcycle', 'ABC123', true, ST_GeogFromText('POINT(-74.0060 40.7580)'), 4.8, 150),
  ('550e8400-e29b-41d4-a716-446655440005', 'bicycle', 'XYZ789', true, ST_GeogFromText('POINT(-74.0070 40.7500)'), 4.9, 200);

-- Insert sample orders
INSERT INTO orders (restaurant_id, pickup_address, pickup_location, delivery_address, delivery_location, customer_name, customer_phone, status, priority_score) VALUES
  ((SELECT id FROM restaurant_profiles WHERE business_name = 'Mario Pizza'), 
   '123 Main St, Downtown', ST_GeogFromText('POINT(-74.006 40.7128)'),
   '789 Broadway, Downtown', ST_GeogFromText('POINT(-74.0065 40.7140)'),
   'Alice Customer', '+1234567895', 'pending', 3),
  ((SELECT id FROM restaurant_profiles WHERE business_name = 'Burger Palace'),
   '456 Oak Ave, Midtown', ST_GeogFromText('POINT(-74.0059 40.7589)'),
   '321 Park Ave, Midtown', ST_GeogFromText('POINT(-74.0055 40.7600)'),
   'Bob Customer', '+1234567896', 'pending', 2);
