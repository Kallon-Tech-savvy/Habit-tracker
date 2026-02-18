# How to Deploy "Habit Tracker"

Your habit tracker is a static web application built with **Vite + React**. This makes it extremely easy to deploy for free.

## Option 1: Drag & Drop (Easiest)

1. **Build the project** (if you haven't already):
   Open a terminal in the project folder and run:
   ```bash
   npm run build
   ```
   This creates a `dist` folder containing your production-ready app.

2. **Deploy to Netlify**:
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop).
   - Drag and drop the `dist` folder onto the page.
   - Your site will be live in seconds! You can claim it to customize the URL.

## Option 2: Vercel (Recommended for Updates)

1. **Install Vercel CLI** (optional) or just use the dashboard.
2. If you have the code on GitHub:
   - Go to [vercel.com](https://vercel.com).
   - Click "Add New..." -> "Project".
   - Import your repository.
   - Vercel detects Vite automatically. Click **Deploy**.

## Option 3: Local Network (Phone Access)

To use the app on your phone while connected to the same Wi-Fi:

1. Run the dev server with host exposure:
   ```bash
   npm run dev -- --host
   ```
2. Look for the "Network" URL in the terminal (e.g., `http://192.168.1.5:5173`).
3. Type that URL into your phone's browser.
   *(Note: Data is stored in your phone's browser, separately from your PC).*

## PWA (Progressive Web App)

The app is mobile-friendly. To make it feel like a native app on iOS/Android:
1. Open the deployed URL (or local network URL) in Safari/Chrome.
2. Tap **Share** (iOS) or **Menu** (Android).
3. Select **Add to Home Screen**.
