# Mini Job Portal

A simple job portal built with plain HTML, CSS and JavaScript (no frameworks).
Users can register, log in, browse job listings, search, and apply — everything
is stored in the browser's `localStorage` instead of a real database.

## Features
- Home page with banner, search bar, and featured jobs
- Register page with form validation (name, email, phone, password)
- Login page with session handling
- Jobs page with 8 listings and live search/filter
- Apply button with a success confirmation
- Profile page showing user details and applied jobs
- Data persistence using `localStorage`

## Tech Stack
- HTML5
- CSS3
- Vanilla JavaScript (no frameworks/libraries)

## Folder Structure
```
JobPortal/
├── index.html
├── register.html
├── login.html
├── jobs.html
├── profile.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   ├── auth.js
│   └── jobs.js
└── images/
```

## Run Locally (VS Code)
1. Open the `JobPortal` folder in VS Code.
2. Install the **Live Server** extension (if you don't have it).
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens in your browser at `http://127.0.0.1:5500`.

## Push to GitHub
```bash
cd JobPortal
git init
git add .
git commit -m "Initial commit - Mini Job Portal"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy on Vercel
1. Go to https://vercel.com and log in with GitHub.
2. Click **Add New Project** and select your `JobPortal` repository.
3. Framework Preset: choose **Other** (it's a static site, no build step needed).
4. Leave Build Command and Output Directory blank.
5. Click **Deploy**.
6. Vercel will give you a public URL like `https://job-portal-yourname.vercel.app`.

## Notes
- This project does not use a backend/database — all data (users, applied jobs)
  is stored in the browser's `localStorage`, so it resets if the browser data is cleared.
- Clearing localStorage (or opening the site in a different browser/device) will
  reset registered accounts and applications, since nothing is stored server-side.
