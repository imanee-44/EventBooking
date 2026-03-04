-- EventBooking Database Schema
-- MySQL Database for Event Booking Application

CREATE DATABASE IF NOT EXISTS eventbooking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE eventbooking;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB;

-- Categories Table
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(7) DEFAULT '#1e40af',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_slug (slug)
) ENGINE=InnoDB;

-- Events Table
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    category_id INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    venue VARCHAR(255),
    event_date DATETIME NOT NULL,
    end_date DATETIME,
    image_url VARCHAR(500),
    price DECIMAL(10, 2) DEFAULT 0.00,
    total_seats INT NOT NULL,
    available_seats INT NOT NULL,
    status ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
    featured BOOLEAN DEFAULT FALSE,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_slug (slug),
    INDEX idx_category (category_id),
    INDEX idx_city (city),
    INDEX idx_date (event_date),
    INDEX idx_status (status),
    INDEX idx_featured (featured)
) ENGINE=InnoDB;

-- Bookings Table
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    booking_reference VARCHAR(50) UNIQUE NOT NULL,
    num_tickets INT NOT NULL DEFAULT 1,
    total_amount DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('mastercard', 'visa', 'paypal', 'cash') NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    booking_status ENUM('confirmed', 'cancelled', 'attended') DEFAULT 'confirmed',
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_date TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_event (event_id),
    INDEX idx_reference (booking_reference),
    INDEX idx_payment_status (payment_status)
) ENGINE=InnoDB;

-- Reviews Table
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_event (user_id, event_id),
    INDEX idx_event (event_id),
    INDEX idx_rating (rating)
) ENGINE=InnoDB;

-- Insert Default Categories
INSERT INTO categories (name, slug, description, icon, color) VALUES
('Technology', 'technology', 'Tech conferences, hackathons, and innovation events', '', '#4f46e5'),
('Arts & Culture', 'arts-culture', 'Art exhibitions, cultural festivals, and performances', '', '#8b5cf6'),
('Sports', 'sports', 'Sports events, marathons, and competitions', '', '#10b981'),
('Business', 'business', 'Business conferences, networking events, and workshops', '', '#0ea5e9'),
('Entertainment', 'entertainment', 'Concerts, shows, and entertainment events', '', '#d946ef'),
('Education', 'education', 'Workshops, seminars, and educational programs', '', '#06b6d4'),
('Food & Drink', 'food-drink', 'Food festivals, tastings, and culinary events', '', '#ef4444'),
('Health & Wellness', 'health-wellness', 'Fitness events, yoga sessions, and wellness retreats', '', '#14b8a6');

-- Insert Default Admin User (password: admin123)
INSERT INTO users (email, password, first_name, last_name, role) VALUES
('admin@eventbooking.ma', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', 'admin');

-- Insert Sample Events
INSERT INTO events (title, slug, description, category_id, location, city, venue, event_date, end_date, image_url, price, total_seats, available_seats, featured) VALUES
('Morocco Tech Summit 2024', 'morocco-tech-summit-2024', 'The largest technology conference in Morocco featuring AI, blockchain, and innovation', 1, 'Casablanca Twin Center', 'Casablanca', 'Twin Center Conference Hall', '2024-03-15 09:00:00', '2024-03-17 18:00:00', 'tech-summit.jpg', 500.00, 1000, 850, TRUE),
('Marrakech Art Festival', 'marrakech-art-festival', 'Annual art festival showcasing contemporary Moroccan and international artists', 2, 'Jemaa el-Fnaa', 'Marrakech', 'Cultural Center', '2024-04-20 10:00:00', '2024-04-25 22:00:00', 'art-festival.jpg', 150.00, 500, 320, TRUE),
('Rabat Marathon 2024', 'rabat-marathon-2024', 'International marathon through the historic streets of Rabat', 3, 'Hassan Tower', 'Rabat', 'City Center', '2024-05-10 07:00:00', '2024-05-10 14:00:00', 'marathon.jpg', 200.00, 2000, 1500, TRUE),
('Startup Networking Night', 'startup-networking-night', 'Connect with entrepreneurs, investors, and innovators', 4, 'Technopark Casablanca', 'Casablanca', 'Technopark', '2024-03-25 18:00:00', '2024-03-25 22:00:00', 'networking.jpg', 100.00, 200, 180, FALSE),
('Gnaoua World Music Festival', 'gnaoua-world-music-festival', 'Legendary music festival in Essaouira', 5, 'Essaouira Beach', 'Essaouira', 'Beach Stage', '2024-06-15 16:00:00', '2024-06-18 02:00:00', 'gnaoua.jpg', 300.00, 5000, 4200, TRUE),
('Digital Marketing Workshop', 'digital-marketing-workshop', 'Learn the latest digital marketing strategies and tools', 6, 'Fes Business School', 'Fes', 'Auditorium A', '2024-04-05 14:00:00', '2024-04-05 18:00:00', 'workshop.jpg', 250.00, 100, 75, FALSE),
('Moroccan Food Festival', 'moroccan-food-festival', 'Celebrate Moroccan cuisine with tastings and cooking demonstrations', 7, 'Agdal Gardens', 'Rabat', 'Open Air Venue', '2024-05-01 11:00:00', '2024-05-03 21:00:00', 'food-fest.jpg', 80.00, 1500, 1200, FALSE),
('Yoga & Wellness Retreat', 'yoga-wellness-retreat', 'Weekend wellness retreat in the Atlas Mountains', 8, 'Atlas Mountains', 'Imlil', 'Mountain Resort', '2024-04-12 08:00:00', '2024-04-14 17:00:00', 'yoga.jpg', 1200.00, 50, 35, FALSE);
