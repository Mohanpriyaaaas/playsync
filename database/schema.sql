-- PlaySync Database Schema & Seed Data
-- Run: mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS playsync_db;
USE playsync_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('PLAYER','ADMIN') NOT NULL DEFAULT 'PLAYER',
    phone VARCHAR(20),
    skill_level ENUM('BEGINNER','INTERMEDIATE','ADVANCED') DEFAULT 'BEGINNER',
    preferred_sport VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS turfs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(200),
    sport_type VARCHAR(50),
    price DOUBLE,
    description TEXT,
    image_url VARCHAR(500),
    total_slots_per_day INT DEFAULT 12,
    active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS slots (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    turf_id BIGINT NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    available BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (turf_id) REFERENCES turfs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    slot_id BIGINT NOT NULL,
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING','CONFIRMED','CANCELLED') DEFAULT 'PENDING',
    total_amount DOUBLE,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (slot_id) REFERENCES slots(id)
);

CREATE TABLE IF NOT EXISTS open_to_play (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sport_type VARCHAR(50),
    turf_id BIGINT,
    event_date DATE,
    start_time TIME,
    end_time TIME,
    max_players INT,
    current_players INT DEFAULT 0,
    description VARCHAR(500),
    status ENUM('OPEN','CLOSING','FULL','CLOSED') DEFAULT 'OPEN',
    FOREIGN KEY (turf_id) REFERENCES turfs(id)
);

CREATE TABLE IF NOT EXISTS otp_participants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_participant (event_id, user_id),
    FOREIGN KEY (event_id) REFERENCES open_to_play(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- =====================
-- SEED DATA
-- =====================

-- Demo users (passwords = BCrypt of '123456')
INSERT IGNORE INTO users (name, email, password, role, phone, skill_level, preferred_sport) VALUES
('Admin User',  'admin@demo.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN',  '+91 99999 00001', 'ADVANCED', NULL),
('Arjun Raj',   'player@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PLAYER', '+91 98765 43210', 'INTERMEDIATE', 'Cricket'),
('Priya S.',    'priya@demo.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PLAYER', '+91 91234 56789', 'BEGINNER', 'Badminton'),
('Karthik M.',  'karthik@demo.com','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'PLAYER', '+91 90000 11111', 'ADVANCED', 'Football');

-- Coimbatore Turfs
INSERT IGNORE INTO turfs (name, location, sport_type, price, description, total_slots_per_day, active) VALUES
('Coimbatore Sports Hub',   'RS Puram, Coimbatore',         'Cricket',    1200, 'Premium cricket turf with floodlights, scoreboard, and changing rooms.',    12, TRUE),
('Peelamedu Arena',         'Peelamedu, Coimbatore',         'Football',    900, '5-a-side and 11-a-side football pitches. FIFA-approved synthetic grass.',   10, TRUE),
('Singanallur Turf',        'Singanallur, Coimbatore',       'Badminton',   600, 'Indoor badminton courts with wooden flooring. 4 courts available.',         16, TRUE),
('Saravanampatti Courts',   'Saravanampatti, Coimbatore',   'Tennis',     1500, 'Professional tennis courts with clay and hard court surfaces.',              8, TRUE),
('Gandhipuram SportZone',   'Gandhipuram, Coimbatore',      'Basketball',  800, 'Full-size basketball court with seating gallery and locker rooms.',          10, TRUE),
('Ukkadam Ground',          'Ukkadam, Coimbatore',           'Football',   1000, 'Large outdoor football ground with natural grass and floodlights.',          8, TRUE),
('Vadavalli Turf',          'Vadavalli, Coimbatore',         'Cricket',    1100, 'Box cricket and full-pitch options. Ideal for corporate matches.',           12, TRUE),
('Hopes College Court',     'Abhiramapuram, Coimbatore',    'Badminton',   700, 'Professional badminton academy courts. Coaching available.',                14, TRUE);

-- Sample slots for turf 1 (today and tomorrow)
INSERT IGNORE INTO slots (turf_id, date, start_time, end_time, available) VALUES
(1, CURDATE(), '06:00:00', '07:00:00', TRUE),
(1, CURDATE(), '07:00:00', '08:00:00', TRUE),
(1, CURDATE(), '08:00:00', '09:00:00', FALSE),
(1, CURDATE(), '17:00:00', '18:00:00', TRUE),
(1, CURDATE(), '18:00:00', '19:00:00', TRUE),
(1, CURDATE(), '19:00:00', '20:00:00', TRUE),
(2, CURDATE(), '07:00:00', '09:00:00', TRUE),
(2, CURDATE(), '17:00:00', '19:00:00', TRUE),
(3, CURDATE(), '06:00:00', '08:00:00', TRUE),
(3, CURDATE(), '16:00:00', '18:00:00', FALSE),
(3, CURDATE(), '18:00:00', '20:00:00', TRUE);

-- Sample OTP events
INSERT IGNORE INTO open_to_play (sport_type, turf_id, event_date, start_time, end_time, max_players, current_players, description, status) VALUES
('Cricket',    1, DATE_ADD(CURDATE(), INTERVAL 5 DAY),  '18:00:00', '20:00:00', 12, 8, 'Friendly T20 match. All skill levels welcome!', 'OPEN'),
('Football',   2, DATE_ADD(CURDATE(), INTERVAL 2 DAY),  '07:00:00', '09:00:00', 22, 22,'5-a-side knockout. Premium pitch.',             'FULL'),
('Badminton',  3, DATE_ADD(CURDATE(), INTERVAL 3 DAY),  '17:00:00', '19:00:00',  8,  7,'Mixed doubles matchups. Last spot available!',   'CLOSING'),
('Tennis',     4, DATE_ADD(CURDATE(), INTERVAL 7 DAY),  '08:00:00', '10:00:00',  4,  2,'Singles round-robin. Intermediate+ players.',    'OPEN'),
('Cricket',    6, DATE_ADD(CURDATE(), INTERVAL 10 DAY), '16:00:00', '19:00:00', 14,  5,'Box cricket. Great for beginners!',              'OPEN');
