# Virtualized Financial Transactions Grid

## Overview

This project implements a **high-performance virtualized data grid** capable of rendering **1,000,000 financial transactions** while keeping the number of DOM nodes under **100 elements at any time**.

Rendering extremely large datasets in the browser can cause severe performance issues when every row is added to the DOM. This project solves that problem using **virtual scrolling (windowing)**, where only the rows currently visible in the viewport are rendered.

As the user scrolls, the grid dynamically calculates which rows should appear and reuses DOM elements to maintain smooth performance.

This approach is similar to the techniques used in large-scale applications such as:

* financial dashboards
* analytics platforms
* spreadsheet applications
* real-time data viewers

---

# Features

* Virtual scrolling for **1,000,000 rows**
* DOM rendering limited to **<100 rows**
* Smooth scrolling with GPU-accelerated transforms
* Merchant search filtering
* Quick status filters (Completed / Pending / Failed)
* Column sorting (Amount)
* Row selection
* Multi-row selection (Ctrl / Cmd)
* Row deselection
* Inline cell editing
* Column pinning (ID and Date)
* Debug performance panel (FPS + render metrics)
* Docker containerized deployment

---

# Dataset Generation

The dataset is generated using a Node.js script.

Run:

npm install
npm run generate-data

This creates:

public/transactions.json

containing **1,000,000 synthetic financial transaction records**.

Each record contains:

* id
* date
* merchant
* category
* amount
* status
* description

---

# Run Locally

Install dependencies:

npm install

Start the development server:

npm run dev

Open in browser:

[http://localhost:5173](http://localhost:5173)

---

# Run With Docker

The project is containerized using **Docker and Nginx**.

Run:

docker-compose up --build

Open in browser:

[http://localhost:8080](http://localhost:8080)

The Docker container builds the frontend application and serves the static files using **Nginx**.

---

# Virtualization Strategy

The grid implements **manual virtualization (windowing)**.

Instead of rendering all 1,000,000 rows, the application renders only the rows visible in the viewport.

The implementation consists of three main components:

1. **Scrollable Container**

A fixed-height container with vertical scrolling.

2. **Sizer Element**

A large spacer element representing the full height of the dataset:

totalRows × rowHeight

This creates the correct scrollbar size.

3. **Window Element**

The visible rows are rendered inside a container that is positioned using:

transform: translateY(scrollOffset)

As the user scrolls, the grid calculates:

startIndex
endIndex

and renders only that subset of rows.

This ensures:

* minimal DOM nodes
* smooth scrolling
* low memory usage

---

# Debug Panel

A floating debug panel displays real-time performance metrics.

Metrics include:

* **FPS** (frames per second)
* **Rendered row count**
* **Current scroll position**

This helps monitor performance while scrolling large datasets.

---

# Performance Considerations

To maintain smooth performance:

* Virtual scrolling keeps DOM nodes under **100**
* `transform: translateY()` is used for GPU-accelerated positioning
* Filtering and sorting operate on the in-memory dataset
* Scroll calculations determine visible rows dynamically
* Rendering is limited to a buffered viewport window

These optimizations ensure responsive performance even with **1M records**.

---

# Automated Testing Support

The application includes **data-test-id attributes** required for automated evaluation.

Examples:

grid-scroll-container
grid-row-window
virtual-row-*
debug-panel
header-amount
filter-merchant
cell-0-merchant

These attributes allow automated tests to verify functionality.

---

# Project Structure

project-root
│
├── docker-compose.yml
├── Dockerfile
├── package.json
├── README.md
├── scripts/
│   └── generate-data.js
├── public/
|   └── (transactions.json generated using npm run generate-data)
└── src/
├── components/
│   └── VirtualGrid.jsx
└── App.jsx

---

# Technologies Used

* React
* Vite
* JavaScript (ES Modules)
* Docker
* Docker Compose
* Nginx

---

## Demo Video

A short demonstration of the virtualized grid and its features can be viewed here:
https://drive.google.com/file/d/1PwUyoxNtV5Z3xNxv0hg11C6RKQHKrhuh/view?usp=drive_link

# Conclusion

This project demonstrates how large datasets can be handled efficiently in frontend applications by implementing virtualization techniques.

By limiting DOM rendering and dynamically calculating visible rows, the application can smoothly display **1 million records** while maintaining strong performance and responsiveness.