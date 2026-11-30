# Digital Panchayat Library

**Project Title:** Creation of Panchayat Library (VTU Community Project)  
**Application Name:** Digital Panchayat Library  

> **Academic Prototype Notice:** This is a frontend-only academic prototype built with HTML, CSS, and vanilla JavaScript. All data is stored locally in the individual user's browser via `localStorage` and is **not** shared across different users, browsers, or devices.

---

## Project Description

**Digital Panchayat Library** is a responsive web-based library management dashboard designed for Gram Panchayat libraries. It helps librarians and community coordinators maintain a digital catalogue of books, track copy availability in real time, manage borrowing requests and returns, and view usage statistics directly in a web browser without requiring any server or database setup.

## Problem Statement

Many rural and Panchayat libraries still rely on manual paper registers to track book collections and borrowing records. Paper registers make it difficult to check book availability quickly, track pending requests or overdue returns, search for books by title, author, or ISBN, and compile usage statistics for community planning.

## Objectives

- Provide an easy-to-use digital catalogue for Panchayat library books.
- Enable quick addition, editing, and safe deletion of book records.
- Track total and available book copies accurately during borrowing and returns.
- Streamline borrowing requests, approvals, rejections, and book returns.
- Offer live search, category filtering, and summary usage statistics.
- Run completely offline in any modern web browser with zero backend dependencies.

## Features

- **Dashboard Overview:** Live summary cards for Total Books, Available Books, Borrowed Books, and Pending Borrowing Requests, plus Quick Actions and Recently Added Books.
- **Digital Book Catalogue:** Card-based view displaying title, author, category, publisher, total copies, available copies, and availability status (`Available` / `Currently Unavailable`).
- **Search & Category Filtering:** Real-time search by book title, author name, or ISBN combined with category filtering and a Clear Filters button.
- **Add, Edit & Delete Books:** Validated form for registering new books (with automatic unique ID generation), editing existing book details, and deleting books (blocked if active borrowing records exist).
- **Borrowing Requests & Returns:** Request modal for available books, librarian approval/rejection workflow, and one-click Book Return that restores available copies.
- **Library Statistics:** Live breakdown of total copies, available copies, borrowed copies, total requests, most popular category, and category distribution bars.
- **Responsive Design:** Collapsible mobile sidebar, adaptive grids, and clean layout across desktop, tablet, and mobile screens.

## Technologies Used

- **HTML5** – Semantic structure and accessible form/table markup (`index.html`).
- **CSS3** – Custom properties, Flexbox, CSS Grid, and responsive media queries (`style.css`).
- **Vanilla JavaScript (ES6+)** – DOM manipulation, validation, filtering, and `localStorage` persistence (`script.js`).

## How to Run the Application

1. Download or clone the project folder containing `index.html`, `style.css`, and `script.js`.
2. Double-click `index.html` (or right-click and choose **Open with** your preferred web browser such as Chrome, Edge, or Firefox).
3. No installation, build step, local server, or internet connection is required.

## How LocalStorage Is Used

- **Books (`digital_panchayat_library_books`):** On the first visit, 8 sample books across multiple categories are seeded into `localStorage`. Every subsequent addition, edit, deletion, approval, or return updates `localStorage` using `JSON.stringify()` and `localStorage.setItem()`, and is reloaded on refresh via `localStorage.getItem()` and `JSON.parse()`. If all books are deleted, the empty catalogue is preserved without re-seeding sample data.
- **Borrowing Records (`digital_panchayat_library_borrowing_records`):** Sample borrowing records are seeded on the first visit, and all new requests, approvals, rejections, and returns are persisted in `localStorage`.

## Limitations of the Application

- **Browser-Specific Storage:** Data is stored in the individual browser's `localStorage` and is not synchronized across devices or users.
- **No Authentication:** There are no user login accounts or role-based permissions; all actions are available in the single interface.
- **Clearing Browser Data:** Clearing browser site data or `localStorage` will reset the catalogue and borrowing records.
- **No Cloud Backup:** There is no backend server, external database, or automated cloud backup.

## Expected Community Benefits

- **Faster Book Discovery:** Villagers and students can quickly check whether a book is available before visiting or borrowing.
- **Reduced Administrative Effort:** Librarians can replace manual registers with instant search, filtering, and automated copy counts.
- **Better Collection Planning:** Category statistics and popular borrowing trends help Panchayat committees decide which books to purchase next.
- **Zero Infrastructure Cost:** Runs on any basic computer or tablet with a web browser and no ongoing hosting fees.
