-- Add updated_at to student_reports for edit tracking
ALTER TABLE student_reports
  ADD COLUMN updated_at DATETIME NULL DEFAULT NULL
  AFTER created_at;
