# Speed 11 Kada — Player Auction & Cricket Tournament Manager

A responsive cricket tournament dashboard built with React, Vite, Node.js, Express and MongoDB.

## Features
- Organizer sign up and login with hashed passwords and JWT-protected dashboard APIs
- Logout and seven-day login sessions
- Player registration with photo upload, age, playing role and category
- Team registration with logo, captain name and contact details
- Separate player and team entry fees
- UPI payment links that can open Google Pay, PhonePe or another installed UPI app
- Organizer dashboard with player/team/auction/payment summaries
- Tournament settings: organizer, phone, venue, date, description and UPI ID
- Custom tournament banner upload and display
- Player auction desk with player portrait, bids, sold/unsold status
- English, Marathi and Hindi language selector for key navigation, auction actions and UPI settings
- Responsive cricket-inspired interface with animated cards, hover effects and mobile navigation
- Organizer can manually mark registration fees Paid/Pending after checking the UPI receipt

## Requirements
- Node.js 18+
- MongoDB local or MongoDB Atlas
- VS Code

## Run locally

### Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB connection string and `JWT_SECRET` to a long random secret.
```bash
npm run dev
```
API runs on `http://localhost:5000`.

### Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`.

## UPI payment note — important
The tournament owner/organizer enters their own UPI ID in Tournament Settings. The payment buttons create standard UPI intent links using that owner UPI ID and the configured fee, so the registration fee is directed to the tournament owner. On a supported mobile device, the user can choose Google Pay, PhonePe or another UPI app. This project does **not** include a payment gateway, transaction callback, webhook or automatic payment verification. The organizer must verify the payment in their UPI/bank app and then use the Paid/Pending control in the registration list. Do not treat a button click or screenshot as proof of payment.

## Uploads
Uploaded photos, logos and banners are stored in `server/uploads`. Keep this folder on persistent storage when deploying. A free ephemeral hosting disk may delete uploads during restarts or redeploys.

## Deployment
- Deploy the backend and frontend separately.
- Set `MONGO_URI` and `CLIENT_URL` on the backend.
- Set `VITE_API_URL` on the frontend to the deployed backend API URL, including `/api`.
- Configure persistent disk storage for `server/uploads` if uploaded images must survive redeployments.
- Use HTTPS in production.


## Login
On first launch, choose Sign up and create an organizer account. Later, log in with the same email and password. The dashboard API routes require a valid JWT. Configure a strong `JWT_SECRET` before deployment.
