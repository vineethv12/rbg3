-- Migration 006: franchises (Our Network — Our Existing Franchises)
-- Run once against your Hostinger MySQL database via phpMyAdmin or hPanel SQL tool.
-- Powers the "Our Existing Franchises" cards on the Franchises page and the
-- Franchises manager in /admin.

CREATE TABLE IF NOT EXISTS franchises (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    academy    VARCHAR(255) NOT NULL,
    head       VARCHAR(255) NOT NULL,
    area       VARCHAR(255) NOT NULL DEFAULT '',
    city       VARCHAR(100) NOT NULL DEFAULT '',
    photo      VARCHAR(500) NOT NULL DEFAULT '',
    sort_order INT          NOT NULL DEFAULT 0,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed the existing 16 franchises (only inserts if table is empty).
INSERT INTO franchises (academy, head, area, city, photo, sort_order)
SELECT * FROM (
    SELECT 'Thanuja Abacus Academy'        AS academy, 'Mrs. Thanuja K J'      AS head, 'HSR Layout'              AS area, 'Bengaluru' AS city, '/images/franchises/f-04-stephen.png'        AS photo, 1  AS sort_order UNION ALL
    SELECT 'Tattva Academy',                'Mrs. Dhanalakshmi',    'Krishnarajapuram',        'Bengaluru', '/images/franchises/f-17-extra.png',        2  UNION ALL
    SELECT 'Yana Academy',                  'Mrs. Monisha T',       'Sahakar Nagar',           'Bengaluru', '/images/franchises/f-13-ganesh.png',       3  UNION ALL
    SELECT 'Indian Abacus, Kalyan Nagar',   'Mr. Stephen',          'HRBR Layout',             'Bengaluru', '/images/franchises/f-14-pavithra.png',     4  UNION ALL
    SELECT 'V J Educare',                   'Mrs. Varalakshmi',     'Nijalingappa Layout',     'Davangere', '/images/franchises/f-05-varalakshmi.png',  5  UNION ALL
    SELECT 'Indian Abacus Centre',          'Ms. Arshiya Kowser',   'Shivakumar Swamy Layout', 'Davangere', '/images/franchises/f-07-vidhyaa.png',      6  UNION ALL
    SELECT 'Vidhyaa''s Educational Academy','Mrs. Vidhyaa Venkat',  'Hoodi, Krishnarajapuram', 'Bengaluru', '/images/franchises/vidhyaa-venkat.png',    7  UNION ALL
    SELECT 'Hems QA Learnings',             'Mr. V Chandrashekhar', 'Gayathri Nagar',          'Bengaluru', '/images/franchises/f-15-kishore.png',      8  UNION ALL
    SELECT 'S U Educational Academy',       'Mrs. Afshan Anjum',    'Kaveri Nagar',            'Bengaluru', '/images/franchises/f-02-dhanalakshmi.png', 9  UNION ALL
    SELECT 'Indian Abacus Centre',          'Mr. Srinivasa Gupta',  'New Town Yelahanka',      'Bengaluru', '/images/franchises/f-08-chandrashekhar.png',10 UNION ALL
    SELECT 'Indian Abacus Centre',          'Mrs. Shruthi M',       'B T M Layout',            'Bengaluru', '/images/franchises/f-09-afshan.png',       11 UNION ALL
    SELECT 'Maverick Academy',              'Ms. Priya Merline',    'Bannerghatta',            'Bengaluru', '/images/franchises/f-03-monisha.png',      12 UNION ALL
    SELECT 'Shri Govardhan Academy',        'Mr. Ganesh Rao J',     'Dinnur Main Road',        'Bengaluru', '/images/franchises/f-10-srinivasa.png',    13 UNION ALL
    SELECT 'Purna Academy',                 'Mrs. Pavithra K',      'M S Palya',               'Bengaluru', '/images/franchises/f-11-shruthi.png',      14 UNION ALL
    SELECT 'Sanskriti Academy',             'Mr. Kishore A',        'Thindlu',                 'Bengaluru', '/images/franchises/f-12-priya.png',        15 UNION ALL
    SELECT 'Akshar EHPS',                   'Mrs. Kavitha R',       'TC Layout',               'Davangere', '/images/franchises/f-01-thanuja.png',      16
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM franchises);
