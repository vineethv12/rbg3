# Rabbi Global Academy — Source Code

A React + Vite frontend with a PHP backend for Karnataka's premier abacus academy.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS v3, Radix UI, React Router v6
- **Backend**: PHP 8+, MySQL
- **Styling**: Tailwind CSS with custom theme

---

## Setup with XAMPP (Recommended)

### Step 1 — Install & start XAMPP
1. Download XAMPP from https://www.apachefriends.org
2. Start **Apache** and **MySQL** from the XAMPP Control Panel

### Step 2 — Place PHP files
Copy the **`public-api/`** folder and **`public-config.php`** into XAMPP's web root:

```
C:\xampp\htdocs\rabbi\api\          ← contents of public-api/
C:\xampp\htdocs\rabbi\config.php    ← public-config.php renamed
```

### Step 3 — Set up the database
1. Open **phpMyAdmin**: http://localhost/phpmyadmin
2. Create a new database named `rabbi_academy`
3. Import: **Database → Import → choose `db/schema.sql`**

### Step 4 — Configure database credentials
Edit `C:\xampp\htdocs\rabbi\config.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'rabbi_academy');
define('DB_USER', 'root');
define('DB_PASS', '');          // blank by default in XAMPP
```

### Step 5 — Install & run the frontend

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Folder Structure

```
rabbi-global-academy/
├── src/
│   ├── pages/          # Page components (Home, About, Courses, etc.)
│   ├── components/     # Shared & UI components
│   ├── contexts/       # React contexts
│   ├── hooks/          # Custom hooks
│   └── lib/            # Utilities
├── public-api/         # PHP API files → copy to htdocs/rabbi/api/
├── db/                 # SQL schema files
├── index.html
├── vite.config.js      # Vite config (proxies /api → XAMPP port 80)
├── tailwind.config.js
└── package.json
```

---

## API Proxy

Vite proxies `/api/*` to `http://localhost:80` (XAMPP Apache default).
If your Apache runs on a different port, update `vite.config.js`:

```js
proxy: {
  "/api": { target: "http://localhost:YOUR_PORT", changeOrigin: true }
}
```

---

## Images

Place your images in a `public/images/` folder inside this project root,
matching the paths used in the source code. Key folders:

- `public/images/hero/`         Hero section
- `public/images/journey/`      Course level cards
- `public/images/founders/`     Founder & award photos
- `public/images/franchises/`   Franchise partner photos
- `public/images/benefits/`     Skill/benefit icons
- `public/images/methodology/`  Methodology section
- `public/images/course/`       Course feature icons
