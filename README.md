# NestConnect – Residential Community & Society Management Portal

**Group Number:** Group 06  
**Institution:** IVB Institute  
**Mentor / Guide:** Yugandhar Surya  

## Overview
NestConnect is a browser-based residential community management portal built using HTML5, CSS3, and Vanilla JavaScript. It digitizes apartment operations—allowing residents to raise complaints, book shared facilities, pre-approve visitors, pay maintenance bills with downloadable PDF receipts, and view community notices, while giving administrators an operational dashboard with live analytics.

## Features
- **Role-Based Demo Login:** Separate dashboards for Residents and Society Administrators.
- **Maintenance Complaints:** Raise complaints with unique IDs and track status updates (`Submitted` → `Assigned` → `In Progress` → `Resolved` → `Closed`).
- **Facility Booking:** Reserve shared amenities with automatic conflict detection to prevent double bookings.
- **Visitor Management:** Generate visitor entry passes with Admin approval/rejection controls.
- **Maintenance Billing & Receipts:** Simulate payments (UPI, Card, Cash) and generate downloadable PDF receipts using `jsPDF`.
- **Community Announcements:** Publish and highlight important notices for residents.
- **Admin Analytics & Dark Mode:** Interactive `Chart.js` visualizations and persistent light/dark theme switching via `LocalStorage`.

## Technologies Used
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Data Persistence:** Browser `LocalStorage` (JSON format)
- **Libraries (CDN):** Chart.js, jsPDF

## Setup & How to Run
1. Download or clone this repository to your local machine.
2. Open the project folder in **Visual Studio Code**.
3. Ensure the folder is trusted in VS Code, then right-click `index.html` and select **Open with Live Server** (or double-click `index.html` to open it directly in any web browser).
4. Use the pre-filled demo credentials on the login screen to test both **Resident** and **Society Administrator** roles.