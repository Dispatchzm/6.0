DISPATCH WEBSITE - GITHUB PAGES UPLOAD
======================================

1. UPLOAD
   Unzip this file first. Then, in your GitHub repository (main branch, root),
   upload EVERYTHING inside the unzipped folder, including the "images" folder.
   Keep the folder name "images" exactly. Replace files when GitHub asks.
   (Also delete the old signup_1.html from the repo if it is still there.)

2. TURN ON THE SITE
   Repo > Settings > Pages > Deploy from a branch > main > / (root) > Save.
   Your site: https://YOUR-USERNAME.github.io/YOUR-REPO/

3. LOGIN AND SIGN UP (Firebase - do this before going live)
   Until this is done, every gated page sends visitors to the login page.
   a. console.firebase.google.com > create a project.
   b. Build > Authentication > Get started > turn on Email/Password.
   c. Project settings > add a Web app > copy its config into firebase-config.js
   d. Authentication > Settings > Authorized domains > add YOUR-USERNAME.github.io
   e. Build > Firestore Database > create it (choose Johannesburg if offered).
      Open the Rules tab, DELETE everything in the box, paste the rules in
      step 6 below, and click Publish.

   Pages that need login: load-dispatch, loads-local, loads-outside, load-details,
   list-your-truck, truck-sourcing and all truck-*.html pages.
   Open to everyone: index, news, maps, support, login, signup. (admin/ has its own login)
   NOTE: this is a login gate, not a vault. The page files can still be read by a
   technical visitor, so do not put private data in them.
   To unlock a page, delete its two guard lines just before </head>
   (the "authhide" style and the guard.js script).

4. ADDING AND EDITING LOADS
   Edit loads-data.js only. Each load is one line. Set show:true to display it,
   show:false to hide it. Both loads tables and the booking page update.
   Bookings are sent by the driver to WhatsApp (number set in book-load.html).

4b. ADDING AND EDITING TRUCKS (Truck Sourcing)
   Edit trucks-data.js only. Each truck is one line. The Truck Sourcing page
   (search + Type of truck + Truck company + All Trucks) and every truck
   category page read from it. Fill in "company" so the Truck company filter
   lists that company. Leave it "" for independent owners.

4c. NEWS
   Edit news-data.js only. Each post is one entry (date, category, title,
   summary, body, source link). Newest shows first. The three starter posts are
   based on official ERB and NRFA statements; review or replace them.

5. MAPS PAGE (fuel, tolls, distance, time)
   Edit tolls-data.js when the diesel price or toll rates change.
   Toll plaza positions are approximate; correct them with Google Maps
   coordinates. Always confirm tolls with NRFA Toll Line 700.

FILES
   index, news, maps, support, login, signup .. main pages
   load-dispatch, loads-local, loads-outside ... load pages (tables)
   book-load ................................... booking form
   truck-*.html, list-your-truck ............... truck pages
   loads-data.js, loads.js, loads.css .......... loads tables (and shared dark styles)
   trucks-data.js, trucks.js .................... truck lists + sourcing filters
   news.html, news-data.js ...................... News page
   tolls-data.js, trip-logic.js ................ maps calculations
   auth.js, guard.js, firebase-config.js ....... login system
   images/dispatch-truck.jpg, logo.png ......... pictures
   admin/ ...................................... admin panel (index.html, admin.js, admin-core.js, admin.css)
   data-source.js, site-data.js ................ lets the public pages read the database

6. ADMIN PANEL (control the website from your phone or computer)
   Address: https://YOUR-USERNAME.github.io/YOUR-REPO/admin/
   It manages Local Loads, Outside Loads, News, Trucks Source and Revenue.

   a. Firestore > Rules: DELETE everything and paste exactly this, then Publish:

        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            function signedIn() { return request.auth != null; }
            function isAdmin() { return signedIn() && exists(/databases/$(database)/documents/admins/$(request.auth.uid)); }
            match /admins/{uid} { allow read: if signedIn() && request.auth.uid == uid; allow write: if false; }
            match /users/{uid} { allow read, write: if signedIn() && request.auth.uid == uid; allow read: if isAdmin(); }
            match /loads/{id}   { allow read: if signedIn(); allow write: if isAdmin(); }
            match /trucks/{id}  { allow read: if signedIn(); allow write: if isAdmin(); }
            match /news/{id}    { allow read: if resource.data.status == 'Published' || isAdmin(); allow write: if isAdmin(); }
            match /revenue/{id} { allow read, write: if isAdmin(); }
            match /meta/{id}    { allow read: if true; allow write: if isAdmin(); }
          }
        }

   b. Make yourself the admin (one time):
        - Open the admin address and sign in with your account (sign up on the
          main site first if you have no account). You will see "not an
          administrator yet" and your User ID.
        - Firebase console > Firestore Database > Start collection:
          Collection ID = admins, Document ID = your User ID (exactly),
          add a field role = owner, Save. Refresh the admin page.

   c. Import your current data (one time):
        Admin > Settings > "Import current website data". After this the website
        reads loads, trucks and news from the database, and everything you change
        in the admin goes live straight away.

   d. Daily use: Create / Edit / Delete on each page. Status "Draft" (loads,
      news) or "Hidden" (trucks) keeps an item off the website.
      Revenue > Record Revenue after you are paid; the Home chart updates.
      Settings > Download backup saves a copy of everything.

   Preview with fake data (nothing is saved): .../admin/?demo=1

   IMPORTANT: after the import works, the old files loads-data.js,
   trucks-data.js and news-data.js are still public copies of your data. Replace
   them with empty lists (ask for this) so logged-out visitors cannot read them.
