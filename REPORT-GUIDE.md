# Project Report Content Guide

Use the exact Sai University report template supplied by your instructor. Transfer and expand the following content into that format; do not assume this guide replaces the prescribed template.

## Title
Campus Lost and Found Portal

## Abstract
The Campus Lost and Found Portal is a responsive full-stack web application designed to help students report lost belongings and list found items. Students can register, log in, search and filter reports, submit ownership claims and track their requests. Item owners or administrators can review claims and update item recovery status. The system uses HTML, CSS and JavaScript for the frontend, Node.js and Express for the backend, and MongoDB for persistent storage.

## Objectives
1. Provide one central location for lost and found reports.
2. Allow students to search reports by keyword, category, location and type.
3. Support secure user accounts and role-based administrator access.
4. Enable claim submission, review and recovery tracking.
5. Store information persistently in a database.

## System design
Browser frontend -> Express REST API -> authentication/authorization middleware -> Mongoose models -> MongoDB.

## Database
- User: name, email, password hash, role.
- Item: item name, category, description, location, date, type, image, status, owner and timestamps.
- Claim: item, claimant, message, status and timestamps.

## Additional feature
Date sorting: the item listing endpoint supports newest-first and oldest-first sorting through the `sort` query parameter.

## Testing
Import the Postman collection in `postman/`. Run the requests and record actual request, response, status code and screenshot. Include successful and failed tests, item retrieval and update, claim submission and unauthorized access.

## Screenshots to capture
Home page, registration, login, item report form, filtered listings, user dashboard, claim status, admin statistics and Postman request/response screens.

## Results and conclusion
Describe the features that you personally implemented and tested. Include limitations and future improvements, such as email notifications and cloud image storage.

## AI-use disclosure
State accurately which tools were used, for what tasks, and what you modified or verified yourself, following your instructor's policy.
