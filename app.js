let facilities = loadJSON("ewaste_facilities_v2", INITIAL_FACILITIES);
let requests = loadJSON("ewaste_requests", []);
let selectedCategory = "All";
let userCoords = null;
let map;
let markerLayer;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function init() {
  setupMap();
  setupNavigation();
  setupFilters();
  setupForms();
  setupChecklist();
  populateFacilityDropdown();
  renderFacilities();
  renderRequests();

  const tomorrow = new Date(Date.now() + 86400000);
  document.getElementById("reqDate").valueAsDate = tomorrow;
}

function setupMap() {
  map = L.map("map").setView([21.15, 79.08], 5);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  markerLayer = L.layerGroup().addTo(map);
}

function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + viewName).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewName);
  });

  if (viewName === "locator" && map) {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

function setupFilters() {
  document.getElementById("searchInput").addEventListener("input", renderFacilities);

  document.getElementById("cityFilter").addEventListener("change", e => {
    const coords = CITY_VIEWS[e.target.value] || CITY_VIEWS["All"];
    map.setView([coords[0], coords[1]], coords[2]);
    renderFacilities();
  });

  document.querySelectorAll("#categoryBar .tag").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.cat;
      document.querySelectorAll("#categoryBar .tag").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFacilities();
    });
  });

  document.getElementById("locateBtn").addEventListener("click", detectLocation);
}

function detectLocation() {
  const statusEl = document.getElementById("locationStatus");
  if (!navigator.geolocation) {
    showToast("Browser does not support GPS location.");
    return;
  }

  statusEl.textContent = "Checking location...";
  navigator.geolocation.getCurrentPosition(
    pos => {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      statusEl.textContent = "Sorted by distance";
      map.setView([userCoords.lat, userCoords.lng], 11);
      renderFacilities();
    },
    () => {
      statusEl.textContent = "Location unavailable";
      showToast("Location access denied. Select a city from the dropdown.");
    }
  );
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const toRad = deg => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function renderFacilities() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const city = document.getElementById("cityFilter").value;

  let filtered = facilities.map(item => ({
    ...item,
    distance: userCoords ? distanceKm(userCoords.lat, userCoords.lng, item.lat, item.lng) : null
  })).filter(item => {
    const okCity = city === "All" || item.city === city;
    const okCat = selectedCategory === "All" || item.categories.includes(selectedCategory);
    const okQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.address.toLowerCase().includes(query) ||
      item.city.toLowerCase().includes(query) ||
      item.cpcbId.toLowerCase().includes(query);
    return okCity && okCat && okQuery;
  });

  if (userCoords) {
    filtered.sort((a, b) => a.distance - b.distance);
  }

  document.getElementById("resultCount").textContent =
    filtered.length === 1 ? "1 center" : `${filtered.length} centers`;

  markerLayer.clearLayers();
  if (userCoords) {
    L.circleMarker([userCoords.lat, userCoords.lng], {
      radius: 7,
      color: "#1d4ed8",
      fillColor: "#3b82f6",
      fillOpacity: 0.9
    }).bindPopup("Your location").addTo(markerLayer);
  }

  const listEl = document.getElementById("facilityList");
  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="muted">No recycling centers match the current filter.</p>`;
    return;
  }

  listEl.innerHTML = "";
  filtered.forEach(item => {
    const marker = L.marker([item.lat, item.lng]).bindPopup(`
      <strong>${escapeHtml(item.name)}</strong><br>
      ${escapeHtml(item.address)}<br>
      <small>${escapeHtml(item.cpcbId)} &middot; ${escapeHtml(item.hours)}</small><br>
      <small>${escapeHtml(item.phone)}</small>
    `);
    marker.addTo(markerLayer);

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <h3>${escapeHtml(item.name)}</h3>
        ${item.distance !== null ? `<span class="pill">${item.distance.toFixed(1)} km</span>` : ""}
      </div>
      <p class="card-address">${escapeHtml(item.address)}</p>
      <div class="card-meta">
        <span class="pill cpcb">${escapeHtml(item.cpcbId)}</span>
        <span class="pill">${escapeHtml(item.hours)}</span>
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-secondary btn-sm view-map-btn">Show on Map</button>
        <a class="btn btn-secondary btn-sm" target="_blank" rel="noopener"
           href="https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}">Directions</a>
        <button type="button" class="btn btn-primary btn-sm spacer book-btn">Book</button>
      </div>
    `;

    card.querySelector(".view-map-btn").addEventListener("click", () => {
      map.setView([item.lat, item.lng], 14);
      marker.openPopup();
    });

    card.querySelector(".book-btn").addEventListener("click", () => {
      document.getElementById("reqFacility").value = item.name;
      switchView("pickup");
    });

    listEl.appendChild(card);
  });
}

function populateFacilityDropdown() {
  const select = document.getElementById("reqFacility");
  select.innerHTML = facilities
    .map(f => `<option value="${escapeHtml(f.name)}">${escapeHtml(f.name)} (${escapeHtml(f.city)})</option>`)
    .join("");
}

function setupForms() {
  // Pickup form
  document.getElementById("pickupForm").addEventListener("submit", e => {
    e.preventDefault();
    const entry = {
      id: "REQ-" + Math.floor(100000 + Math.random() * 900000),
      name: document.getElementById("reqName").value.trim(),
      phone: document.getElementById("reqPhone").value.trim(),
      facility: document.getElementById("reqFacility").value,
      mode: document.getElementById("reqMode").value,
      category: document.getElementById("reqCategory").value,
      weight: parseFloat(document.getElementById("reqWeight").value) || 1,
      date: document.getElementById("reqDate").value,
      items: document.getElementById("reqItems").value.trim(),
      address: document.getElementById("reqAddress").value.trim()
    };

    requests.unshift(entry);
    localStorage.setItem("ewaste_requests", JSON.stringify(requests));
    renderRequests();
    openReceipt(entry);
    e.target.reset();
    document.getElementById("reqDate").valueAsDate = new Date(Date.now() + 86400000);
    showToast("Collection request saved.");
  });

  // Add Facility modal
  const addModal = document.getElementById("addModal");
  document.getElementById("openAddBtn").addEventListener("click", () => addModal.classList.remove("hidden"));
  document.getElementById("closeAddBtn").addEventListener("click", () => addModal.classList.add("hidden"));
  document.getElementById("cancelAddBtn").addEventListener("click", () => addModal.classList.add("hidden"));

  document.getElementById("addFacilityForm").addEventListener("submit", e => {
    e.preventDefault();
    const newCenter = {
      id: Date.now(),
      name: document.getElementById("addName").value.trim(),
      city: document.getElementById("addCity").value.trim(),
      cpcbId: document.getElementById("addCpcb").value.trim(),
      address: document.getElementById("addAddress").value.trim(),
      lat: parseFloat(document.getElementById("addLat").value),
      lng: parseFloat(document.getElementById("addLng").value),
      phone: document.getElementById("addPhone").value.trim(),
      hours: "9:30 AM - 6:00 PM",
      categories: ["IT & Laptops", "Mobiles", "Batteries", "Appliances"]
    };

    facilities.unshift(newCenter);
    localStorage.setItem("ewaste_facilities_v2", JSON.stringify(facilities));
    populateFacilityDropdown();
    renderFacilities();
    map.setView([newCenter.lat, newCenter.lng], 13);
    addModal.classList.add("hidden");
    e.target.reset();
    showToast("New center added to directory.");
  });

  // Receipt modal close
  document.getElementById("closeReceiptBtn").addEventListener("click", () => {
    document.getElementById("receiptModal").classList.add("hidden");
  });
}

function renderRequests() {
  const container = document.getElementById("requestsList");
  const summary = document.getElementById("requestSummary");

  const totalKg = requests.reduce((sum, r) => sum + r.weight, 0);
  summary.textContent = requests.length ? `${requests.length} total (${totalKg.toFixed(1)} kg)` : "No requests yet";

  if (requests.length === 0) {
    container.innerHTML = `<p class="muted">Submitted pickup and drop-off requests will appear here.</p>`;
    return;
  }

  container.innerHTML = "";
  requests.forEach(req => {
    const row = document.createElement("div");
    row.className = "req-item";
    row.innerHTML = `
      <div>
        <span class="mono muted">${escapeHtml(req.id)}</span>
        <strong>${escapeHtml(req.items)}</strong>
        <span class="muted">${escapeHtml(req.facility)} &middot; ${escapeHtml(req.date)} (${req.weight} kg)</span>
      </div>
      <button type="button" class="btn btn-secondary btn-sm">Receipt</button>
    `;
    row.querySelector("button").addEventListener("click", () => openReceipt(req));
    container.appendChild(row);
  });
}

function openReceipt(req) {
  document.getElementById("recId").textContent = req.id;
  document.getElementById("recName").textContent = req.name;
  document.getElementById("recPhone").textContent = req.phone;
  document.getElementById("recFacility").textContent = req.facility;
  document.getElementById("recDate").textContent = `${req.date} (${req.mode})`;
  document.getElementById("recCategory").textContent = req.category;
  document.getElementById("recWeight").textContent = `${req.weight} kg`;
  document.getElementById("recItems").textContent = req.items;
  document.getElementById("recAddress").textContent = req.address;
  document.getElementById("receiptModal").classList.remove("hidden");
}

function setupChecklist() {
  const boxes = document.querySelectorAll("#checklist input[type='checkbox']");
  const status = document.getElementById("checkStatus");

  boxes.forEach(box => {
    box.addEventListener("change", () => {
      const checked = document.querySelectorAll("#checklist input:checked").length;
      status.textContent = `${checked} of ${boxes.length} checked`;
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2800);
}

document.addEventListener("DOMContentLoaded", init);
