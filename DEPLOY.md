# Deploying Rabbi Global Academy to Hostinger

## Overview
This site is a React + Vite frontend with a PHP + MySQL backend for gallery management. All PHP and MySQL features are fully compatible with Hostinger shared, VPS, and cloud hosting.

---

## Step 1 — Create MySQL Database in Hostinger hPanel

1. Log in to [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Go to **Hosting → Manage → Databases → MySQL Databases**
3. Click **Create Database** — note down:
   - Database name (e.g., `u123456789_gallery`)
   - Username (e.g., `u123456789_admin`)
   - Password (choose a strong one)
   - Host: usually `localhost`

---

## Step 2 — Run the Database Schema

1. In hPanel, go to **phpMyAdmin**
2. Select your new database from the left sidebar
3. Click the **SQL** tab
4. Paste the contents of `db/schema.sql` and click **Go**

This creates the `gallery_images` table.

---

## Step 3 — Set Your Credentials

Open `public/config.php` and fill in your values:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'u123456789_gallery');   // your database name
define('DB_USER', 'u123456789_admin');     // your database username
define('DB_PASS', 'your_strong_password'); // your database password
define('ADMIN_PASSWORD', 'your_secret_admin_panel_password');
```

> **Important:** The `ADMIN_PASSWORD` is what you'll use to log into `/admin` on your website. Make it strong.

---

## Step 4 — Build the React App

On your computer (or in Replit), run:

```bash
npm run build
```

This generates the `dist/` folder with all the compiled frontend files.

---

## Step 5 — Upload Files to Hostinger

Using Hostinger's **File Manager** or an FTP client (FileZilla), upload to `public_html/`:

```
Upload CONTENTS of dist/          →  public_html/
Upload public/.htaccess           →  public_html/.htaccess
Upload public/config.php          →  public_html/config.php
Upload public/api/auth.php        →  public_html/api/auth.php
Upload public/api/gallery.php     →  public_html/api/gallery.php
Upload public/api/upload.php      →  public_html/api/upload.php
Upload public/api/delete.php      →  public_html/api/delete.php
```

Then create this folder in `public_html/`:
```
public_html/uploads/gallery/      ← create this empty folder
```

> **Tip:** In Hostinger File Manager, right-click → New Folder to create `uploads/gallery/`.

---

## Step 6 — Set Folder Permissions

In Hostinger File Manager:
1. Right-click `uploads/` → **Permissions** → set to `755`
2. Right-click `uploads/gallery/` → **Permissions** → set to `755`

This allows PHP to write uploaded images into that folder.

---

## Step 7 — Test Your Site

1. Visit `yourwebsite.com` — the gallery page should load (empty at first)
2. Visit `yourwebsite.com/admin` — log in with your `ADMIN_PASSWORD`
3. Upload a test photo — it should appear in the gallery immediately

---

## Day-to-Day: Managing the Gallery

Just visit `yourwebsite.com/admin`, enter your password, and:
- **Upload** — choose year, add a caption, pick a photo file, click Upload
- **Delete** — click the delete button next to any photo

No need to touch Hostinger hPanel or any code for routine gallery updates.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Gallery shows "Loading..." forever | Check `config.php` DB credentials; make sure schema was run |
| Upload fails | Check `uploads/gallery/` folder permissions (must be 755) |
| Admin login fails | Check `ADMIN_PASSWORD` in `config.php` |
| React routes return 404 | Make sure `.htaccess` was uploaded correctly |
| phpMyAdmin won't connect | Verify DB_HOST is `localhost` (standard on Hostinger) |

---

## Student Portal (Admin / Franchise / Student)

The site also includes a multi-role Student Portal. Setting it up is two extra steps.

### A. Run the portal database schema

1. In hPanel → **phpMyAdmin**, select your database → **SQL** tab.
2. Paste the contents of **`db/schema-portal.sql`** and click **Go**.
   - This creates: `portal_users`, `students`, `student_reports`, `learning_videos`,
     `learning_video_students`, `portal_notifications`, `notification_reads`.
   - **If your `students` table already existed** from an earlier version, you'll see a
     "table already exists" notice. In that case, scroll to the bottom of the file,
     **uncomment the `ALTER TABLE students …` block**, and run it once to add the new
     columns (father_name, mother_contact, mobile, anniversary, photo, address,
     blood_group, gender).

### B. Upload the portal files & folders

Upload these to `public_html/` (same pattern as Step 5):

```
public/api/portal_middleware.php        →  public_html/api/portal_middleware.php
public/api/portal_login.php             →  public_html/api/portal_login.php   (auth)
public/api/portal_me.php                →  public_html/api/portal_me.php
public/api/portal_change_password.php   →  public_html/api/portal_change_password.php
public/api/portal_admin.php             →  public_html/api/portal_admin.php
public/api/portal_students.php          →  public_html/api/portal_students.php
public/api/portal_students_upload.php   →  public_html/api/portal_students_upload.php
public/api/portal_reports.php           →  public_html/api/portal_reports.php
public/api/portal_videos.php            →  public_html/api/portal_videos.php
public/api/portal_notifications.php     →  public_html/api/portal_notifications.php
public/api/portal_admin_students.php    →  public_html/api/portal_admin_students.php
```

> Upload **all** `public/api/*.php` files to be safe — the list above is the portal set.

Then create these empty folders in `public_html/` (or let PHP auto-create them on first
upload) and set permissions to **755**:

```
public_html/uploads/students/     ← student photos
public_html/uploads/videos/       ← learning videos (auto-deleted 3 days after upload)
```

### C. How it works

- **Admin** logs in at `/admin` (your `ADMIN_PASSWORD`) → **Student Portal** tab.
  View all students, view their reports, watch active videos, reset any center's or
  student's password, and send notifications to all centers / all students / one center.
- **Franchise/Center** logs in at `/portal/login` with its **Center ID** + password
  (created by Admin under the **Portal Users** tab). It can add students (single form or
  bulk Excel/CSV upload), record dated reports, upload learning videos for selected
  students, and send notifications to its own students.
- **Students** log in at `/portal/login` with their **Enrollment Number** (e.g.
  `RGA-MUMBAI-RAHUL-01`). Default password = **date of birth in `ddmmYYYY`** format (e.g. a
  DOB of 15 Apr 2016 → `15042016`). They can view their profile, reports, attendance,
  videos, and notifications, and change their password.

> **Learning videos auto-expire 3 days after upload.** Expired files are deleted from
> the server automatically the next time anyone opens the Videos area.
