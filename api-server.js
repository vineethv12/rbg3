import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";
import crypto from "node:crypto";
import zlib from "node:zlib";
import sharp from "sharp";

// Convert an uploaded image (multer disk file) to a resized WebP (max 1920px,
// quality 80). Returns the final filename; falls back to the original on error.
// Images are saved exactly as uploaded — no WebP conversion, no resizing,
// no rotation. (Previous optimization caused unwanted format changes and
// auto-rotated photos.)
async function optimizeUploadedImage(file) {
  return file ? file.filename : null;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const DIST_DIR = path.join(__dirname, "dist");

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Rabbi333#";
const DATA_DIR = path.join(__dirname, "data");
const EVENTS_FILE = path.join(DATA_DIR, "events.json");
const GALLERY_FILE = path.join(DATA_DIR, "gallery.json");
const HOME_IMAGES_FILE = path.join(DATA_DIR, "home_images.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const PORTAL_USERS_FILE = path.join(DATA_DIR, "portal_users.json");
const PORTAL_STUDENTS_FILE = path.join(DATA_DIR, "portal_students.json");
const PORTAL_REPORTS_FILE = path.join(DATA_DIR, "portal_reports.json");
const PORTAL_LEARN_VIDEOS_FILE = path.join(DATA_DIR, "portal_videos2.json");
const PORTAL_NOTIFS_FILE = path.join(DATA_DIR, "portal_notifications.json");
const PORTAL_READS_FILE = path.join(DATA_DIR, "portal_reads.json");
const PORTAL_AUDIT_FILE = path.join(DATA_DIR, "portal_audit.json");
const VIDEOS_FILE = path.join(DATA_DIR, "videos.json");
const FRANCHISES_FILE = path.join(DATA_DIR, "franchises.json");
const NEWS_FILE = path.join(DATA_DIR, "news.json");

const DEFAULT_FRANCHISES = [
  {
    "id": 1,
    "head": "Mrs. Thanuja K J",
    "academy": "Thanuja Abacus Academy",
    "area": "HSR Layout",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-04-stephen.webp"
  },
  {
    "id": 2,
    "head": "Mrs. Dhanalakshmi",
    "academy": "Tattva Academy",
    "area": "Krishnarajapuram",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-17-extra.webp"
  },
  {
    "id": 3,
    "head": "Mrs. Monisha T",
    "academy": "Yana Academy",
    "area": "Sahakar Nagar",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-13-ganesh.webp"
  },
  {
    "id": 4,
    "head": "Mr. Stephen",
    "academy": "Indian Abacus, Kalyan Nagar",
    "area": "HRBR Layout",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-14-pavithra.webp"
  },
  {
    "id": 5,
    "head": "Mrs. Varalakshmi",
    "academy": "V J Educare",
    "area": "Nijalingappa Layout",
    "city": "Davangere",
    "photo": "/uploads/franchises/f-05-varalakshmi.webp"
  },
  {
    "id": 6,
    "head": "Ms. Arshiya Kowser",
    "academy": "Indian Abacus Centre",
    "area": "Shivakumar Swamy Layout",
    "city": "Davangere",
    "photo": "/uploads/franchises/f-07-vidhyaa.webp"
  },
  {
    "id": 7,
    "head": "Mrs. Vidhyaa Venkat",
    "academy": "Vidhyaa's Educational Academy",
    "area": "Hoodi, Krishnarajapuram",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/vidhyaa-venkat.webp"
  },
  {
    "id": 8,
    "head": "Mr. V Chandrashekhar",
    "academy": "Hems QA Learnings",
    "area": "Gayathri Nagar",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-15-kishore.webp"
  },
  {
    "id": 9,
    "head": "Mrs. Afshan Anjum",
    "academy": "S U Educational Academy",
    "area": "Kaveri Nagar",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-02-dhanalakshmi.webp"
  },
  {
    "id": 10,
    "head": "Mr. Srinivasa Gupta",
    "academy": "Indian Abacus Centre",
    "area": "New Town Yelahanka",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-08-chandrashekhar.webp"
  },
  {
    "id": 11,
    "head": "Mrs. Shruthi M",
    "academy": "Indian Abacus Centre",
    "area": "B T M Layout",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-09-afshan.webp"
  },
  {
    "id": 12,
    "head": "Ms. Priya Merline",
    "academy": "Maverick Academy",
    "area": "Bannerghatta",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-03-monisha.webp"
  },
  {
    "id": 13,
    "head": "Mr. Ganesh Rao J",
    "academy": "Shri Govardhan Academy",
    "area": "Dinnur Main Road",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-10-srinivasa.webp"
  },
  {
    "id": 14,
    "head": "Mrs. Pavithra K",
    "academy": "Purna Academy",
    "area": "M S Palya",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-11-shruthi.webp"
  },
  {
    "id": 15,
    "head": "Mr. Kishore A",
    "academy": "Sanskriti Academy",
    "area": "Thindlu",
    "city": "Bengaluru",
    "photo": "/uploads/franchises/f-12-priya.webp"
  },
  {
    "id": 16,
    "head": "Mrs. Kavitha R",
    "academy": "Akshar EHPS",
    "area": "TC Layout",
    "city": "Davangere",
    "photo": "/uploads/franchises/f-01-thanuja.webp"
  }
]
// const DEFAULT_FRANCHISES = [
//   { id: 1,  head: "Mrs. Thanuja K J",      academy: "Thanuja Abacus Academy",        area: "HSR Layout",               city: "Bengaluru",  phone: "8826948678",  photo: "/images/franchises/f-04-stephen.png" },
//   { id: 2,  head: "Mrs. Dhanalakshmi",     academy: "Tattva Academy",                area: "Krishnarajapuram",         city: "Bengaluru",  phone: "9663206363",  photo: "/images/franchises/f-17-extra.png" },
//   { id: 3,  head: "Mrs. Monisha T",        academy: "Yana Academy",                  area: "Sahakar Nagar",            city: "Bengaluru",  phone: "9071090711",  photo: "/images/franchises/f-13-ganesh.png" },
//   { id: 4,  head: "Mr. Stephen",           academy: "Indian Abacus, Kalyan Nagar",   area: "HRBR Layout",              city: "Bengaluru",  phone: "9731864393",  photo: "/images/franchises/f-14-pavithra.png" },
//   { id: 5,  head: "Mrs. Varalakshmi",      academy: "V J Educare",                   area: "Nijalingappa Layout",      city: "Davangere",  phone: "8123431117",  photo: "/images/franchises/f-05-varalakshmi.png" },
//   { id: 6,  head: "Ms. Arshiya Kowser",    academy: "Indian Abacus Centre",          area: "Shivakumar Swamy Layout",  city: "Davangere",  phone: "9538708267",  photo: "/images/franchises/f-07-vidhyaa.png" },
//   { id: 7,  head: "Mrs. Vidhyaa Venkat",   academy: "Vidhyaa's Educational Academy", area: "Hoodi, Krishnarajapuram",  city: "Bengaluru",  phone: "9582005222",  photo: "/images/franchises/vidhyaa-venkat.png" },
//   { id: 8,  head: "Mr. V Chandrashekhar",  academy: "Hems QA Learnings",             area: "Gayathri Nagar",           city: "Bengaluru",  phone: "9019021246",  photo: "/images/franchises/f-15-kishore.png" },
//   { id: 9,  head: "Mrs. Afshan Anjum",     academy: "S U Educational Academy",       area: "Kaveri Nagar",             city: "Bengaluru",  phone: "7760620256",  photo: "/images/franchises/f-02-dhanalakshmi.png" },
//   { id: 10, head: "Mr. Srinivasa Gupta",   academy: "Indian Abacus Centre",          area: "New Town Yelahanka",       city: "Bengaluru",  phone: "9480060407",  photo: "/images/franchises/f-08-chandrashekhar.png" },
//   { id: 11, head: "Mrs. Shruthi M",        academy: "Indian Abacus Centre",          area: "B T M Layout",             city: "Bengaluru",  phone: "9900808203",  photo: "/images/franchises/f-09-afshan.png" },
//   { id: 12, head: "Ms. Priya Merline",     academy: "Maverick Academy",              area: "Bannerghatta",             city: "Bengaluru",  phone: "8095753343",  photo: "/images/franchises/f-03-monisha.png" },
//   { id: 13, head: "Mr. Ganesh Rao J",      academy: "Shri Govardhan Academy",        area: "Dinnur Main Road",         city: "Bengaluru",  phone: "7022300387",  photo: "/images/franchises/f-10-srinivasa.png" },
//   { id: 14, head: "Mrs. Pavithra K",       academy: "Purna Academy",                 area: "M S Palya",                city: "Bengaluru",  phone: "9902001272",  photo: "/images/franchises/f-11-shruthi.png" },
//   { id: 15, head: "Mr. Kishore A",         academy: "Sanskriti Academy",             area: "Thindlu",                  city: "Bengaluru",  phone: "9901822002",  photo: "/images/franchises/f-12-priya.png" },
//   { id: 16, head: "Mrs. Kavitha R",        academy: "Akshar EHPS",                   area: "TC Layout",                city: "Davangere",  phone: "9844256380",  photo: "/images/franchises/f-01-thanuja.png" },
// ];

const DEFAULT_VIDEOS = [
  { id: 1, youtube_id: "B4ppDOLLSM0", title: "Abacus Foundation — Getting Started", level: "Beginner", sort_order: 1 },
  { id: 2, youtube_id: "4U7qjnY72gw", title: "Mental Arithmetic — Speed Addition Techniques", level: "Intermediate", sort_order: 2 },
  { id: 3, youtube_id: "HaycltqYvYM", title: "Advanced Bead Calculation Mastery", level: "Advanced", sort_order: 3 },
  { id: 4, youtube_id: "CBi_ad7mAvo", title: "Vedic Mathematics Shortcuts for Kids", level: "Vedic Math", sort_order: 4 },
  { id: 5, youtube_id: "VzCiRwcAAvI", title: "Concentration & Visualization Exercises", level: "Tips & Tricks", sort_order: 5 },
  { id: 6, youtube_id: "AuWd3YNqSu8", title: "Speed Writing & Number Recognition Practice", level: "Beginner", sort_order: 6 },
];

function extractYouTubeId(input) {
  const raw = String(input || "").trim();
  if (!raw) return "";
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([A-Za-z0-9_-]{11})/,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = raw.match(re);
    if (m) return m[1];
  }
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  return "";
}
const UPLOADS_DIR = path.join(__dirname, "public", "uploads");

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "gallery"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "home"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "franchises"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "students"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "centers"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "videos"), { recursive: true });
fs.mkdirSync(path.join(UPLOADS_DIR, "news"), { recursive: true });

const galleryStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "gallery")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `gallery_${Date.now()}${ext}`);
  },
});
const homeStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "home")),
  filename: (req, file, cb) => {
    const section = req.body?.section || "home";
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${section}_${Date.now()}${ext}`);
  },
});
const franchiseStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "franchises")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `franchise_${Date.now()}${ext}`);
  },
});
const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|avi)$/i;
const imageFileFilter = (req, file, cb) => {
  if (/^image\/(jpe?g|png|webp|gif)$/i.test(file.mimetype) && IMAGE_EXT_RE.test(file.originalname)) return cb(null, true);
  cb(new Error("Only image files are allowed"));
};
const galleryMediaFilter = (req, file, cb) => {
  if (/^image\/(jpe?g|png|webp|gif)$/i.test(file.mimetype) && IMAGE_EXT_RE.test(file.originalname)) return cb(null, true);
  if (/^video\/(mp4|webm|quicktime|x-msvideo)$/i.test(file.mimetype) && VIDEO_EXT_RE.test(file.originalname)) return cb(null, true);
  cb(new Error("Only image or video files are allowed"));
};
const uploadGallery = multer({ storage: galleryStorage, limits: { fileSize: 200 * 1024 * 1024 }, fileFilter: galleryMediaFilter });
const uploadHome = multer({ storage: homeStorage, limits: { fileSize: 10 * 1024 * 1024 }, fileFilter: imageFileFilter });
const uploadFranchise = multer({ storage: franchiseStorage, limits: { fileSize: 10 * 1024 * 1024 }, fileFilter: imageFileFilter });

const studentPhotoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "students")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `stu_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});
const learnVideoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "videos")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `vid_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});
const uploadStudentPhoto = multer({ storage: studentPhotoStorage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: imageFileFilter });
const centerPhotoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "centers")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `ctr_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});
const uploadCenterPhoto = multer({ storage: centerPhotoStorage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: imageFileFilter });
function centerPhotoUpload(req, res, next) {
  uploadCenterPhoto.single("photo")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message || "Photo upload failed" });
    next();
  });
}
const uploadLearnVideo = multer({ storage: learnVideoStorage, limits: { fileSize: 200 * 1024 * 1024 } });

const newsStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "news")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `news_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});
const NEWS_IMAGE_MAX = 10 * 1024 * 1024;  // 10 MB
const NEWS_VIDEO_MAX = 50 * 1024 * 1024;  // 50 MB
const newsMediaFilter = (req, file, cb) => {
  if (/^image\/(jpe?g|png|webp|gif)$/i.test(file.mimetype)) return cb(null, true);
  if (/^video\/(mp4|webm|quicktime)$/i.test(file.mimetype)) return cb(null, true);
  cb(new Error("Only JPG, PNG, WebP, GIF images or MP4, WebM, MOV videos are allowed"));
};
const uploadNews = multer({ storage: newsStorage, limits: { fileSize: NEWS_VIDEO_MAX }, fileFilter: newsMediaFilter });

app.use(express.json());

function readJson(file, def) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return def; }
}
function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

function checkAdmin(req, res) {
  const pw = req.headers["x-admin-password"] || "";
  if (pw !== ADMIN_PASSWORD) { res.status(401).json({ error: "Unauthorized" }); return false; }
  return true;
}

function requireAdmin(req, res, next) {
  if (!checkAdmin(req, res)) return;
  next();
}

function cors(req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Admin-Password, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
}
app.use(cors);

app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// ── Auth ──────────────────────────────────────────────────────────────────────
app.post("/api/auth.php", (req, res) => {
  const { password } = req.body || {};
  if (!password || password !== ADMIN_PASSWORD)
    return res.status(401).json({ error: "Invalid password" });
  res.json({ success: true });
});

// ── Events ────────────────────────────────────────────────────────────────────
app.get("/api/events.php", (req, res) => {
  const isAdmin = (req.headers["x-admin-password"] || "") === ADMIN_PASSWORD;
  let events = readJson(EVENTS_FILE, []);
  const today = new Date().toISOString().slice(0, 10);
  if (!isAdmin) events = events.filter(e => e.is_active && (!e.event_date || e.event_date >= today));
  events.sort((a, b) => {
    const da = a.event_date || "9999-12-31", db = b.event_date || "9999-12-31";
    return da < db ? -1 : da > db ? 1 : a.id - b.id;
  });
  res.json(events);
});

app.post("/api/event_save.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const body = req.body || {};
  const events = readJson(EVENTS_FILE, []);
  const id = parseInt(body.id) || 0;
  let month = body.month || "", day = body.day || "";
  if (body.event_date && (!month || !day)) {
    const d = new Date(body.event_date + "T00:00:00");
    if (!month) month = d.toLocaleString("en-US", { month: "long" });
    if (!day) day = String(d.getDate());
  }
  const record = {
    month, day,
    date_range: body.date_range || "", badge: body.badge || "",
    status_label: body.status_label || "Coming Soon",
    status_type: ["open", "soon", "early", "closed"].includes(body.status_type) ? body.status_type : "soon",
    title: body.title || "Rabbi Global Academy",
    subtitle: body.subtitle || "", description: body.description || "",
    venue: body.venue || "", format: body.format || "", participants: body.participants || "",
    register_url: body.register_url || "", register_label: body.register_label || "Register Now",
    brochure_url: body.brochure_url || "", deadline: body.deadline || "",
    event_date: body.event_date || null, is_active: body.is_active ? 1 : 0,
  };
  if (id > 0) {
    const idx = events.findIndex(e => e.id === id);
    if (idx === -1) return res.status(404).json({ error: "Event not found" });
    events[idx] = { ...events[idx], ...record };
    writeJson(EVENTS_FILE, events);
    return res.json({ success: true, id, action: "updated" });
  }
  const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
  events.push({ id: newId, ...record });
  writeJson(EVENTS_FILE, events);
  res.json({ success: true, id: newId, action: "created" });
});

app.post("/api/event_delete.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const id = parseInt(req.body?.id) || 0;
  if (id <= 0) return res.status(400).json({ error: "Invalid event ID" });
  const events = readJson(EVENTS_FILE, []);
  const idx = events.findIndex(e => e.id === id);
  if (idx === -1) return res.status(404).json({ error: "Event not found" });
  events.splice(idx, 1);
  writeJson(EVENTS_FILE, events);
  res.json({ success: true, id });
});

// ── News / Updates / Stories ────────────────────────────────────────────────
const NEWS_CATEGORIES = ["News", "Update", "Story", "Announcement"];

app.get("/api/news.php", (req, res) => {
  const isAdmin = (req.headers["x-admin-password"] || "") === ADMIN_PASSWORD;
  let news = readJson(NEWS_FILE, []);
  if (!isAdmin) news = news.filter(n => n.is_active);
  news.sort((a, b) => {
    const da = a.date || "0000-00-00", db = b.date || "0000-00-00";
    return da > db ? -1 : da < db ? 1 : b.id - a.id;
  });
  res.json(news);
});

function deleteNewsMedia(post) {
  for (const key of ["image", "video"]) {
    if (post && post[key]) { try { fs.unlinkSync(path.join(__dirname, "public", post[key])); } catch { } }
  }
}

app.post("/api/news_save.php", uploadNews.single("media"), async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const body = req.body || {};
  if (!body.title || !String(body.title).trim()) {
    if (req.file) { try { fs.unlinkSync(req.file.path); } catch { } }
    return res.status(400).json({ error: "Title is required" });
  }

  // Per-type size limits: images 10 MB, videos 50 MB
  let uploadedImage = "", uploadedVideo = "";
  if (req.file) {
    const isVideo = /^video\//i.test(req.file.mimetype);
    if (!isVideo && req.file.size > NEWS_IMAGE_MAX) {
      try { fs.unlinkSync(req.file.path); } catch { }
      return res.status(400).json({ error: "Image must be under 10 MB" });
    }
    if (isVideo && req.file.size > NEWS_VIDEO_MAX) {
      try { fs.unlinkSync(req.file.path); } catch { }
      return res.status(400).json({ error: "Video must be under 50 MB" });
    }
    if (isVideo) uploadedVideo = `/uploads/news/${req.file.filename}`;
    else uploadedImage = `/uploads/news/${await optimizeUploadedImage(req.file)}`;
  }

  const news = readJson(NEWS_FILE, []);
  const id = parseInt(body.id) || 0;
  const record = {
    title: String(body.title).trim(),
    category: NEWS_CATEGORIES.includes(body.category) ? body.category : "News",
    date: String(body.date || "").trim() || new Date().toISOString().slice(0, 10),
    summary: String(body.summary || "").trim(),
    body: String(body.body || "").trim(),
    link_url: String(body.link_url || "").trim(),
    is_active: body.is_active === "0" || body.is_active === 0 || body.is_active === false ? 0 : 1,
  };
  if (id > 0) {
    const idx = news.findIndex(n => n.id === id);
    if (idx === -1) return res.status(404).json({ error: "News post not found" });
    const removeMedia = body.remove_image === "1" || body.remove_image === 1 || body.remove_media === "1" || body.remove_media === 1;
    if (uploadedImage || uploadedVideo) {
      deleteNewsMedia(news[idx]);
      record.image = uploadedImage;
      record.video = uploadedVideo;
    } else if (removeMedia) {
      deleteNewsMedia(news[idx]);
      record.image = "";
      record.video = "";
    } else {
      record.image = news[idx].image || "";
      record.video = news[idx].video || "";
    }
    news[idx] = { ...news[idx], ...record };
    writeJson(NEWS_FILE, news);
    return res.json({ success: true, id, action: "updated" });
  }
  const newId = news.length > 0 ? Math.max(...news.map(n => n.id)) + 1 : 1;
  record.image = uploadedImage;
  record.video = uploadedVideo;
  record.created_at = new Date().toISOString();
  news.push({ id: newId, ...record });
  writeJson(NEWS_FILE, news);
  res.json({ success: true, id: newId, action: "created" });
});

app.post("/api/news_delete.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const id = parseInt(req.body?.id) || 0;
  if (id <= 0) return res.status(400).json({ error: "Invalid news ID" });
  const news = readJson(NEWS_FILE, []);
  const idx = news.findIndex(n => n.id === id);
  if (idx === -1) return res.status(404).json({ error: "News post not found" });
  const [removed] = news.splice(idx, 1);
  writeJson(NEWS_FILE, news);
  deleteNewsMedia(removed);
  res.json({ success: true, id });
});

// ── Videos (Featured Lessons) ──────────────────────────────────────────────────
function loadVideos() {
  if (!fs.existsSync(VIDEOS_FILE)) {
    writeJson(VIDEOS_FILE, DEFAULT_VIDEOS);
    return [...DEFAULT_VIDEOS];
  }
  return readJson(VIDEOS_FILE, []);
}

app.get("/api/videos.php", (req, res) => {
  const videos = loadVideos();
  videos.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id);
  res.json(videos);
});

app.post("/api/video_save.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const body = req.body || {};
  const youtube_id = extractYouTubeId(body.youtube_id || body.url || "");
  if (!youtube_id) return res.status(400).json({ error: "A valid YouTube link or video ID is required" });
  if (!body.title || !String(body.title).trim()) return res.status(400).json({ error: "Title is required" });
  const videos = loadVideos();
  const id = parseInt(body.id) || 0;
  const record = {
    youtube_id,
    title: String(body.title).trim(),
    level: String(body.level || "Beginner").trim(),
    sort_order: parseInt(body.sort_order) || 0,
  };
  if (id > 0) {
    const idx = videos.findIndex(v => v.id === id);
    if (idx === -1) return res.status(404).json({ error: "Video not found" });
    videos[idx] = { ...videos[idx], ...record };
    writeJson(VIDEOS_FILE, videos);
    return res.json({ success: true, id, action: "updated" });
  }
  const newId = videos.length > 0 ? Math.max(...videos.map(v => v.id)) + 1 : 1;
  if (!record.sort_order) record.sort_order = videos.length > 0 ? Math.max(...videos.map(v => v.sort_order ?? 0)) + 1 : 1;
  videos.push({ id: newId, ...record });
  writeJson(VIDEOS_FILE, videos);
  res.json({ success: true, id: newId, action: "created" });
});

app.post("/api/video_delete.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const id = parseInt(req.body?.id) || 0;
  if (id <= 0) return res.status(400).json({ error: "Invalid video ID" });
  const videos = loadVideos();
  const idx = videos.findIndex(v => v.id === id);
  if (idx === -1) return res.status(404).json({ error: "Video not found" });
  videos.splice(idx, 1);
  writeJson(VIDEOS_FILE, videos);
  res.json({ success: true, id });
});

// ── Franchises (Our Network) ───────────────────────────────────────────────────
function loadFranchises() {
  if (!fs.existsSync(FRANCHISES_FILE)) {
    writeJson(FRANCHISES_FILE, DEFAULT_FRANCHISES);
    return [...DEFAULT_FRANCHISES];
  }
  return readJson(FRANCHISES_FILE, []);
}

app.get("/api/franchises.php", (req, res) => {
  const franchises = loadFranchises();
  franchises.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id);
  res.json(franchises);
});

function franchisePhotoUpload(req, res, next) {
  uploadFranchise.single("photo")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message || "Photo upload failed" });
    next();
  });
}

app.post("/api/franchise_save.php", requireAdmin, franchisePhotoUpload, async (req, res) => {
  const body = req.body || {};
  if (!body.academy || !String(body.academy).trim()) return res.status(400).json({ error: "Academy name is required" });
  if (!body.head || !String(body.head).trim()) return res.status(400).json({ error: "Head name is required" });
  const franchises = loadFranchises();
  const id = parseInt(body.id) || 0;
  const uploadedPhoto = req.file ? `/uploads/franchises/${await optimizeUploadedImage(req.file)}` : "";
  const record = {
    head: String(body.head).trim(),
    academy: String(body.academy).trim(),
    area: String(body.area || "").trim(),
    city: String(body.city || "").trim(),
    sort_order: parseInt(body.sort_order) || 0,
  };
  if (id > 0) {
    const idx = franchises.findIndex(f => f.id === id);
    if (idx === -1) return res.status(404).json({ error: "Franchise not found" });
    const removePhoto = String(body.remove_photo || "") === "1";
    record.photo = uploadedPhoto || (removePhoto ? "" : String(body.photo || franchises[idx].photo || "").trim());
    franchises[idx] = { ...franchises[idx], ...record };
    writeJson(FRANCHISES_FILE, franchises);
    return res.json({ success: true, id, action: "updated" });
  }
  const newId = franchises.length > 0 ? Math.max(...franchises.map(f => f.id)) + 1 : 1;
  if (!record.sort_order) record.sort_order = franchises.length > 0 ? Math.max(...franchises.map(f => f.sort_order ?? 0)) + 1 : 1;
  record.photo = uploadedPhoto || String(body.photo || "").trim();
  franchises.push({ id: newId, ...record });
  writeJson(FRANCHISES_FILE, franchises);
  res.json({ success: true, id: newId, action: "created" });
});

app.post("/api/franchise_delete.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const id = parseInt(req.body?.id) || 0;
  if (id <= 0) return res.status(400).json({ error: "Invalid franchise ID" });
  const franchises = loadFranchises();
  const idx = franchises.findIndex(f => f.id === id);
  if (idx === -1) return res.status(404).json({ error: "Franchise not found" });
  franchises.splice(idx, 1);
  writeJson(FRANCHISES_FILE, franchises);
  res.json({ success: true, id });
});

// ── Gallery ───────────────────────────────────────────────────────────────────
app.get("/api/gallery.php", (req, res) => {
  const rows = readJson(GALLERY_FILE, []);
  const yearGroups = {}, categoryGroups = {};
  rows.forEach(row => {
    const item = { id: row.id, src: row.src, caption: row.caption, category: row.category || "", media_type: row.media_type || "image", uploaded_at: row.uploaded_at };
    if (row.display_type === "category") {
      const cat = row.category || "General";
      if (!categoryGroups[cat]) categoryGroups[cat] = { category: cat, items: [] };
      categoryGroups[cat].items.push(item);
    } else {
      const y = row.year || 0;
      if (!yearGroups[y]) yearGroups[y] = { year: y, items: [] };
      yearGroups[y].items.push(item);
    }
  });
  const sortedYears = Object.values(yearGroups).sort((a, b) => b.year - a.year);
  res.json({ year_groups: sortedYears, category_groups: Object.values(categoryGroups) });
});

app.post("/api/upload.php", uploadGallery.single("file"), (req, res) => {
  if (!checkAdmin(req, res)) return;
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const rows = readJson(GALLERY_FILE, []);
  const newId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
  const src = `/uploads/gallery/${req.file.filename}`;
  const isVideo = req.file.mimetype.startsWith("video/");
  const row = {
    id: newId, src, caption: req.body?.caption || "",
    year: parseInt(req.body?.year) || new Date().getFullYear(),
    category: req.body?.category || "",
    display_type: req.body?.display_type || "year",
    media_type: isVideo ? "video" : "image",
    uploaded_at: new Date().toISOString(),
  };
  rows.push(row);
  writeJson(GALLERY_FILE, rows);
  res.json({ success: true, id: newId, src, caption: row.caption, year: row.year, display_type: row.display_type, media_type: row.media_type, category: row.category });
});

app.post("/api/delete.php", (req, res) => {
  if (!checkAdmin(req, res)) return;

  // Support both single id and bulk ids array
  let ids = [];
  if (Array.isArray(req.body?.ids)) {
    ids = req.body.ids.map(v => parseInt(v)).filter(v => v > 0);
  } else {
    const id = parseInt(req.body?.id) || 0;
    if (id > 0) ids = [id];
  }
  if (ids.length === 0) return res.status(400).json({ error: "No valid image ID(s) provided" });

  const rows = readJson(GALLERY_FILE, []);
  const idSet = new Set(ids);
  const toRemove = rows.filter(r => idSet.has(r.id));
  if (toRemove.length === 0) return res.status(404).json({ error: "No matching images found" });

  const remaining = rows.filter(r => !idSet.has(r.id));
  writeJson(GALLERY_FILE, remaining);
  toRemove.forEach(removed => {
    const filePath = path.join(__dirname, "public", removed.src);
    try { fs.unlinkSync(filePath); } catch { }
  });
  res.json({ success: true, deleted: toRemove.map(r => r.id) });
});

// ── Home Images ───────────────────────────────────────────────────────────────
app.get("/api/home_images.php", (req, res) => {
  const rows = readJson(HOME_IMAGES_FILE, []);
  const hero = [], gallery = [], awards = [], founders = [];
  rows.forEach(r => {
    const item = { id: r.id, src: r.src, caption: r.caption, sort_order: r.sort_order || 0, uploaded_at: r.uploaded_at };
    if (r.section === "hero") hero.push(item);
    else if (r.section === "gallery") gallery.push(item);
    else if (r.section === "awards") awards.push(item);
    else founders.push(item);
  });
  res.json({ hero, gallery, awards, founders });
});

app.post("/api/home_images.php", uploadHome.single("image"), async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const section = req.body?.section || "";
  if (!["hero", "gallery", "awards", "founders"].includes(section))
    return res.status(400).json({ error: "Invalid section" });
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const rows = readJson(HOME_IMAGES_FILE, []);
  const limits = { hero: 5, gallery: 10, awards: 9, founders: 4 };
  const current = rows.filter(r => r.section === section).length;
  if (current >= limits[section])
    return res.status(400).json({ error: `Maximum ${limits[section]} images allowed for this section` });
  const newId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
  const src = `/uploads/home/${await optimizeUploadedImage(req.file)}`;
  const captions = { hero: "Hero Image", gallery: "Gallery Image", awards: "Award Photo", founders: "Founder Photo" };
  const row = { id: newId, section, src, caption: req.body?.caption || captions[section], sort_order: current + 1, uploaded_at: new Date().toISOString() };
  rows.push(row);
  writeJson(HOME_IMAGES_FILE, rows);
  res.json({ success: true, id: newId, src, caption: row.caption });
});

app.delete("/api/home_images.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const id = parseInt(req.query?.id) || 0;
  if (id <= 0) return res.status(400).json({ error: "Invalid ID" });
  const rows = readJson(HOME_IMAGES_FILE, []);
  const idx = rows.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const [removed] = rows.splice(idx, 1);
  writeJson(HOME_IMAGES_FILE, rows);
  const filePath = path.join(__dirname, "public", removed.src);
  try { fs.unlinkSync(filePath); } catch { }
  res.json({ success: true });
});

// ── Enquiries ─────────────────────────────────────────────────────────────────
app.get("/api/enquiries.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const list = readJson(ENQUIRIES_FILE, []);
  const status = req.query?.status;
  const program = req.query?.program;
  let filtered = list;
  if (status && status !== "all") filtered = filtered.filter(e => e.status === status);
  if (program && program !== "all") filtered = filtered.filter(e => e.program === program);
  res.json(filtered);
});

app.post("/api/enquiries.php", (req, res) => {
  const body = req.body || {};
  if (body.id && body.status) {
    if (!checkAdmin(req, res)) return;
    const list = readJson(ENQUIRIES_FILE, []);
    const idx = list.findIndex(e => e.id === parseInt(body.id));
    if (idx !== -1) list[idx].status = body.status;
    writeJson(ENQUIRIES_FILE, list);
    return res.json({ success: true });
  }
  const { name, phone } = body;
  if (!name || !phone) return res.status(400).json({ error: "Name and phone are required" });
  const list = readJson(ENQUIRIES_FILE, []);
  const newId = list.length > 0 ? Math.max(...list.map(e => e.id)) + 1 : 1;
  list.unshift({ id: newId, name, phone, email: body.email || "", city: body.city || "", program: body.program || "", message: body.message || "", source: body.source || "website", status: "new", submitted_at: new Date().toISOString() });
  writeJson(ENQUIRIES_FILE, list);
  res.json({ success: true });
});

// ── Contact / Demo form (public) ──────────────────────────────────────────────
app.post("/api/contact.php", (req, res) => {
  const body = req.body || {};
  if (!body.name || !body.phone) return res.status(400).json({ error: "Name and phone are required" });
  const list = readJson(ENQUIRIES_FILE, []);
  const newId = list.length > 0 ? Math.max(...list.map(e => e.id)) + 1 : 1;
  list.unshift({ id: newId, name: body.name, phone: body.phone, email: body.email || "", city: body.city || "", program: body.program || "", message: body.message || "", source: "contact", status: "new", submitted_at: new Date().toISOString() });
  writeJson(ENQUIRIES_FILE, list);
  res.json({ success: true });
});

app.post("/api/demo.php", (req, res) => {
  const body = req.body || {};
  if (!body.name || !body.phone) return res.status(400).json({ error: "Name and phone are required" });
  const list = readJson(ENQUIRIES_FILE, []);
  const newId = list.length > 0 ? Math.max(...list.map(e => e.id)) + 1 : 1;
  list.unshift({ id: newId, name: body.name, phone: body.phone, email: body.email || "", city: body.city || "", program: body.program || "", message: body.message || "", source: "demo", status: "new", submitted_at: new Date().toISOString() });
  writeJson(ENQUIRIES_FILE, list);
  res.json({ success: true });
});

// ── Portal Users ──────────────────────────────────────────────────────────────
function hashPw(pw) {
  return crypto.createHash("sha256").update(pw + "rabbi_salt").digest("hex");
}

// Uppercase alphanumeric token from the first word of a string ("Mumbai Andheri" -> "MUMBAI").
function portalSlug(s) {
  const first = String(s || "").trim().split(/\s+/)[0] || "";
  return first.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Unique center login id <FIRSTWORD>; on collision append -01, -02, …
function generateCenterId(users, name) {
  const base = portalSlug(name) || "CENTER";
  if (!users.find(u => u.login_id === base)) return base;
  let i = 1;
  let candidate;
  do {
    candidate = `${base}-${String(i).padStart(2, "0")}`;
    i++;
  } while (users.find(u => u.login_id === candidate));
  return candidate;
}

app.get("/api/portal_admin.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const users = readJson(PORTAL_USERS_FILE, []);
  res.json(
    users
      .filter(u => !u.role || u.role === "franchise")
      .map(u => ({ login_id: u.login_id, name: u.name, email: u.email || "", whatsapp: u.whatsapp || "", photo: u.photo || "", created_at: u.created_at, password: u.plain_password || "" }))
  );
});

app.post("/api/portal_admin.php", (req, res, next) => {
  if (!checkAdmin(req, res)) return;
  next();
}, centerPhotoUpload, async (req, res) => {
  const { name, password, email, whatsapp } = req.body || {};
  if (!name || !password) {
    if (req.file) { try { fs.unlinkSync(req.file.path); } catch { } }
    return res.status(400).json({ error: "name and password are required" });
  }
  const photo = req.file ? `/uploads/centers/${await optimizeUploadedImage(req.file)}` : "";
  const users = readJson(PORTAL_USERS_FILE, []);
  const center_id = generateCenterId(users.filter(u => !u.role || u.role === "franchise"), name);
  users.push({ login_id: center_id, name, email: email || "", whatsapp: whatsapp || "", photo, password_hash: hashPw(password), plain_password: password, role: "franchise", center_id, created_at: new Date().toISOString() });
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("center_created", "admin", "admin", `${name} (${center_id})`, `Email: ${email || "—"}`);
  res.json({ success: true, login_id: center_id, center_id });
});

app.put("/api/portal_admin.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const { login_id, password } = req.body || {};
  if (!login_id || !password)
    return res.status(400).json({ error: "login_id and password are required" });
  if (password.length < 6)
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  const users = readJson(PORTAL_USERS_FILE, []);
  const idx = users.findIndex(u => u.login_id === login_id);
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  const cname = users[idx].name || login_id;
  users[idx].password_hash = hashPw(password);
  users[idx].plain_password = password;
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("center_pw_reset", "admin", "admin", `${cname} (${login_id})`, "Password reset by admin");
  res.json({ success: true });
});

// ── Admin: update center details (name / email / whatsapp) ────────────────────
app.patch("/api/portal_admin.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const { login_id, name, email, whatsapp } = req.body || {};
  if (!login_id) return res.status(400).json({ error: "login_id is required" });
  const users = readJson(PORTAL_USERS_FILE, []);
  const idx = users.findIndex(u => u.login_id === login_id && u.role === "franchise");
  if (idx === -1) return res.status(404).json({ error: "Franchise not found" });
  if (name !== undefined) users[idx].name = String(name).trim();
  if (email !== undefined) users[idx].email = String(email).trim();
  if (whatsapp !== undefined) users[idx].whatsapp = String(whatsapp).trim();
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("center_updated", "admin", "admin", `${users[idx].name} (${login_id})`, "Details updated by admin");
  res.json({ success: true });
});

// ── Franchise self profile (view / update own photo) ─────────────────────────
app.get("/api/portal_profile.php", (req, res) => {
  const claims = portalAuth(req, res, "franchise");
  if (!claims) return;
  const users = readJson(PORTAL_USERS_FILE, []);
  const u = users.find(x => x.login_id === claims.login_id);
  if (!u) return res.status(404).json({ error: "User not found" });
  res.json({ login_id: u.login_id, name: u.name, email: u.email || "", whatsapp: u.whatsapp || "", photo: u.photo || "" });
});

app.post("/api/portal_profile.php", (req, res, next) => {
  const claims = portalAuth(req, res, "franchise");
  if (!claims) return;
  req.portalClaims = claims;
  next();
}, centerPhotoUpload, async (req, res) => {
  const claims = req.portalClaims;
  const users = readJson(PORTAL_USERS_FILE, []);
  const idx = users.findIndex(x => x.login_id === claims.login_id);
  if (idx === -1) {
    if (req.file) { try { fs.unlinkSync(req.file.path); } catch { } }
    return res.status(404).json({ error: "User not found" });
  }
  const removePhoto = String(req.body?.remove_photo || "") === "1";
  const changes = [];
  // Text detail updates (name, email, whatsapp)
  for (const f of ["name", "email", "whatsapp"]) {
    if (req.body?.[f] !== undefined) {
      const v = String(req.body[f]).trim();
      if (f === "name" && !v) return res.status(400).json({ error: "Name cannot be empty" });
      if (users[idx][f] !== v) { users[idx][f] = v; changes.push(f); }
    }
  }
  if (req.file) {
    users[idx].photo = `/uploads/centers/${await optimizeUploadedImage(req.file)}`;
    changes.push("photo");
  } else if (removePhoto) {
    users[idx].photo = "";
    changes.push("photo removed");
  }
  if (!changes.length) {
    return res.status(400).json({ error: "No changes provided" });
  }
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("center_profile_updated", claims.login_id, "franchise", claims.login_id, `Updated: ${changes.join(", ")}`);
  res.json({ success: true, photo: users[idx].photo, name: users[idx].name, email: users[idx].email, whatsapp: users[idx].whatsapp });
});

app.delete("/api/portal_admin.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const { center_id } = req.body || {};
  if (!center_id) return res.status(400).json({ error: "center_id is required" });
  const users = readJson(PORTAL_USERS_FILE, []);
  const idx = users.findIndex(u => u.login_id === center_id && u.role === "franchise");
  if (idx === -1) return res.status(404).json({ error: "Franchise not found" });
  const cname = users[idx].name || center_id;

  // Cascade: remove all students in this center + their reports + their logins
  const students = readJson(PORTAL_STUDENTS_FILE, []);
  writeJson(PORTAL_STUDENTS_FILE, students.filter(s => s.center_id !== center_id));
  const reports = readJson(PORTAL_REPORTS_FILE, []);
  writeJson(PORTAL_REPORTS_FILE, reports.filter(r => r.center_id !== center_id));
  const remainingUsers = users.filter(u =>
    !(u.center_id === center_id && u.role === "student") && u.login_id !== center_id
  );
  writeJson(PORTAL_USERS_FILE, remainingUsers);

  auditLog("center_deleted", "admin", "admin", `${cname} (${center_id})`, "Center and all of its students removed by admin");
  res.json({ success: true });
});

// ════════════════════════════════════════════════════════════════════════════════
// STUDENT PORTAL — dev shim (mirrors PHP endpoints with JSON file storage)
// ════════════════════════════════════════════════════════════════════════════════

// ── Pure-Node XLSX helpers (no external deps) ─────────────────────────────────
const CRC32_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c;
  }
  return t;
})();
function crc32buf(buf) {
  let crc = 0xFFFFFFFF;
  for (const b of buf) crc = CRC32_TABLE[(crc ^ b) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function createZipStore(entries) {
  // entries = [{name:string, data:Buffer}]  — all stored uncompressed
  const parts = [], cdParts = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nb = Buffer.from(name, "utf8");
    const crc = crc32buf(data);
    const lfh = Buffer.alloc(30 + nb.length);
    lfh.writeUInt32LE(0x04034B50, 0); lfh.writeUInt16LE(20, 4); lfh.writeUInt16LE(0, 6);
    lfh.writeUInt16LE(0, 8); lfh.writeUInt16LE(0, 10); lfh.writeUInt16LE(0, 12);
    lfh.writeUInt32LE(crc, 14); lfh.writeUInt32LE(data.length, 18); lfh.writeUInt32LE(data.length, 22);
    lfh.writeUInt16LE(nb.length, 26); lfh.writeUInt16LE(0, 28); nb.copy(lfh, 30);
    const cdh = Buffer.alloc(46 + nb.length);
    cdh.writeUInt32LE(0x02014B50, 0); cdh.writeUInt16LE(20, 4); cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0, 8); cdh.writeUInt16LE(0, 10); cdh.writeUInt16LE(0, 12); cdh.writeUInt16LE(0, 14);
    cdh.writeUInt32LE(crc, 16); cdh.writeUInt32LE(data.length, 20); cdh.writeUInt32LE(data.length, 24);
    cdh.writeUInt16LE(nb.length, 28); cdh.writeUInt16LE(0, 30); cdh.writeUInt16LE(0, 32);
    cdh.writeUInt16LE(0, 34); cdh.writeUInt16LE(0, 36); cdh.writeUInt32LE(0, 38); cdh.writeUInt32LE(offset, 42);
    nb.copy(cdh, 46);
    parts.push(lfh, data); cdParts.push(cdh);
    offset += lfh.length + data.length;
  }
  const cd = Buffer.concat(cdParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054B50, 0); eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cd.length, 12); eocd.writeUInt32LE(offset, 16); eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...parts, cd, eocd]);
}
function generateXlsxBuffer(rows) {
  // rows = [[...cells]]
  const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const xmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  let sheetXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  sheetXml += '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
  rows.forEach((row, ri) => {
    sheetXml += `<row r="${ri + 1}">`;
    row.forEach((cell, ci) => {
      const col = alpha[ci] || "A";
      sheetXml += `<c r="${col}${ri + 1}" t="inlineStr"><is><t>${xmlEsc(cell)}</t></is></c>`;
    });
    sheetXml += "</row>";
  });
  sheetXml += "</sheetData></worksheet>";
  const ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>';
  const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
  const wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Students" sheetId="1" r:id="rId1"/></sheets></workbook>';
  const wbR = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>';
  const entries = [
    { name: "[Content_Types].xml", data: Buffer.from(ct, "utf8") },
    { name: "_rels/.rels", data: Buffer.from(rels, "utf8") },
    { name: "xl/workbook.xml", data: Buffer.from(wb, "utf8") },
    { name: "xl/_rels/workbook.xml.rels", data: Buffer.from(wbR, "utf8") },
    { name: "xl/worksheets/sheet1.xml", data: Buffer.from(sheetXml, "utf8") },
  ];
  return createZipStore(entries);
}
function parseXlsxBuffer(buf) {
  // Minimal XLSX parser: reads ZIP entries, handles STORE(0) and DEFLATE(8)
  // Find End-of-Central-Directory
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf[i] === 0x50 && buf[i + 1] === 0x4B && buf[i + 2] === 0x05 && buf[i + 3] === 0x06) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error("Not a valid ZIP/XLSX file");
  const cdOff = buf.readUInt32LE(eocd + 16);
  const cdCnt = buf.readUInt16LE(eocd + 10);
  const entries = {};
  let pos = cdOff;
  for (let i = 0; i < cdCnt; i++) {
    if (buf.readUInt32LE(pos) !== 0x02014B50) break;
    const comp = buf.readUInt16LE(pos + 10);
    const csize = buf.readUInt32LE(pos + 20);
    const fnLen = buf.readUInt16LE(pos + 28);
    const exLen = buf.readUInt16LE(pos + 30);
    const cmtLen = buf.readUInt16LE(pos + 32);
    const lhOff = buf.readUInt32LE(pos + 42);
    const name = buf.slice(pos + 46, pos + 46 + fnLen).toString("utf8");
    pos += 46 + fnLen + exLen + cmtLen;
    const lhFnLen = buf.readUInt16LE(lhOff + 26);
    const lhExLen = buf.readUInt16LE(lhOff + 28);
    const dataOff = lhOff + 30 + lhFnLen + lhExLen;
    const compressed = buf.slice(dataOff, dataOff + csize);
    try {
      entries[name] = comp === 8
        ? zlib.inflateRawSync(compressed).toString("utf8")
        : compressed.toString("utf8");
    } catch { entries[name] = ""; }
  }
  // Parse shared strings
  const shared = [];
  if (entries["xl/sharedStrings.xml"]) {
    const ss = entries["xl/sharedStrings.xml"];
    for (const m of ss.matchAll(/<si>[\s\S]*?<\/si>/g)) {
      const t = [...m[0].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join("");
      shared.push(t.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)));
    }
  }
  // Parse sheet
  const sheetKey = Object.keys(entries).find(k => /xl\/worksheets\/sheet\d/.test(k)) || "xl/worksheets/sheet1.xml";
  const sheet = entries[sheetKey] || "";
  const rows = [];
  for (const rowM of sheet.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    let maxCol = 0;
    for (const cellM of rowM[1].matchAll(/<c\s[^>]*r="([A-Z]+)\d+"[^>]*>([\s\S]*?)<\/c>/g)) {
      const col = cellM[1].split("").reduce((a, c) => a * 26 + (c.charCodeAt(0) - 64), 0) - 1;
      maxCol = Math.max(maxCol, col);
      const full = cellM[0];
      let val = "";
      if (/t="s"/.test(full)) { const v = (full.match(/<v>([\s\S]*?)<\/v>/) || [])[1]; val = shared[+v] || ""; }
      else if (/t="inlineStr"/.test(full)) { val = (full.match(/<t[^>]*>([\s\S]*?)<\/t>/) || [])[1] || ""; }
      else { val = (full.match(/<v>([\s\S]*?)<\/v>/) || [])[1] || ""; }
      cells[col] = val.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
    }
    if (!Object.keys(cells).length) continue;
    const row = [];
    for (let c = 0; c <= maxCol; c++) row.push(cells[c] || "");
    rows.push(row);
  }
  return rows;
}

// ── Token helpers (dev-only — no real security) ──────────────────────────────
function portalTokenCreate(claims) {
  const now = Math.floor(Date.now() / 1000);
  return "dev." + Buffer.from(JSON.stringify({ ...claims, iat: now, exp: now + 43200 })).toString("base64");
}
function portalTokenVerify(token) {
  if (!token) return null;
  try {
    const raw = token.startsWith("dev.") ? token.slice(4) : token;
    return JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
  } catch { return null; }
}
function portalAuth(req, res, requiredRole) {
  const auth = req.headers["authorization"] || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  const claims = m ? portalTokenVerify(m[1]) : null;
  if (!claims) { res.status(401).json({ error: "Unauthorized — please log in" }); return null; }
  if (requiredRole && claims.role !== requiredRole) { res.status(403).json({ error: "Access denied" }); return null; }
  return claims;
}

function portalAuthOrAdmin(req, res, requiredRole) {
  const adminPw = req.headers["x-admin-password"] || "";
  if (adminPw && adminPw === ADMIN_PASSWORD) {
    return { role: "admin", login_id: "admin", center_id: null };
  }
  return portalAuth(req, res, requiredRole);
}

// ── generateEnrollmentNo — Student ID ─────────────────────────────────────────
// Format: <FIRSTNAME>-<NN>  e.g. ETADA-01 (no center prefix; globally unique).
function generateEnrollmentNo(students, center_id, name) {
  const first = (String(name || "").trim().split(/\s+/)[0] || "STUDENT")
    .toUpperCase().replace(/[^A-Z0-9]/g, "") || "STUDENT";
  const taken = new Set(students.map(s => String(s.enrollment_no || "")));
  let n = 1;
  let candidate = `${first}-${String(n).padStart(2, "0")}`;
  while (taken.has(candidate)) {
    n++;
    candidate = `${first}-${String(n).padStart(2, "0")}`;
  }
  return candidate;
}

// ── clamp helper ──────────────────────────────────────────────────────────────
const clampInt = (v, max) => Math.max(0, Math.min(max, parseInt(v) || 0));
// Like clampInt but keeps decimals (e.g. 1.3, 1.4), rounded to 2 dp.
const clampDec = (v, max) => Math.max(0, Math.min(max, Math.round((parseFloat(v) || 0) * 100) / 100));

// ── nextId helper (for reports/videos/notifications) ─────────────────────────
function nextId(arr) {
  return arr.reduce((m, r) => Math.max(m, r.id || 0), 0) + 1;
}

// ── Audit log helper ──────────────────────────────────────────────────────────
function auditLog(action, actor_id, actor_role, target, detail) {
  try {
    const logs = readJson(PORTAL_AUDIT_FILE, []);
    const id = nextId(logs);
    logs.push({ id, action, actor_id: actor_id || "", actor_role: actor_role || "", target: target || "", detail: detail || "", created_at: new Date().toISOString() });
    if (logs.length > 5000) logs.splice(0, logs.length - 5000);
    writeJson(PORTAL_AUDIT_FILE, logs);
  } catch (_) { }
}

// ── Portal: audit log (admin read) ────────────────────────────────────────────
app.get("/api/portal_audit.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  let logs = readJson(PORTAL_AUDIT_FILE, []).slice().reverse();
  const actionFilter = (req.query.action || "").trim();
  const roleFilter = (req.query.role || "").trim();
  const search = (req.query.search || "").toLowerCase().trim();
  const dateFrom = (req.query.date_from || "").trim();
  const dateTo = (req.query.date_to || "").trim();
  if (actionFilter) logs = logs.filter(l => l.action === actionFilter);
  if (roleFilter) logs = logs.filter(l => l.actor_role === roleFilter);
  if (search) logs = logs.filter(l =>
    (l.actor_id || "").toLowerCase().includes(search) ||
    (l.target || "").toLowerCase().includes(search) ||
    (l.detail || "").toLowerCase().includes(search)
  );
  if (dateFrom) logs = logs.filter(l => l.created_at >= dateFrom);
  if (dateTo) logs = logs.filter(l => l.created_at <= dateTo + "T23:59:59.999Z");
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const per_page = Math.min(100, Math.max(10, parseInt(req.query.per_page) || 50));
  const total = logs.length;
  const data = logs.slice((page - 1) * per_page, page * per_page);
  res.json({ data, total, page, per_page });
});

// ── Portal: login ─────────────────────────────────────────────────────────────
app.post("/api/portal_auth.php", (req, res) => {
  const { login_id, password, role } = req.body || {};
  if (!login_id || !password || !role)
    return res.status(400).json({ error: "login_id, password, and role are required" });

  const users = readJson(PORTAL_USERS_FILE, []);
  const user = users.find(u => u.login_id === login_id.trim() && u.role === role);
  if (!user)
    return res.status(401).json({ error: "Invalid credentials" });

  if (user.password_hash !== hashPw(password))
    return res.status(401).json({ error: "Invalid credentials" });

  const claims = {
    role: user.role,
    login_id: user.login_id,
    name: user.name,
    center_id: user.center_id || user.login_id,
  };
  const token = portalTokenCreate(claims);
  auditLog("login", login_id.trim(), role, `${user.name} (${login_id.trim()})`, `Role: ${role}`);
  res.json({ success: true, token, ...claims });
});

// ── Portal: current-user profile ─────────────────────────────────────────────
app.get("/api/portal_me.php", (req, res) => {
  const claims = portalAuth(req, res);
  if (!claims) return;

  if (claims.role === "student") {
    const students = readJson(PORTAL_STUDENTS_FILE, []);
    const student = students.find(s => s.enrollment_no === claims.login_id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    return res.json(student);
  }

  if (claims.role === "franchise") {
    const users = readJson(PORTAL_USERS_FILE, []);
    const user = users.find(u => u.login_id === claims.login_id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json({ login_id: user.login_id, name: user.name, email: user.email || "", center_id: user.center_id || user.login_id });
  }

  res.status(403).json({ error: "Access denied" });
});

// ── Portal: student self-update (mobile, email, address, family, photo) ───────
app.post("/api/portal_me.php", uploadStudentPhoto.single("photo"), (req, res) => {
  const claims = portalAuth(req, res, "student");
  if (!claims) return;
  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const idx = students.findIndex(s => s.enrollment_no === claims.login_id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });

  const body = req.body || {};
  const mobile = (body.mobile || "").trim();
  const email = (body.email || "").trim();
  const address = (body.address || "").trim();
  const parent_name = (body.parent_name || "").trim();
  const parent_contact = (body.parent_contact || "").trim();
  const father_name = (body.father_name || "").trim();
  const mother_contact = (body.mother_contact || "").trim();

  const changes = [];
  if (mobile && mobile !== students[idx].mobile) { students[idx].mobile = mobile; changes.push(`Mobile: ${mobile}`); }
  if (email !== undefined && email !== students[idx].email) { students[idx].email = email; if (email) changes.push(`Email: ${email}`); }
  if (address && address !== students[idx].address) { students[idx].address = address; changes.push("Address updated"); }
  if (parent_name !== undefined) { students[idx].parent_name = parent_name; if (parent_name) changes.push(`Guardian: ${parent_name}`); }
  if (parent_contact !== undefined) { students[idx].parent_contact = parent_contact; }
  if (father_name && father_name !== students[idx].father_name) { students[idx].father_name = father_name; changes.push(`Father: ${father_name}`); }
  if (mother_contact && mother_contact !== students[idx].mother_contact) { students[idx].mother_contact = mother_contact; }

  if (req.file) {
    students[idx].photo = req.file.filename;
    changes.push("Profile photo updated");
  }

  students[idx].updated_at = new Date().toISOString();
  writeJson(PORTAL_STUDENTS_FILE, students);
  auditLog("student_profile_updated", claims.login_id, "student",
    `${students[idx].name} (${claims.login_id})`,
    changes.length ? changes.join(", ") : "No changes"
  );
  res.json({ success: true, student: students[idx] });
});

// ── Portal: change password ───────────────────────────────────────────────────
app.post("/api/portal_change_password.php", (req, res) => {
  const claims = portalAuth(req, res);
  if (!claims) return;
  const { current_password, new_password } = req.body || {};
  if (!current_password || !new_password)
    return res.status(400).json({ error: "current_password and new_password are required" });
  if (new_password.length < 6)
    return res.status(400).json({ error: "New password must be at least 6 characters" });

  const users = readJson(PORTAL_USERS_FILE, []);
  const idx = users.findIndex(u => u.login_id === claims.login_id && u.role === claims.role);
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  if (users[idx].password_hash !== hashPw(current_password))
    return res.status(401).json({ error: "Current password is incorrect" });

  users[idx].password_hash = hashPw(new_password);
  users[idx].plain_password = new_password;
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("password_changed", claims.login_id, claims.role, claims.login_id, "Self-service password change");
  res.json({ success: true });
});

// ── Portal: students (franchise + admin) ───────────────────────────────────────
app.get("/api/portal_students.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const users = readJson(PORTAL_USERS_FILE, []);

  if (claims.role === "admin") {
    const center_id = (req.query.center_id || "").trim();
    let rows = center_id ? students.filter(s => s.center_id === center_id) : students;
    rows = rows.map(s => {
      const pu = users.find(u => u.login_id === s.center_id && u.role === "franchise");
      const su = users.find(u => u.login_id === s.enrollment_no && u.role === "student");
      return { ...s, center_name: pu ? pu.name : s.center_id, password: su ? (su.plain_password || "") : "" };
    }).sort((a, b) => (b.created_at || "") < (a.created_at || "") ? -1 : 1);

    if (req.query.page !== undefined) {
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const per_page = Math.min(200, Math.max(10, parseInt(req.query.per_page) || 50));
      const total = rows.length;
      const data = rows.slice((page - 1) * per_page, page * per_page);
      return res.json({ data, total, page, per_page });
    }
    return res.json(rows);
  }

  const allUsers = readJson(PORTAL_USERS_FILE, []);
  const franchiseRows = students
    .filter(s => s.center_id === claims.center_id)
    .map(s => {
      const su = allUsers.find(u => u.login_id === s.enrollment_no && u.role === "student");
      return { ...s, password: su ? (su.plain_password || "") : "" };
    })
    .sort((a, b) => (b.created_at || "") < (a.created_at || "") ? -1 : 1);
  res.json(franchiseRows);
});

app.post("/api/portal_students.php", uploadStudentPhoto.single("photo"), (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const body = req.body || {};
  const center_id = claims.role === "admin"
    ? (body.center_id || "").trim()
    : claims.center_id;

  const enrollment_no = (body.enrollment_no || "").trim();
  const is_update = enrollment_no !== "";

  const name = (body.name || "").trim();
  const father_name = (body.father_name || "").trim();
  const mother_contact = (body.mother_contact || "").trim();
  const dob_str = (body.dob || "").trim();
  const mobile = (body.mobile || "").trim();
  const address = (body.address || "").trim();
  const blood_group = (body.blood_group || "").trim();
  const gender = (body.gender || "").trim();
  const level = (body.level || "").trim();
  const reg_no = (body.reg_no || "").trim();
  const email = (body.email || "").trim();
  const anniversary = (body.anniversary || "").trim();
  const parent_name = (body.parent_name || "").trim();
  const parent_contact = (body.parent_contact || "").trim();
  const notes = (body.notes || "").trim();
  const status = (body.status || "active").trim() || "active";
  const join_str = (body.join_date || "").trim();

  const missing = [];
  if (!name) missing.push("Student Name");
  if (!father_name) missing.push("Father Name");
  if (!mother_contact) missing.push("Mother Name");
  if (!dob_str) missing.push("Date of Birth");
  if (!mobile) missing.push("Mobile");
  if (!address) missing.push("Address");
  if (!gender) missing.push("Gender");
  if (!level) missing.push("Level");
  if (!reg_no) missing.push("Student Registration Number");
  if (missing.length) return res.status(400).json({ error: "Required: " + missing.join(", ") });

  if (!/^\d{10}$/.test(mobile)) return res.status(400).json({ error: "Mobile must be a 10-digit number" });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Invalid email address" });

  const dob_dt = new Date(dob_str);
  if (isNaN(dob_dt)) return res.status(400).json({ error: "Invalid date of birth" });
  const dob_fmt = dob_dt.toISOString().slice(0, 10);
  if (dob_fmt >= new Date().toISOString().slice(0, 10)) return res.status(400).json({ error: "Date of birth must be in the past" });

  let anniv_fmt = null;
  if (anniversary) {
    const a = new Date(anniversary);
    if (!isNaN(a)) anniv_fmt = a.toISOString().slice(0, 10);
  }

  const photo_name = req.file ? req.file.filename : "";

  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const users = readJson(PORTAL_USERS_FILE, []);

  // ── UPDATE ────────────────────────────────────────────────────────────────
  if (is_update) {
    const idx = students.findIndex(s => s.enrollment_no === enrollment_no && s.center_id === center_id);
    if (idx === -1) return res.status(404).json({ error: "Student not found" });
    const oldStudent = { ...students[idx] };
    Object.assign(students[idx], {
      name, father_name, mother_contact, dob: dob_fmt, mobile,
      anniversary: anniv_fmt, address, blood_group, gender,
      level, status, email: email || null, parent_name, parent_contact, notes, reg_no,
    });
    if (photo_name) students[idx].photo = photo_name;
    writeJson(PORTAL_STUDENTS_FILE, students);
    const uidx = users.findIndex(u => u.login_id === enrollment_no && u.role === "student");
    if (uidx !== -1) { users[uidx].name = name; writeJson(PORTAL_USERS_FILE, users); }
    const STU_LABELS = { name: "Name", level: "Level", status: "Status", mobile: "Mobile", email: "Email", address: "Address", dob: "DOB", father_name: "Father", mother_contact: "Mother Name", parent_name: "Guardian", parent_contact: "Guardian No.", gender: "Gender", blood_group: "Blood Group", notes: "Notes", anniversary: "Anniversary", reg_no: "Reg No." };
    const stuDiff = Object.entries(STU_LABELS).filter(([k]) => String(students[idx][k] ?? "") !== String(oldStudent[k] ?? "")).map(([k, label]) => `${label}: "${oldStudent[k] ?? "—"}"→"${students[idx][k] ?? "—"}"`);
    if (photo_name) stuDiff.push("Photo: updated");
    auditLog("student_updated", center_id, claims.role, `${name} (${enrollment_no})`, stuDiff.length ? stuDiff.join(" | ") : "No changes");
    const su = users.find(u => u.login_id === enrollment_no && u.role === "student");
    return res.json({ success: true, student: { ...students[idx], password: su ? (su.plain_password || "") : "" } });
  }

  // ── CREATE ────────────────────────────────────────────────────────────────
  const d = dob_dt;
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yy = d.getUTCFullYear();
  const custom_pass = (body.password || "").trim();
  const def_pass = custom_pass.length >= 6 ? custom_pass : `${dd}${mm}${yy}`;
  const join_date = join_str ? (new Date(join_str).toISOString().slice(0, 10)) : new Date().toISOString().slice(0, 10);

  const enrollment_no_new = generateEnrollmentNo(students, center_id, name);
  const newStudent = {
    enrollment_no: enrollment_no_new, name, center_id, level, status, reg_no,
    join_date, dob: dob_fmt, father_name, mother_contact, mobile,
    anniversary: anniv_fmt, photo: photo_name || null, address,
    blood_group, gender, parent_name, parent_contact, email: email || null, notes,
    created_at: new Date().toISOString(),
  };
  students.push(newStudent);
  writeJson(PORTAL_STUDENTS_FILE, students);

  users.push({
    login_id: enrollment_no_new, name, email: email || "", role: "student",
    center_id, password_hash: hashPw(def_pass), plain_password: def_pass, created_at: new Date().toISOString(),
  });
  writeJson(PORTAL_USERS_FILE, users);
  auditLog("student_created", center_id, claims.role, `${name} (${enrollment_no_new})`, `Level: ${level}, Center: ${center_id}`);
  res.json({ success: true, student: { ...newStudent, password: def_pass }, enrollment_no: enrollment_no_new, default_password: def_pass });
});

app.put("/api/portal_students.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });
  const body = req.body || {};
  const enrollment_no = (body.enrollment_no || "").trim();
  if (!enrollment_no) return res.status(400).json({ error: "enrollment_no is required" });

  const allowed = ["name", "level", "status", "notes", "father_name", "mother_contact", "mobile",
    "address", "blood_group", "gender", "parent_name", "parent_contact", "email", "reg_no"];
  const updates = {};
  for (const f of allowed) if (f in body) updates[f] = body[f];
  if (!Object.keys(updates).length) return res.status(400).json({ error: "No fields to update" });

  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const bodyCenter = (body.center_id || "").trim();
  const idx = claims.role === "admin"
    ? students.findIndex(s => s.enrollment_no === enrollment_no && (!bodyCenter || s.center_id === bodyCenter))
    : students.findIndex(s => s.enrollment_no === enrollment_no && s.center_id === claims.center_id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  const prevLevel = students[idx].level;
  Object.assign(students[idx], updates);
  writeJson(PORTAL_STUDENTS_FILE, students);
  if ("level" in updates && updates.level !== prevLevel) {
    auditLog("student_updated", claims.role === "admin" ? "admin" : claims.center_id, claims.role,
      `${students[idx].name || enrollment_no} (${enrollment_no})`,
      `Level: "${prevLevel || "—"}"→"${updates.level}"`);
  }
  res.json({ success: true });
});

app.delete("/api/portal_students.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });
  const body = req.body || {};
  const enrollment_no = (body.enrollment_no || "").trim();
  if (!enrollment_no) return res.status(400).json({ error: "enrollment_no is required" });

  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const idx = claims.role === "admin"
    ? students.findIndex(s => s.enrollment_no === enrollment_no)
    : students.findIndex(s => s.enrollment_no === enrollment_no && s.center_id === claims.center_id);
  if (idx === -1) return res.status(404).json({ error: "Student not found" });
  const sname = students[idx].name || enrollment_no;
  const scenter = students[idx].center_id || "";
  students.splice(idx, 1);
  writeJson(PORTAL_STUDENTS_FILE, students);
  auditLog("student_deleted", claims.role === "admin" ? "admin" : claims.center_id, claims.role, `${sname} (${enrollment_no})`, `Center: ${scenter}`);
  res.json({ success: true });
});

// ── Portal: bulk upload template (GET) + bulk create (POST) ──────────────────
app.get("/api/portal_students_upload.php", (req, res) => {
  const adminPw = req.headers["x-admin-password"] || "";
  const isAdmin = adminPw && adminPw === ADMIN_PASSWORD;
  const auth = req.headers["authorization"] || "";
  const m = auth.match(/^Bearer\s+(.+)$/i);
  const claims = m ? portalTokenVerify(m[1]) : null;
  if (!isAdmin && (!claims || claims.role !== "franchise"))
    return res.status(401).json({ error: "Unauthorized — please log in to download the template" });

  const TEMPLATE_ROWS = [
    ["Name", "Father Name", "Mother Name", "Date of Birth (DD/MM/YYYY)", "Mobile", "Gender", "Blood Group", "Address", "Level", "Email (optional)", "Anniversary (DD/MM/YYYY, optional)"],
    ["Arjun Kumar", "Ramesh Kumar", "Sunita Kumar", "15/04/2016", "9876543211", "Male", "B+", "12 MG Road Bengaluru", "Beginner", "", ""],
    ["Priya Sharma", "Anil Sharma", "Meena Sharma", "22/08/2015", "9876543213", "Female", "O+", "45 Park St Bengaluru", "Starter", "priya@example.com", "10/02/2008"],
  ];
  const xlsx = generateXlsxBuffer(TEMPLATE_ROWS);
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", 'attachment; filename="student_upload_template.xlsx"');
  res.setHeader("Content-Length", xlsx.length);
  res.send(xlsx);
});

app.post("/api/portal_students_upload.php", (req, res) => {
  const multerUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } }).single("file");
  multerUpload(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    const claims = portalAuthOrAdmin(req, res, "franchise");
    if (!claims) return;
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let center_id = claims.center_id;
    if (claims.role === "admin") {
      center_id = (req.body.center_id || "").trim();
      if (!center_id) return res.status(400).json({ error: "center_id is required" });
      const allUsers0 = readJson(PORTAL_USERS_FILE, []);
      if (!allUsers0.some(u => u.login_id === center_id && u.role === "franchise"))
        return res.status(404).json({ error: "Center not found" });
    }
    const ext = path.extname(req.file.originalname).toLowerCase();
    if (![".csv", ".txt", ".xlsx"].includes(ext))
      return res.status(400).json({ error: "Only CSV (.csv) or Excel (.xlsx) files are supported" });

    // Parse rows from file
    let allRows;
    if (ext === ".xlsx") {
      try { allRows = parseXlsxBuffer(req.file.buffer); }
      catch (e) { return res.status(400).json({ error: "Could not read XLSX file: " + e.message }); }
    } else {
      const text = req.file.buffer.toString("utf8");
      const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l);
      const parseRow = (line) => {
        const cols = []; let cur = "", inQ = false;
        for (const ch of line) {
          if (ch === '"') { inQ = !inQ; }
          else if (ch === "," && !inQ) { cols.push(cur); cur = ""; }
          else cur += ch;
        }
        cols.push(cur); return cols;
      };
      allRows = lines.map(parseRow);
    }
    if (!allRows || allRows.length <= 1) return res.status(400).json({ error: "The file has no data rows." });

    const dataLines = allRows.slice(1);
    const students = readJson(PORTAL_STUDENTS_FILE, []);
    const users = readJson(PORTAL_USERS_FILE, []);
    const added = [], skipped = [];

    for (let i = 0; i < dataLines.length; i++) {
      const row = dataLines[i];
      const rnum = i + 2;
      const name = (row[0] || "").trim();
      const father_name = (row[1] || "").trim();
      const mother_contact = (row[2] || "").trim();
      const dob_raw = (row[3] || "").trim();
      const mobile = (row[4] || "").trim();
      const gender = (row[5] || "").trim();
      const blood_group = (row[6] || "").trim();
      const address = (row[7] || "").trim();
      const level = (row[8] || "Beginner").trim() || "Beginner";
      const email = (row[9] || "").trim();
      const anniv_raw = (row[10] || "").trim();

      const req2 = [];
      if (!name) req2.push("Name");
      if (!father_name) req2.push("Father Name");
      if (!mother_contact) req2.push("Mother Name");
      if (!dob_raw) req2.push("Date of Birth");
      if (!mobile) req2.push("Mobile");
      if (!address) req2.push("Address");
      if (!gender) req2.push("Gender");
      if (req2.length) { skipped.push({ row: rnum, name: name || "(blank)", reason: "Missing: " + req2.join(", ") }); continue; }

      // Parse DD/MM/YYYY or YYYY-MM-DD
      let dob_dt = null;
      const dobMatch = dob_raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (dobMatch) dob_dt = new Date(`${dobMatch[3]}-${dobMatch[2].padStart(2, "0")}-${dobMatch[1].padStart(2, "0")}`);
      if (!dob_dt || isNaN(dob_dt)) dob_dt = new Date(dob_raw);
      if (isNaN(dob_dt)) { skipped.push({ row: rnum, name, reason: `Invalid Date of Birth: "${dob_raw}" — use DD/MM/YYYY` }); continue; }

      const dob_fmt = dob_dt.toISOString().slice(0, 10);
      const dd = String(dob_dt.getUTCDate()).padStart(2, "0");
      const mm_d = String(dob_dt.getUTCMonth() + 1).padStart(2, "0");
      const yy_d = dob_dt.getUTCFullYear();
      const def_pass = `${dd}${mm_d}${yy_d}`;

      let anniv_fmt = null;
      if (anniv_raw) {
        const am = anniv_raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (am) { const a = new Date(`${am[3]}-${am[2].padStart(2, "0")}-${am[1].padStart(2, "0")}`); if (!isNaN(a)) anniv_fmt = a.toISOString().slice(0, 10); }
        else { const a = new Date(anniv_raw); if (!isNaN(a)) anniv_fmt = a.toISOString().slice(0, 10); }
      }

      const enrollment_no = generateEnrollmentNo(students, center_id, name);
      const newStudent = {
        enrollment_no, name, center_id, level, status: "active", reg_no: "",
        join_date: new Date().toISOString().slice(0, 10), dob: dob_fmt,
        father_name, mother_contact, mobile, anniversary: anniv_fmt,
        photo: null, address, blood_group, gender,
        parent_name: "", parent_contact: "", email: email || null, notes: "",
        created_at: new Date().toISOString(),
      };
      students.push(newStudent);
      users.push({
        login_id: enrollment_no, name, email: email || "", role: "student",
        center_id, password_hash: hashPw(def_pass), plain_password: def_pass, created_at: new Date().toISOString(),
      });
      added.push({ row: rnum, name, enrollment_no, default_password: def_pass });
    }

    writeJson(PORTAL_STUDENTS_FILE, students);
    writeJson(PORTAL_USERS_FILE, users);
    auditLog("bulk_upload", center_id, claims.role, `${added.length} students added`, `Skipped: ${skipped.length}, Center: ${center_id}`);
    res.json({ success: true, added_count: added.length, skipped_count: skipped.length, added, skipped });
  });
});

// ── Portal: reports ───────────────────────────────────────────────────────────
app.get("/api/portal_reports.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const reports = readJson(PORTAL_REPORTS_FILE, []);
  const students = readJson(PORTAL_STUDENTS_FILE, []);

  if (claims.role === "admin") {
    const center_id = (req.query.center_id || "").trim();
    const enrollment_no = (req.query.enrollment_no || "").trim();
    let rows = reports.slice(0, 1000);
    if (center_id) rows = rows.filter(r => r.center_id === center_id);
    if (enrollment_no) rows = rows.filter(r => r.enrollment_no === enrollment_no);
    rows = rows.map(r => {
      const stu = students.find(s => s.enrollment_no === r.enrollment_no);
      return { ...r, student_name: stu ? stu.name : "" };
    });
    return res.json(rows.sort((a, b) => b.report_date < a.report_date ? -1 : 1));
  }

  if (claims.role === "student") {
    return res.json(
      reports.filter(r => r.enrollment_no === claims.login_id)
        .sort((a, b) => b.report_date < a.report_date ? -1 : 1)
    );
  }

  if (claims.role === "franchise") {
    const center_id = claims.center_id;
    const enrollment_no = (req.query.enrollment_no || "").trim();
    let rows;
    if (enrollment_no) {
      rows = reports.filter(r => r.enrollment_no === enrollment_no && r.center_id === center_id);
    } else {
      rows = reports.filter(r => r.center_id === center_id).slice(0, 500).map(r => {
        const stu = students.find(s => s.enrollment_no === r.enrollment_no);
        return { ...r, student_name: stu ? stu.name : "" };
      });
    }
    return res.json(rows.sort((a, b) => b.report_date < a.report_date ? -1 : 1));
  }

  res.status(403).json({ error: "Access denied" });
});

app.post("/api/portal_reports.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const body = req.body || {};
  const center_id = claims.role === "admin"
    ? (body.center_id || "").trim()
    : claims.center_id;
  if (!center_id) return res.status(400).json({ error: "center_id is required for admin" });

  const enrollment_no = (body.enrollment_no || "").trim();
  const report_date_raw = (body.report_date || "").trim();
  if (!enrollment_no || !report_date_raw)
    return res.status(400).json({ error: "Student and report date are required" });

  const report_date_dt = new Date(report_date_raw);
  if (isNaN(report_date_dt)) return res.status(400).json({ error: "Invalid report date" });
  const report_date = report_date_dt.toISOString().slice(0, 10);
  if (report_date > new Date().toISOString().slice(0, 10))
    return res.status(400).json({ error: "Report date cannot be in the future" });

  const students = readJson(PORTAL_STUDENTS_FILE, []);
  if (!students.find(s => s.enrollment_no === enrollment_no && s.center_id === center_id))
    return res.status(404).json({ error: "Student not found in center" });

  const attendance = (body.attendance || "present") === "absent" ? "absent" : "present";
  const pagework_type = (body.pagework_type || "class") === "homework" ? "homework" : "class";

  const reports = readJson(PORTAL_REPORTS_FILE, []);
  if (reports.find(r => r.enrollment_no === enrollment_no && r.report_date === report_date))
    return res.status(409).json({ error: `A report already exists for ${report_date}` });
  const id = nextId(reports);
  const newReport = {
    id, enrollment_no, center_id, report_date, attendance,
    sw_direct_view: clampDec(body.sw_direct_view ?? 0, 20),
    sw_indirect_view: clampDec(body.sw_indirect_view ?? 0, 20),
    sw_right_hand_writing: clampDec(body.sw_hand_writing ?? body.sw_right_hand_writing ?? 0, 20),
    sw_left_hand_writing: clampDec(body.sw_left_hand_writing ?? 0, 20),
    number_drop: clampDec(body.number_drop ?? 0, 999),
    decimal_drop: clampDec(body.decimal_drop ?? 0, 999),
    pagework_type,
    book_a_page: clampInt(body.book_a_page ?? 0, 100),
    book_b_page: clampInt(body.book_b_page ?? 0, 100),
    hw_book_a_page: clampInt(body.hw_book_a_page ?? 0, 100),
    hw_book_b_page: clampInt(body.hw_book_b_page ?? 0, 100),
    activity: (body.activity || "").trim(),
    created_at: new Date().toISOString(),
  };
  reports.push(newReport);
  writeJson(PORTAL_REPORTS_FILE, reports);
  const rptSubmitDetail = attendance === "present"
    ? `Attendance: present | DV: ${newReport.sw_direct_view} | IV: ${newReport.sw_indirect_view} | R-Hand: ${newReport.sw_right_hand_writing} | L-Hand: ${newReport.sw_left_hand_writing} | CW: A${newReport.book_a_page}/B${newReport.book_b_page} | HW: A${newReport.hw_book_a_page}/B${newReport.hw_book_b_page}${newReport.activity ? ` | Activity: ${newReport.activity}` : ""}`
    : `Attendance: absent`;
  auditLog("report_submitted", center_id, claims.role, `${enrollment_no} (${report_date})`, rptSubmitDetail);
  res.json({ success: true, id });
});

// Bulk report submission: one call saves reports for many students at once.
app.post("/api/portal_reports_bulk.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const body = req.body || {};
  const center_id = claims.role === "admin"
    ? (body.center_id || "").trim()
    : claims.center_id;
  if (!center_id) return res.status(400).json({ error: "center_id is required for admin" });

  const report_date_raw = (body.report_date || "").trim();
  if (!report_date_raw) return res.status(400).json({ error: "Report date is required" });
  const report_date_dt = new Date(report_date_raw);
  if (isNaN(report_date_dt)) return res.status(400).json({ error: "Invalid report date" });
  const report_date = report_date_dt.toISOString().slice(0, 10);
  if (report_date > new Date().toISOString().slice(0, 10))
    return res.status(400).json({ error: "Report date cannot be in the future" });

  const items = Array.isArray(body.reports) ? body.reports : [];
  if (items.length === 0) return res.status(400).json({ error: "No reports to submit" });
  if (items.length > 500) return res.status(400).json({ error: "Too many reports in one request" });

  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const reports = readJson(PORTAL_REPORTS_FILE, []);
  const existing = new Set(reports.filter(r => r.report_date === report_date).map(r => r.enrollment_no));

  const saved = [];
  const errors = [];
  const seen = new Set();
  for (const rawItem of items) {
    const item = (rawItem && typeof rawItem === "object" && !Array.isArray(rawItem)) ? rawItem : {};
    const enrollment_no = String(item.enrollment_no ?? "").trim();
    if (!enrollment_no) { errors.push("Missing enrollment number"); continue; }
    if (seen.has(enrollment_no)) { errors.push(`${enrollment_no}: duplicated in request`); continue; }
    seen.add(enrollment_no);
    if (!students.find(s => s.enrollment_no === enrollment_no && s.center_id === center_id)) {
      errors.push(`${enrollment_no}: student not found in center`); continue;
    }
    if (existing.has(enrollment_no)) {
      errors.push(`${enrollment_no}: report already exists for ${report_date}`); continue;
    }
    const attendance = (item.attendance || "present") === "absent" ? "absent" : "present";
    const newReport = {
      id: nextId(reports), enrollment_no, center_id, report_date, attendance,
      sw_direct_view: clampDec(item.sw_direct_view ?? 0, 20),
      sw_indirect_view: clampDec(item.sw_indirect_view ?? 0, 20),
      sw_right_hand_writing: clampDec(item.sw_hand_writing ?? item.sw_right_hand_writing ?? 0, 20),
      sw_left_hand_writing: clampDec(item.sw_left_hand_writing ?? 0, 20),
      number_drop: clampDec(item.number_drop ?? 0, 999),
      decimal_drop: clampDec(item.decimal_drop ?? 0, 999),
      pagework_type: (item.pagework_type || "class") === "homework" ? "homework" : "class",
      book_a_page: clampInt(item.book_a_page ?? 0, 100),
      book_b_page: clampInt(item.book_b_page ?? 0, 100),
      hw_book_a_page: clampInt(item.hw_book_a_page ?? 0, 100),
      hw_book_b_page: clampInt(item.hw_book_b_page ?? 0, 100),
      activity: (typeof item.activity === "string" || typeof item.activity === "number") ? String(item.activity).trim() : "",
      created_at: new Date().toISOString(),
    };
    reports.push(newReport);
    existing.add(enrollment_no);
    saved.push(enrollment_no);
  }

  if (saved.length > 0) {
    writeJson(PORTAL_REPORTS_FILE, reports);
    auditLog("report_submitted", center_id, claims.role,
      `Bulk (${report_date})`,
      `${saved.length} report(s) submitted: ${saved.join(", ")}${errors.length ? ` | ${errors.length} failed` : ""}`);
  }
  res.json({ success: errors.length === 0, saved: saved.length, errors });
});

app.put("/api/portal_reports.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const body = req.body || {};
  const id = parseInt(body.id) || 0;
  if (!id) return res.status(400).json({ error: "id is required" });

  const reports = readJson(PORTAL_REPORTS_FILE, []);
  const idx = reports.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: "Report not found" });

  const existing = reports[idx];
  if (claims.role === "franchise" && existing.center_id !== claims.center_id)
    return res.status(403).json({ error: "Access denied — report belongs to another center" });

  const attendance = (body.attendance || existing.attendance) === "absent" ? "absent" : "present";
  const pagework_type = (body.pagework_type || existing.pagework_type) === "homework" ? "homework" : "class";
  const report_date_raw = (body.report_date || existing.report_date || "").trim();
  const report_date_dt = new Date(report_date_raw);
  const report_date = isNaN(report_date_dt) ? existing.report_date : report_date_dt.toISOString().slice(0, 10);
  if (report_date > new Date().toISOString().slice(0, 10))
    return res.status(400).json({ error: "Report date cannot be in the future" });
  const dupEnroll = (body.enrollment_no || existing.enrollment_no).trim();
  if (reports.find(r => r.id !== id && r.enrollment_no === dupEnroll && r.report_date === report_date))
    return res.status(409).json({ error: `A report already exists for ${report_date}` });

  reports[idx] = {
    ...existing,
    report_date, attendance, pagework_type,
    enrollment_no: (body.enrollment_no || existing.enrollment_no).trim(),
    sw_direct_view: clampDec(body.sw_direct_view ?? existing.sw_direct_view, 20),
    sw_indirect_view: clampDec(body.sw_indirect_view ?? existing.sw_indirect_view, 20),
    sw_right_hand_writing: clampDec(body.sw_hand_writing ?? body.sw_right_hand_writing ?? existing.sw_right_hand_writing ?? existing.sw_hand_writing ?? 0, 20),
    sw_left_hand_writing: clampDec(body.sw_left_hand_writing ?? existing.sw_left_hand_writing ?? 0, 20),
    number_drop: clampDec(body.number_drop ?? existing.number_drop, 999),
    decimal_drop: clampDec(body.decimal_drop ?? existing.decimal_drop, 999),
    book_a_page: clampInt(body.book_a_page ?? existing.book_a_page, 100),
    book_b_page: clampInt(body.book_b_page ?? existing.book_b_page, 100),
    hw_book_a_page: clampInt(body.hw_book_a_page ?? existing.hw_book_a_page ?? 0, 100),
    hw_book_b_page: clampInt(body.hw_book_b_page ?? existing.hw_book_b_page ?? 0, 100),
    activity: body.activity !== undefined ? (body.activity || "").trim() : (existing.activity || ""),
    updated_at: new Date().toISOString(),
  };
  writeJson(PORTAL_REPORTS_FILE, reports);
  const RPT_LABELS = { report_date: "Date", attendance: "Attendance", sw_direct_view: "Direct View", sw_indirect_view: "Indirect View", sw_right_hand_writing: "Right Hand", sw_left_hand_writing: "Left Hand", pagework_type: "Page Type", book_a_page: "CW Book A", book_b_page: "CW Book B", hw_book_a_page: "HW Book A", hw_book_b_page: "HW Book B", activity: "Activity" };
  const rptDiff = Object.entries(RPT_LABELS).filter(([k]) => String(reports[idx][k] ?? "") !== String(existing[k] ?? "")).map(([k, label]) => `${label}: "${existing[k] ?? "—"}"→"${reports[idx][k] ?? "—"}"`);
  auditLog("report_updated", reports[idx].center_id, claims.role, `${reports[idx].enrollment_no} (${reports[idx].report_date})`, rptDiff.length ? rptDiff.join(" | ") : "No changes");
  res.json({ success: true, report: reports[idx] });
});

app.delete("/api/portal_reports.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const body = req.body || {};
  const id = parseInt(body.id) || 0;
  if (!id) return res.status(400).json({ error: "id is required" });

  const reports = readJson(PORTAL_REPORTS_FILE, []);
  const idx = reports.findIndex(r => r.id === id);
  if (idx === -1) return res.status(404).json({ error: "Report not found" });

  const existing = reports[idx];
  if (claims.role === "franchise" && existing.center_id !== claims.center_id)
    return res.status(403).json({ error: "Access denied — report belongs to another center" });

  reports.splice(idx, 1);
  writeJson(PORTAL_REPORTS_FILE, reports);
  auditLog("report_deleted", claims.role === "admin" ? "admin" : claims.center_id, claims.role, `${existing.enrollment_no} (${existing.report_date})`, `Center: ${existing.center_id}`);
  res.json({ success: true });
});

// ── Portal: learning videos ───────────────────────────────────────────────────
function purgeExpiredVideos() {
  const videos = readJson(PORTAL_LEARN_VIDEOS_FILE, []);
  const now = Date.now();
  const live = videos.filter(v => new Date(v.expires_at).getTime() > now);
  const dead = videos.filter(v => new Date(v.expires_at).getTime() <= now);
  dead.forEach(v => {
    const fp = path.join(UPLOADS_DIR, "videos", v.filename);
    try { fs.unlinkSync(fp); } catch { }
  });
  if (dead.length) writeJson(PORTAL_LEARN_VIDEOS_FILE, live);
  return live;
}

app.get("/api/portal_videos.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const videos = purgeExpiredVideos();

  const allStudents = readJson(PORTAL_STUDENTS_FILE, []);
  const nameOf = en => {
    const s = allStudents.find(x => x.enrollment_no === en);
    return s ? s.name : en;
  };
  const recipients = v => (v.students || []).map(en => ({ enrollment_no: en, name: nameOf(en) }));

  if (claims.role === "admin") {
    const rows = videos.map(v => ({
      id: v.id, center_id: v.center_id, title: v.title, filename: v.filename,
      uploaded_at: v.uploaded_at, expires_at: v.expires_at,
      url: `/uploads/videos/${v.filename}`, students_count: (v.students || []).length,
      recipients: recipients(v),
    }));
    return res.json(rows);
  }

  if (claims.role === "student") {
    const rows = videos
      .filter(v => (v.students || []).includes(claims.login_id))
      .map(v => ({ id: v.id, title: v.title, filename: v.filename, uploaded_at: v.uploaded_at, expires_at: v.expires_at, url: `/uploads/videos/${v.filename}` }));
    return res.json(rows);
  }

  if (claims.role === "franchise") {
    const rows = videos
      .filter(v => v.center_id === claims.center_id)
      .map(v => ({ id: v.id, title: v.title, filename: v.filename, uploaded_at: v.uploaded_at, expires_at: v.expires_at, url: `/uploads/videos/${v.filename}`, students: v.students || [], recipients: recipients(v) }));
    return res.json(rows);
  }

  res.status(403).json({ error: "Access denied" });
});

app.post("/api/portal_videos.php", uploadLearnVideo.single("file"), (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });

  const center_id = claims.role === "admin"
    ? (req.body.center_id || "").trim()
    : claims.center_id;
  if (!center_id) {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch { }
    return res.status(400).json({ error: "center_id is required for admin" });
  }

  if (!req.file) return res.status(400).json({ error: "No video file uploaded" });

  const title_raw = (req.body.title || "").trim();
  let studentsList = [];
  if (req.body.students) {
    try { studentsList = JSON.parse(req.body.students); }
    catch { studentsList = String(req.body.students).split(",").map(s => s.trim()).filter(Boolean); }
  }
  if (!Array.isArray(studentsList) || !studentsList.length)
    return res.status(400).json({ error: "Select at least one student" });

  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!["mp4", "webm", "mov", "m4v", "ogg"].includes(ext.slice(1)))
    return res.status(400).json({ error: "Video must be MP4, WEBM, MOV, M4V or OGG" });

  const allStudents = readJson(PORTAL_STUDENTS_FILE, []);
  const mapped = claims.role === "admin"
    ? studentsList.filter(en => allStudents.find(s => s.enrollment_no === en && s.center_id === center_id))
    : studentsList.filter(en => allStudents.find(s => s.enrollment_no === en && s.center_id === center_id));
  if (!mapped.length) {
    try { fs.unlinkSync(req.file.path); } catch { }
    return res.status(400).json({ error: "None of the selected students belong to this center" });
  }

  const videos = purgeExpiredVideos();
  const id = nextId(videos);
  const now = new Date();
  const expires = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const newVideo = {
    id, center_id, title: title_raw || "Learning Video",
    filename: req.file.filename, uploaded_at: now.toISOString(),
    expires_at: expires.toISOString(), students: mapped,
  };
  videos.push(newVideo);
  writeJson(PORTAL_LEARN_VIDEOS_FILE, videos);
  auditLog("video_uploaded", center_id, claims.role, `"${title_raw || "Learning Video"}" (${mapped.length} students)`, `Center: ${center_id}, Expires: ${expires.toISOString().slice(0, 10)}`);
  res.json({ success: true, id, students_count: mapped.length });
});

app.delete("/api/portal_videos.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res, "franchise");
  if (!claims) return;
  const id = parseInt(req.body?.id) || 0;
  if (!id) return res.status(400).json({ error: "id is required" });

  const videos = purgeExpiredVideos();
  const idx = claims.role === "admin"
    ? videos.findIndex(v => v.id === id)
    : videos.findIndex(v => v.id === id && v.center_id === claims.center_id);
  if (idx === -1) return res.status(404).json({ error: "Video not found" });
  const vtitle = videos[idx].title || "";
  const vcenter = videos[idx].center_id;
  const filename = videos[idx].filename;
  videos.splice(idx, 1);
  writeJson(PORTAL_LEARN_VIDEOS_FILE, videos);
  try { fs.unlinkSync(path.join(UPLOADS_DIR, "videos", filename)); } catch { }
  auditLog("video_deleted", claims.role === "admin" ? "admin" : claims.center_id, claims.role, `"${vtitle}" (ID: ${id})`, `Center: ${vcenter}`);
  res.json({ success: true });
});

// ── Portal: event bulk registration (template + submissions) ─────────────────
const PORTAL_EVENT_TEMPLATE_FILE = path.join(DATA_DIR, "portal_event_template.json");
const PORTAL_EVENT_REGS_FILE = path.join(DATA_DIR, "portal_event_regs.json");
// Stored OUTSIDE the public uploads dir — files are only served through
// authenticated endpoints below, never as static assets.
const EVENTS_UPLOAD_DIR = path.join(DATA_DIR, "event_files");
try { fs.mkdirSync(EVENTS_UPLOAD_DIR, { recursive: true }); } catch { }

const eventFileStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, EVENTS_UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `event_${Date.now()}_${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});
const uploadEventFile = multer({
  storage: eventFileStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (![".xlsx", ".xls", ".csv"].includes(ext)) return cb(new Error("Only Excel (.xlsx/.xls) or CSV files are allowed"));
    cb(null, true);
  },
});

// Extract registration rows from a filled event sheet: find the header row
// (contains "student name") and read data rows until an empty/total row.
function extractEventRows(buf) {
  let allRows;
  try { allRows = parseXlsxBuffer(buf); } catch { return { headers: null, rows: [] }; }
  if (!Array.isArray(allRows) || !allRows.length) return { headers: null, rows: [] };
  const hIdx = allRows.findIndex(r => (r || []).some(c => /student\s*name/i.test(String(c || ""))));
  if (hIdx === -1) return { headers: null, rows: [] };
  const headers = allRows[hIdx].map(c => String(c || "").trim());
  const nameCol = headers.findIndex(h => /student\s*name/i.test(h));
  const rows = [];
  for (let i = hIdx + 1; i < allRows.length; i++) {
    const r = allRows[i] || [];
    const name = String(r[nameCol] || "").trim();
    if (!name) continue;
    if (/^total/i.test(name) || /^sample\s/i.test(name)) continue;
    rows.push(headers.map((_, ci) => String(r[ci] ?? "").trim()));
  }
  return { headers, rows };
}

// GET — download current template (franchise/admin); ?meta=1 → metadata JSON
app.get("/api/portal_event_template.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  if (claims.role !== "franchise" && claims.role !== "admin")
    return res.status(403).json({ error: "Access denied" });
  const meta = readJson(PORTAL_EVENT_TEMPLATE_FILE, null);
  if (req.query.meta) return res.json(meta || {});
  if (!meta || !meta.filename) return res.status(404).json({ error: "No event template has been uploaded yet" });
  const fp = path.join(EVENTS_UPLOAD_DIR, meta.filename);
  if (!fs.existsSync(fp)) return res.status(404).json({ error: "Template file is missing on the server" });
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", `attachment; filename="${(meta.original_name || "event_template.xlsx").replace(/"/g, "")}"`);
  res.sendFile(fp);
});

// POST — admin uploads/replaces the event registration template
app.post("/api/portal_event_template.php", uploadEventFile.single("file"), (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch { }
    return;
  }
  if (claims.role !== "admin") {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch { }
    return res.status(403).json({ error: "Admin access required" });
  }
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const event_name = (req.body.event_name || "").trim() || "Event Registration";
  const old = readJson(PORTAL_EVENT_TEMPLATE_FILE, null);
  if (old && old.filename) { try { fs.unlinkSync(path.join(EVENTS_UPLOAD_DIR, old.filename)); } catch { } }
  const meta = {
    event_name,
    filename: req.file.filename,
    original_name: req.file.originalname,
    uploaded_at: new Date().toISOString(),
  };
  writeJson(PORTAL_EVENT_TEMPLATE_FILE, meta);
  auditLog("event_template_uploaded", "admin", "admin", `"${event_name}"`, `File: ${req.file.originalname}`);
  res.json({ success: true, ...meta });
});

// GET — list submissions (franchise: own; admin: all)
app.get("/api/portal_event_regs.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const regs = readJson(PORTAL_EVENT_REGS_FILE, []);
  let rows;
  if (claims.role === "admin") rows = regs;
  else if (claims.role === "franchise") rows = regs.filter(r => r.center_id === claims.center_id);
  else return res.status(403).json({ error: "Access denied" });
  res.json(rows
    .sort((a, b) => (a.uploaded_at || "") < (b.uploaded_at || "") ? 1 : -1)
    .map(({ filename, ...r }) => r));
});

// GET — authenticated download of a submission file (?download=<id>)
app.get("/api/portal_event_regs_file.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const id = parseInt(req.query.id) || 0;
  if (!id) return res.status(400).json({ error: "id is required" });
  const regs = readJson(PORTAL_EVENT_REGS_FILE, []);
  const rec = claims.role === "admin"
    ? regs.find(r => r.id === id)
    : claims.role === "franchise"
      ? regs.find(r => r.id === id && r.center_id === claims.center_id)
      : null;
  if (!rec) return res.status(404).json({ error: "Submission not found" });
  const fp = path.join(EVENTS_UPLOAD_DIR, rec.filename);
  if (!fs.existsSync(fp)) return res.status(404).json({ error: "File is missing on the server" });
  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Disposition", `attachment; filename="${(rec.original_name || "registrations.xlsx").replace(/"/g, "")}"`);
  res.sendFile(fp);
});

// POST — franchise uploads a filled registration sheet
app.post("/api/portal_event_regs.php", uploadEventFile.single("file"), (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch { }
    return;
  }
  if (claims.role !== "franchise") {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch { }
    return res.status(403).json({ error: "Only franchise centers can submit registrations" });
  }
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  let parsed = { headers: null, rows: [] };
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (ext === ".xlsx") {
    try { parsed = extractEventRows(fs.readFileSync(req.file.path)); } catch { }
  }

  const tmpl = readJson(PORTAL_EVENT_TEMPLATE_FILE, null);
  const regs = readJson(PORTAL_EVENT_REGS_FILE, []);
  const id = nextId(regs);
  const rec = {
    id,
    center_id: claims.center_id,
    event_name: (tmpl && tmpl.event_name) || "Event Registration",
    filename: req.file.filename,
    original_name: req.file.originalname,
    uploaded_at: new Date().toISOString(),
    headers: parsed.headers,
    rows: parsed.rows,
    count: parsed.rows.length,
  };
  regs.push(rec);
  writeJson(PORTAL_EVENT_REGS_FILE, regs);
  auditLog("event_regs_uploaded", claims.center_id, "franchise", `"${rec.event_name}" (${rec.count} row(s))`, `File: ${req.file.originalname}`);
  res.json({ success: true, id, count: rec.count, parsed: !!parsed.headers });
});

// DELETE — franchise deletes own submission; admin deletes any.
// Pass row_index (0-based) to delete a single registration row instead.
app.delete("/api/portal_event_regs.php", (req, res) => {
  const claims = portalAuthOrAdmin(req, res);
  if (!claims) return;
  const id = parseInt(req.body?.id) || 0;
  if (!id) return res.status(400).json({ error: "id is required" });
  const regs = readJson(PORTAL_EVENT_REGS_FILE, []);
  const idx = claims.role === "admin"
    ? regs.findIndex(r => r.id === id)
    : claims.role === "franchise"
      ? regs.findIndex(r => r.id === id && r.center_id === claims.center_id)
      : -1;
  if (idx === -1) return res.status(404).json({ error: "Submission not found" });
  const rec = regs[idx];

  const rowIndexes = Array.isArray(req.body.row_indexes)
    ? req.body.row_indexes.map(x => parseInt(x)).filter(x => !isNaN(x))
    : (req.body.row_index !== undefined && req.body.row_index !== null)
      ? [parseInt(req.body.row_index)].filter(x => !isNaN(x))
      : null;
  if (rowIndexes) {
    if (!Array.isArray(rec.rows) || !rowIndexes.length || rowIndexes.some(ri => ri < 0 || ri >= rec.rows.length))
      return res.status(400).json({ error: "Invalid row index(es)" });
    const uniq = [...new Set(rowIndexes)].sort((a, b) => b - a);
    for (const ri of uniq) rec.rows.splice(ri, 1);
    rec.count = rec.rows.length;
    writeJson(PORTAL_EVENT_REGS_FILE, regs);
    auditLog("event_reg_row_deleted", claims.role === "admin" ? "admin" : claims.center_id, claims.role, `"${rec.event_name}" (ID: ${id})`, `${uniq.length} row(s) removed · ${rec.count} remaining`);
    return res.json({ success: true, count: rec.count });
  }
  regs.splice(idx, 1);
  writeJson(PORTAL_EVENT_REGS_FILE, regs);
  try { fs.unlinkSync(path.join(EVENTS_UPLOAD_DIR, rec.filename)); } catch { }
  auditLog("event_regs_deleted", claims.role === "admin" ? "admin" : claims.center_id, claims.role, `"${rec.event_name}" (ID: ${id})`, `Center: ${rec.center_id}`);
  res.json({ success: true });
});

// ── Portal: notifications ─────────────────────────────────────────────────────
app.get("/api/portal_notifications.php", (req, res) => {
  const claims = portalAuth(req, res);
  if (!claims) return;
  const notifs = readJson(PORTAL_NOTIFS_FILE, []);
  const reads = readJson(PORTAL_READS_FILE, []);
  const isRead = (nid) => reads.some(r => r.notification_id === nid && r.login_id === claims.login_id);

  let rows;
  if (claims.role === "franchise") {
    rows = notifs.filter(n => n.scope === "all_centers");
  } else {
    rows = notifs.filter(n =>
      n.scope === "all_students" ||
      (n.scope === "center_students" && n.target_center_id === claims.center_id) ||
      (n.scope === "student" && n.target_enrollment_no === claims.login_id)
    );
  }

  res.json(
    rows
      .sort((a, b) => (b.created_at || "") < (a.created_at || "") ? -1 : 1)
      .slice(0, 200)
      .map(n => ({ ...n, is_read: isRead(n.id) }))
  );
});

app.post("/api/portal_notifications.php", (req, res) => {
  const body = req.body || {};
  const action = body.action || "";

  // mark_read — any logged-in user
  if (action === "mark_read") {
    const claims = portalAuth(req, res);
    if (!claims) return;
    const nid = parseInt(body.id) || 0;
    if (!nid) return res.status(400).json({ error: "id is required" });
    const reads = readJson(PORTAL_READS_FILE, []);
    if (!reads.find(r => r.notification_id === nid && r.login_id === claims.login_id)) {
      reads.push({ notification_id: nid, login_id: claims.login_id });
      writeJson(PORTAL_READS_FILE, reads);
    }
    return res.json({ success: true });
  }

  const title = (body.title || "").trim();
  const message = (body.message || "").trim();
  if (!message) return res.status(400).json({ error: "Message is required" });

  // Admin send
  const admin_pw = req.headers["x-admin-password"] || "";
  if (admin_pw && admin_pw === ADMIN_PASSWORD) {
    const scope = body.scope || "";
    if (!["all_centers", "all_students", "center_students"].includes(scope))
      return res.status(400).json({ error: "Invalid audience" });
    const target_center = scope === "center_students" ? (body.target_center_id || "").trim() : "";
    if (scope === "center_students" && !target_center)
      return res.status(400).json({ error: "Select a center for this audience" });
    const notifs = readJson(PORTAL_NOTIFS_FILE, []);

    // Optional: specific students within the selected center
    const enrollNos = Array.isArray(body.target_enrollment_nos)
      ? body.target_enrollment_nos.map(x => String(x || "").trim()).filter(Boolean)
      : [];
    if (scope === "center_students" && enrollNos.length > 0) {
      const allStudents = readJson(PORTAL_STUDENTS_FILE, []);
      const valid = new Set(allStudents.filter(s => s.center_id === target_center).map(s => s.enrollment_no));
      const bad = enrollNos.filter(en => !valid.has(en));
      if (bad.length) return res.status(400).json({ error: `Students not in this center: ${bad.join(", ")}` });
      const ids = [];
      for (const en of enrollNos) {
        const id = nextId(notifs);
        notifs.push({ id, scope: "student", target_center_id: target_center, target_enrollment_no: en, title, message, sender_role: "admin", sender_id: "admin", created_at: new Date().toISOString() });
        ids.push(id);
      }
      writeJson(PORTAL_NOTIFS_FILE, notifs);
      auditLog("notification_sent", "admin", "admin", title ? `"${title}"` : `"${message.slice(0, 40)}…"`, `Scope: ${enrollNos.length} student(s) → ${target_center}`);
      return res.json({ success: true, ids, count: enrollNos.length });
    }

    const id = nextId(notifs);
    notifs.push({ id, scope, target_center_id: target_center, target_enrollment_no: "", title, message, sender_role: "admin", sender_id: "admin", created_at: new Date().toISOString() });
    writeJson(PORTAL_NOTIFS_FILE, notifs);
    auditLog("notification_sent", "admin", "admin", title ? `"${title}"` : `"${message.slice(0, 40)}…"`, `Scope: ${scope}${target_center ? " → " + target_center : ""}`);
    return res.json({ success: true, id });
  }

  // Franchise send
  const claims = portalAuth(req, res, "franchise");
  if (!claims) return;
  const center_id = claims.center_id;
  const scope = body.scope || "center_students";
  const notifs = readJson(PORTAL_NOTIFS_FILE, []);
  const id = nextId(notifs);

  if (scope === "student") {
    const enrollNos = Array.isArray(body.target_enrollment_nos)
      ? body.target_enrollment_nos.map(x => String(x || "").trim()).filter(Boolean)
      : [(body.target_enrollment_no || "").trim()].filter(Boolean);
    if (!enrollNos.length) return res.status(400).json({ error: "Select at least one student" });
    const students = readJson(PORTAL_STUDENTS_FILE, []);
    const valid = new Set(students.filter(s => s.center_id === center_id).map(s => s.enrollment_no));
    const bad = enrollNos.filter(en => !valid.has(en));
    if (bad.length) return res.status(404).json({ error: `Students not in your center: ${bad.join(", ")}` });
    let curId = id;
    for (const en of [...new Set(enrollNos)]) {
      notifs.push({ id: curId, scope: "student", target_center_id: center_id, target_enrollment_no: en, title, message, sender_role: "franchise", sender_id: claims.login_id, created_at: new Date().toISOString() });
      curId += 1;
    }
  } else {
    notifs.push({ id, scope: "center_students", target_center_id: center_id, target_enrollment_no: "", title, message, sender_role: "franchise", sender_id: claims.login_id, created_at: new Date().toISOString() });
  }
  writeJson(PORTAL_NOTIFS_FILE, notifs);
  const center_id2 = claims.center_id;
  const notifTarget = title ? `"${title}"` : `"${message.slice(0, 40)}…"`;
  auditLog("notification_sent", center_id2, "franchise", notifTarget, `Scope: ${scope}, Center: ${center_id2}`);
  res.json({ success: true, id });
});

// ── Portal: admin oversight (students / reports / videos / notifications) ─────
app.get("/api/portal_admin_students.php", (req, res) => {
  if (!checkAdmin(req, res)) return;
  const type = req.query.type || "students";
  const paginate = req.query.page !== undefined;
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const per_page = Math.min(200, Math.max(10, parseInt(req.query.per_page) || 50));

  if (type === "reports") {
    const enrollment_no = (req.query.enrollment_no || "").trim();
    const center_f = (req.query.center_id || "").trim();
    let reports = readJson(PORTAL_REPORTS_FILE, []);
    const users = readJson(PORTAL_USERS_FILE, []);
    const students = readJson(PORTAL_STUDENTS_FILE, []);

    let rows = reports;
    if (enrollment_no) rows = rows.filter(r => r.enrollment_no === enrollment_no);
    else if (center_f) rows = rows.filter(r => r.center_id === center_f);

    rows = rows.sort((a, b) => {
      if ((b.report_date || "") !== (a.report_date || "")) return (b.report_date || "") > (a.report_date || "") ? 1 : -1;
      return (b.id || 0) - (a.id || 0);
    }).map(r => {
      const s = students.find(st => st.enrollment_no === r.enrollment_no);
      return { ...r, student_name: s ? s.name : undefined };
    });

    if (paginate) {
      const total = rows.length;
      const data = rows.slice((page - 1) * per_page, page * per_page);
      return res.json({ data, total, page, per_page });
    }
    return res.json(rows.slice(0, 500));
  }

  if (type === "videos") {
    const videos = purgeExpiredVideos();
    const allStudents = readJson(PORTAL_STUDENTS_FILE, []);
    const nameOf = en => {
      const s = allStudents.find(x => x.enrollment_no === en);
      return s ? s.name : en;
    };
    return res.json(
      videos.map(v => ({
        ...v,
        students_count: (v.students || []).length,
        url: `/uploads/videos/${v.filename}`,
        recipients: (v.students || []).map(en => ({ enrollment_no: en, name: nameOf(en) })),
      }))
        .sort((a, b) => (b.uploaded_at || "") < (a.uploaded_at || "") ? -1 : 1)
    );
  }

  if (type === "notifications") {
    const notifs = readJson(PORTAL_NOTIFS_FILE, []);
    return res.json(notifs.sort((a, b) => (b.created_at || "") < (a.created_at || "") ? -1 : 1).slice(0, 200));
  }

  if (type === "inactive") {
    const days = Math.max(1, parseInt(req.query.days) || 14);
    const students = readJson(PORTAL_STUDENTS_FILE, []);
    const users = readJson(PORTAL_USERS_FILE, []);
    const reports = readJson(PORTAL_REPORTS_FILE, []);
    const today = new Date();
    const rows = students
      .filter(s => (s.status || "active") === "active")
      .map(s => {
        const last = reports
          .filter(r => r.enrollment_no === s.enrollment_no)
          .reduce((m, r) => ((r.report_date || "") > m ? r.report_date : m), "");
        const days_since = last
          ? Math.floor((today - new Date(last + "T00:00:00")) / 86400000)
          : null;
        const c = users.find(u => u.login_id === s.center_id && u.role === "franchise");
        return {
          enrollment_no: s.enrollment_no, name: s.name, center_id: s.center_id,
          center_name: c ? c.name : "", level: s.level || "",
          last_report_date: last || null, days_since,
        };
      })
      .filter(r => r.days_since === null || r.days_since >= days)
      .sort((a, b) => {
        if (a.days_since === null && b.days_since === null) return 0;
        if (a.days_since === null) return -1;
        if (b.days_since === null) return 1;
        return b.days_since - a.days_since;
      });
    return res.json(rows);
  }

  if (type === "trends") {
    const users = readJson(PORTAL_USERS_FILE, []);
    const reports = readJson(PORTAL_REPORTS_FILE, []);
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
    }
    const centers = users.filter(u => u.role === "franchise").map(c => ({
      center_id: c.login_id,
      name: c.name || c.login_id,
      counts: months.map(m =>
        reports.filter(r => r.center_id === c.login_id && (r.report_date || "").startsWith(m)).length
      ),
    }));
    return res.json({ months, centers });
  }

  if (type === "overview") {
    const students = readJson(PORTAL_STUDENTS_FILE, []);
    const users = readJson(PORTAL_USERS_FILE, []);
    const reports = readJson(PORTAL_REPORTS_FILE, []);
    const monthPrefix = new Date().toISOString().slice(0, 7);

    const centerRows = users.filter(u => u.role === "franchise").map(c => {
      const studs = students.filter(s => s.center_id === c.login_id);
      const rpts = reports.filter(r => r.center_id === c.login_id);
      const last = rpts.reduce((m, r) => ((r.report_date || "") > m ? r.report_date : m), "");
      return {
        center_id: c.login_id,
        name: c.name || c.login_id,
        students: studs.length,
        active_students: studs.filter(s => (s.status || "active") === "active").length,
        reports: rpts.length,
        reports_this_month: rpts.filter(r => (r.report_date || "").startsWith(monthPrefix)).length,
        last_report_date: last || null,
      };
    }).sort((a, b) => b.students - a.students || a.name.localeCompare(b.name));

    return res.json({
      totals: {
        centers: centerRows.length,
        students: students.length,
        active_students: students.filter(s => (s.status || "active") === "active").length,
        reports: reports.length,
        reports_this_month: reports.filter(r => (r.report_date || "").startsWith(monthPrefix)).length,
      },
      centers: centerRows,
    });
  }

  // Default: students (all centers or by center_id)
  const center_id_filter = (req.query.center_id || "").trim();
  const students = readJson(PORTAL_STUDENTS_FILE, []);
  const users = readJson(PORTAL_USERS_FILE, []);
  let rows = center_id_filter ? students.filter(s => s.center_id === center_id_filter) : students;
  rows = rows.map(s => {
    const c = users.find(u => u.login_id === s.center_id && u.role === "franchise");
    const su = users.find(u => u.login_id === s.enrollment_no && u.role === "student");
    return { ...s, center_name: c ? c.name : "", password: su ? (su.plain_password || "") : "" };
  }).sort((a, b) => (b.created_at || "") < (a.created_at || "") ? -1 : 1);

  if (paginate) {
    const total = rows.length;
    const data = rows.slice((page - 1) * per_page, page * per_page);
    return res.json({ data, total, page, per_page });
  }
  res.json(rows);
});

// ── Brochure upload (for events) ──────────────────────────────────────────────
const brochureStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(UPLOADS_DIR, "gallery")),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `brochure_${Date.now()}${ext}`);
  },
});
const uploadBrochure = multer({ storage: brochureStorage, limits: { fileSize: 20 * 1024 * 1024 } });

app.post("/api/brochure_upload.php", uploadBrochure.single("brochure"), (req, res) => {
  if (!checkAdmin(req, res)) return;
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ success: true, url: `/uploads/gallery/${req.file.filename}` });
});

// ── Static frontend (production build) ─────────────────────────────────────────
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
}

// ── Catch-all ─────────────────────────────────────────────────────────────────
app.use((req, res) => {
  if (req.path.startsWith("/api/") || req.path.startsWith("/uploads/")) {
    return res.status(404).json({ error: `No handler for ${req.method} ${req.path}` });
  }
  const indexFile = path.join(DIST_DIR, "index.html");
  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  res.status(404).json({ error: `No handler for ${req.method} ${req.path}` });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API server running on port ${PORT}`);
});
