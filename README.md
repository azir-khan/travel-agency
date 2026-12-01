# Azir Travel — Hajj & Umrah Website

HTML, Tailwind CSS, vanilla JavaScript, Firebase Authentication, Cloud Firestore and Cloud Storage. The site includes Home, Packages, Booking, Contact and an admin dashboard.

## 1. Firebase project setup
1. Go to https://console.firebase.google.com/ and create a Firebase project.
2. Add a Web app from Project Overview > Add app > Web.
3. Copy the web app configuration into `assets/js/firebase-config.js` (replace all `YOUR_...` placeholders). Confirm the exact `storageBucket` value in Firebase Project Settings; it may end in `.firebasestorage.app` or `.appspot.com`.
4. In Authentication > Sign-in method, enable **Email/Password**.
5. Create a Cloud Firestore database.
6. Enable Cloud Storage.
7. Paste `firestore.rules` into Firestore > Rules and publish. Paste `storage.rules` into Storage > Rules and publish.

Firebase's web config is not a server secret. Never put a service-account private key in browser JavaScript. Firebase Authentication and deployed Security Rules protect the data.

## 2. Create the first admin account (no public registration)
1. Firebase Console > Authentication > Users > Add user. Create your admin email/password.
2. Copy the user's UID.
3. Firestore Database > Start collection. Collection ID: `admins`.
4. Set the document ID to that exact Authentication UID. Add field `role`, type string, value `admin`.
5. Save. Only a signed-in user whose UID has an `admins/{uid}` document is treated as admin. Rules prohibit client-side creation of admin records.
6. Open `admin.html` and sign in. To revoke admin access, delete that UID's document in `admins`.

## 3. Run locally
Do not open pages with `file://`. Use VS Code Live Server, or run `python -m http.server 5500` in this folder and visit http://localhost:5500.

## 4. Use the dashboard
- Packages: add/edit/delete Hajj or Umrah packages, set PKR price, duration, description, image URL or upload, and publish/hide.
- Bookings: review customer enquiries and update status (New, Pending, Confirmed, Cancelled).
- Enquiries: read contact form messages.
- Settings: update agency name, phone, WhatsApp number (digits with country code, e.g. `923001234567`), email and office address.

Public pages only show published packages. Booking and contact forms save enquiry records in Firestore and offer a WhatsApp follow-up. They do not collect payment or confirm a booking automatically.

## 5. Deploy
Install the Firebase CLI, then run from this project folder:
```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy
```
The included `firebase.json` uses the project folder as Hosting's public root.

## Database structure
- `admins/{authUid}` — manually provisioned administrator membership
- `packages/{packageId}` — name, type, price, duration, description, image, badge, active
- `bookings/{bookingId}` — customer booking enquiry and status
- `enquiries/{enquiryId}` — contact page messages
- `settings/public` — public agency information

## Before going live
Replace sample contact details, test all forms and Firebase rules, use licensed photos, add a privacy policy, set budget alerts, and consider enabling Firebase App Check plus server-side rate limiting. Confirm all Hajj/Umrah prices, hotels, flights, inclusions, dates and legal requirements before advertising. This starter does not issue visas/tickets or process payments.
