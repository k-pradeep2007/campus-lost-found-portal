<<<<<<< HEAD
# Campus Lost and Found Portal

A full-stack campus lost and found application built with HTML, CSS, JavaScript, Node.js, Express, MongoDB and Postman.

## Features
- Student registration and login using hashed passwords and JWT
- Lost/found item reports with optional image upload
- Search by keyword, category, location and listing type
- Newest/oldest date sorting (additional feature)
- Student dashboard for own listings and submitted/received claims
- Claim approval/rejection and recovered status
- Admin-only statistics and claim overview
- Postman collection with API test requests
- Responsive interface

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account
- npm

## Setup
1. Open this folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your MongoDB connection string in `MONGO_URI`.
5. Change `JWT_SECRET` and `ADMIN_PASSWORD` to private values.
6. Run `npm run seed` to create a demo admin, two demo students and 10 sample items.
7. Run `npm run dev`.
8. Open `http://localhost:5000`.

## Demo accounts
- Admin: `admin@campus.edu` / password configured in `.env` (default `ChangeMe123!`)
- Student: `aarav@example.com` / `Student123!`
- Student: `diya@example.com` / `Student123!`

Change demo credentials before deploying. The seed script deletes existing users, items and claims, so do not run it on a database containing real project data.

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/items`
- `GET /api/items/mine` (protected)
- `GET /api/items/:id`
- `POST /api/items` (protected)
- `PUT /api/items/:id` (owner/admin)
- `DELETE /api/items/:id` (owner/admin)
- `POST /api/claims` (protected)
- `GET /api/claims/my` (protected)
- `GET /api/claims/received` (protected)
- `PUT /api/claims/:id/status` (item owner/admin)
- `PUT /api/claims/:id/recovered` (item owner/admin)
- `GET /api/admin/stats` (admin)
- `GET /api/admin/claims` (admin)

## Postman
Import `postman/Campus-Lost-Found.postman_collection.json`. Login first and copy the returned token into the collection variable `token`. Use the admin login to test admin endpoints. For item/claim update requests, first create the relevant records and use their MongoDB IDs.

## Deployment notes
- Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL` as environment variables on your hosting provider.
- This project serves the frontend from Express, so one Node hosting service can serve both frontend and API.
- Use persistent/object storage for uploaded images in production. The local `uploads` folder may be ephemeral on some hosts.
- Configure HTTPS and a restricted CORS origin before production.
- Never commit `.env` or production secrets.

## Academic note
Review and understand all code, customize the interface and report to your institution's prescribed format, test every workflow, and disclose AI assistance according to your instructor's rules. This starter is not a substitute for your own understanding or required individual viva.
=======
# Campus-Lost-and-Found-Portal-project
>>>>>>> 34c3865c15398a43bb46e63e3afc7abced176234
