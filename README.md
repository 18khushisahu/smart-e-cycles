# Smart E-Cycle — E-Waste Facility Locator

A web application for locating CPCB-registered e-waste recycling and collection centers across Indian cities, filtering by waste type, and scheduling pickup or drop-off requests.

## Features
- Interactive Leaflet map with 14 pre-loaded centers across Bhopal, Bengaluru, Indore, Mumbai, Delhi-NCR, Pune, and Hyderabad
- Search by center name, locality, city, or CPCB registration ID
- Filter by waste category (IT & Laptops, Mobiles, Batteries, Appliances, Bulk / Office)
- Optional GPS geolocation with Haversine distance sorting and Google Maps directions
- Doorstep pickup and drop-off scheduling with local storage persistence and printable acknowledgment receipts
- Option to add new recycling centers directly to the map

## Project Structure
```text
smart-e-cycle/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── app.js
└── README.md
```

## How to Run
Open `index.html` directly in any modern browser, or host the folder on GitHub Pages (`Settings -> Pages -> Branch: main`).
