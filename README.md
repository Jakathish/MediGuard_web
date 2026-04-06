# MedicGuard Web Portal

This folder contains the complete, streamlined web frontend for your AI Powered Medicine Expiry Risk Prediction System. It accesses your existing PHP backend utilizing Vanilla CSS for a beautiful, responsive, modern glassmorphic look.

## How to Install / Deploy

1. Extract the contents of `medicguard_webapp.zip` or this folder into your web server's public directory (e.g. `htdocs`, `www`, or `public_html`).
   If you are testing locally using XAMPP/WAMP, put this folder under `htdocs/`.
2. Ensure your existing PHP backend is placed in `htdocs/mediguard_backend`.

## Connecting to Your Backend

If your backend is located somewhere else or hosted online:

1. Open `app.js` in a code editor.
2. At the very top, locate the line:
   ```javascript
   const API_BASE = 'http://localhost:8080/mediguard_backend/';
   ```
3. Change the URL to perfectly match the location of your PHP files (make sure it ends with a `/`).
   
## Features Integrated
- **index.html**: Serves as your clean landing page with Login Profile and seamless Account Creation forms via Javascript flipping.
- **dashboard.html**: Automatically fetches `get_dashboard.php` and outputs statistical risk summaries and urgent alerts seamlessly on cards.
- **inventory.html**: Lists medicines via `get_medicines.php` and lets users search, add via modal window (`add_medicine.php`), and delete (`delete_medicine.php`).
- **profile.html**: Lets users manage their profile data using `get_profile.php` and `update_profile.php`.

## Technologies
- Pure HTML5 and Javascript (Fetch API)
- Pure Vanilla CSS (`styles.css` handles the high-quality layout using Grid, Flexbox, transitions and component styling). No external heavy libraries are required!
