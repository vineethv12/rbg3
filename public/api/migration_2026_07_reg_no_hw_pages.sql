-- Migration: July 2026 — run once in phpMyAdmin on the production MySQL database
-- 1) Optional Registration Number for students
ALTER TABLE students ADD COLUMN reg_no VARCHAR(50) NOT NULL DEFAULT '' AFTER notes;

-- 2) Homework page tracking (Book A / Book B) for daily reports
ALTER TABLE student_reports ADD COLUMN hw_book_a_page INT NOT NULL DEFAULT 0 AFTER book_b_page;
ALTER TABLE student_reports ADD COLUMN hw_book_b_page INT NOT NULL DEFAULT 0 AFTER hw_book_a_page;
