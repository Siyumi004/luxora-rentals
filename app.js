/* ==========================================================================
   Luxora App Logic & Interactions
   ========================================================================== */

// --- 1. PROPERTY DATASET ---
const propertiesData = [
  {
    id: 1,
    title: "The Penthouse Horizon",
    type: "penthouse",
    price: 6500,
    location: "Downtown Core, Metropolis",
    image: "assets/penthouse.png",
    beds: 3,
    baths: 3.5,
    sqft: 2800,
    rating: 4.9,
    reviewsCount: 12,
    description: "An exquisite modern penthouse featuring breathtaking floor-to-ceiling windows and panoramic city views. Indulge in designer custom finishes, premium white marble countertops, a personal temperature-controlled wine room, and an expansive wrapping terrace. Fully equipped with smart-home technologies and automated blackout blinds.",
    amenities: ["Wi-Fi", "Pool", "Gym", "Concierge", "Wine Cellar", "Private Lift", "Parking"],
    hostName: "Elena Sterling",
    hostStatus: "Superhost (124 reviews)"
  },
  {
    id: 2,
    title: "The Brickwood Loft",
    type: "loft",
    price: 3200,
    location: "Arts District, Metropolis",
    image: "assets/loft.png",
    beds: 2,
    baths: 2,
    sqft: 1450,
    rating: 4.8,
    reviewsCount: 24,
    description: "Located in the beating heart of the Arts District, this industrial-chic brick loft combines raw exposed structural elements with modern sophistication. Enjoy massive steel-framed factory windows, double-height ceilings, a green velvet styling theme, and a top-tier professional chef's kitchen. Ideal for creative minds.",
    amenities: ["Wi-Fi", "Pet Friendly", "In-unit Laundry", "Workspace", "Rooftop Access", "Parking"],
    hostName: "Marcus Brody",
    hostStatus: "Host (48 reviews)"
  },
  {
    id: 3,
    title: "Serene Infinity Villa",
    type: "villa",
    price: 8900,
    location: "Crestview Heights",
    image: "assets/villa.png",
    beds: 4,
    baths: 4.5,
    sqft: 4200,
    rating: 5.0,
    reviewsCount: 9,
    description: "Escape to an architectural masterpiece tucked away in the exclusive Crestview Heights. This minimalist luxury villa features clean geometric lines, an integrated smart home system, a heated infinity-edge swimming pool overlooking the valley, and private manicured Japanese gardens. Ultimate privacy guaranteed.",
    amenities: ["Wi-Fi", "Private Pool", "Gym", "Parking", "Smart Home", "Security System", "Wine Cellar"],
    hostName: "Arthur Vance",
    hostStatus: "Premium Host (86 reviews)"
  },
  {
    id: 4,
    title: "The Nordic Studio",
    type: "studio",
    price: 1950,
    location: "West End District",
    image: "assets/studio.png",
    beds: 1,
    baths: 1,
    sqft: 580,
    rating: 4.7,
    reviewsCount: 38,
    description: "A marvel of micro-luxury design. This bright studio offers a highly optimized layout featuring customizable Scandinavian white oak built-ins, space-saving convertible furniture, premium oak flooring, and a cozy built-in window seat capturing beautiful morning sunlight. Steps away from the local park and cafes.",
    amenities: ["Wi-Fi", "Workspace", "In-unit Laundry", "Bike Storage", "Shared Garden"],
    hostName: "Freya Hansen",
    hostStatus: "Superhost (210 reviews)"
  },
  {
    id: 5,
    title: "The Grand Avenue Residence",
    type: "apartment",
    price: 4500,
    location: "Uptown Boulevard",
    image: "assets/penthouse.png", // Reuse high-end image
    beds: 3,
    baths: 2.5,
    sqft: 1900,
    rating: 4.9,
    reviewsCount: 18,
    description: "Experience the ultimate in traditional high-end city living on historic Grand Avenue. This spacious residence boasts classic crown molding, herringbone hardwood floors, a luxury gas fireplace, a formal dining area, and access to a premium landscaped rooftop terrace. 24/7 concierge desk.",
    amenities: ["Wi-Fi", "Parking", "Concierge", "Rooftop Access", "Storage Unit", "Gym"],
    hostName: "Victor Sterling",
    hostStatus: "Superhost (95 reviews)"
  },
  {
    id: 6,
    title: "The Oasis Studio",
    type: "studio",
    price: 2100,
    location: "Arts District, Metropolis",
    image: "assets/studio.png", // Reuse high-end image
    beds: 1,
    baths: 1,
    sqft: 620,
    rating: 4.6,
    reviewsCount: 14,
    description: "A peaceful green sanctuary in the middle of the lively Arts District. Designed with natural plant-friendly lighting, bamboo wood finishes, and smart-home integrated climate controls, it offers a serene, fully soundproofed environment. Access to a private shared courtyard.",
    amenities: ["Wi-Fi", "Gym", "Pet Friendly", "Shared Garden", "In-unit Laundry", "Workspace"],
    hostName: "Marcus Brody",
    hostStatus: "Host (48 reviews)"
  }
];

// --- 2. GLOBAL STATE ---
let favorites = JSON.parse(localStorage.getItem("luxora_favorites")) || [];
let activeFilters = {
  location: "all",
  price: "all",
  type: "all",
  beds: "all"
};
let activeSort = "featured";
let currentModalListing = null;

// --- 3. DOM ELEMENTS ---
document.addEventListener("DOMContentLoaded", () => {
  const listingsGrid = document.getElementById("listings-grid");
  const listingsCountText = document.getElementById("listings-count-val");
  const favBadge = document.getElementById("fav-badge");
  const themeToggle = document.getElementById("theme-toggle");
  
  // Search inputs
  const searchLocation = document.getElementById("search-location");
  const searchPrice = document.getElementById("search-price");
  const searchType = document.getElementById("search-type");
  const searchBeds = document.getElementById("search-beds");
  const searchBtn = document.getElementById("search-btn");
  
  // Sort select
  const sortSelect = document.getElementById("sort-select");
  
  // Favorites drawer
  const favToggle = document.getElementById("fav-toggle");
  const drawerOverlay = document.getElementById("drawer-overlay");
  const drawer = document.getElementById("drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerContent = document.getElementById("drawer-content");
  
  // Details Modal
  const modalOverlay = document.getElementById("modal-overlay");
  const modalClose = document.getElementById("modal-close");
  
  // --- 4. INITIALIZATION ---
  initTheme();
  renderListings(propertiesData);
  updateFavBadge();
  renderFavoritesDrawer();
  
  // --- 5. EVENT LISTENERS ---
  
  // Theme Toggler
  themeToggle.addEventListener("click", toggleTheme);
  
  // Drawer Toggles
  favToggle.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  
  // Search Panel Filter Application
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    activeFilters.location = searchLocation.value;
    activeFilters.price = searchPrice.value;
    activeFilters.type = searchType.value;
    activeFilters.beds = searchBeds.value;
    applyFiltersAndSort();
  });
  
  // Sort Select Listener
  sortSelect.addEventListener("change", (e) => {
    activeSort = e.target.value;
    applyFiltersAndSort();
  });
  
  // Close Modal Events
  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
});

// --- 6. RENDER FUNCTIONS ---

// Render property grid cards
function renderListings(properties) {
  const grid = document.getElementById("listings-grid");
  const countText = document.getElementById("listings-count-val");
  grid.innerHTML = "";
  
  countText.textContent = properties.length;
  
  if (properties.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <h3>No Listings Found</h3>
        <p>Try adjusting your search criteria or resetting filters.</p>
      </div>
    `;
    return;
  }
  
  properties.forEach(prop => {
    const isFav = favorites.includes(prop.id);
    const card = document.createElement("div");
    card.className = "listing-card";
    
    // Capitalize type for badge
    const badgeText = prop.type.charAt(0).toUpperCase() + prop.type.slice(1);
    
    card.innerHTML = `
      <div class="card-media">
        <span class="card-badge">${badgeText}</span>
        <button class="btn-fav ${isFav ? 'active' : ''}" data-id="${prop.id}" aria-label="Add to favorites">
          <svg viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
        <div class="card-image-wrap">
          <img src="${prop.image}" alt="${prop.title}" class="card-img" loading="lazy">
        </div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${prop.title}</h3>
          <div class="card-price">$${prop.price.toLocaleString()}<span>/mo</span></div>
        </div>
        <div class="card-location">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>${prop.location}</span>
        </div>
        <div class="card-specs">
          <div class="spec-item">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m10.5-3.75h.008v.008H12v-.008zm0 2.25h.008v.008H12v-.008zm-3-2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008z" />
            </svg>
            <span>${prop.beds} Bed${prop.beds > 1 ? 's' : ''}</span>
          </div>
          <div class="spec-item">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3.545L12 6.25M12 6.25L5.25 9M12 6.25v14.75" />
            </svg>
            <span>${prop.baths} Bath${prop.baths > 1 ? 's' : ''}</span>
          </div>
          <div class="spec-item">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v16.5h16.5V3.75H3.75zm1.5 1.5h13.5v13.5H5.25V5.25z" />
            </svg>
            <span>${prop.sqft.toLocaleString()} Sq Ft</span>
          </div>
        </div>
        <button class="btn-view-details" data-id="${prop.id}">
          View Details
          <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
  
  // Attach event listeners dynamically to card buttons
  attachCardEvents();
}

// Attach events to cards for viewing details & toggling favorite status
function attachCardEvents() {
  // Favorites toggle
  document.querySelectorAll(".btn-fav").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute("data-id"));
      toggleFavorite(id, btn);
    });
  });
  
  // View Details trigger
  document.querySelectorAll(".btn-view-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      openDetailsModal(id);
    });
  });
}

// --- 7. FILTER & SORT LOGIC ---

function applyFiltersAndSort() {
  let filtered = [...propertiesData];
  
  // Apply Location filter
  if (activeFilters.location !== "all") {
    filtered = filtered.filter(p => p.location.toLowerCase().includes(activeFilters.location.toLowerCase()));
  }
  
  // Apply Price Range filter
  if (activeFilters.price !== "all") {
    if (activeFilters.price === "under-2500") {
      filtered = filtered.filter(p => p.price < 2500);
    } else if (activeFilters.price === "2500-5000") {
      filtered = filtered.filter(p => p.price >= 2500 && p.price <= 5000);
    } else if (activeFilters.price === "over-5000") {
      filtered = filtered.filter(p => p.price > 5000);
    }
  }
  
  // Apply Property Type filter
  if (activeFilters.type !== "all") {
    filtered = filtered.filter(p => p.type === activeFilters.type);
  }
  
  // Apply Bedroom count filter
  if (activeFilters.beds !== "all") {
    if (activeFilters.beds === "3+") {
      filtered = filtered.filter(p => p.beds >= 3);
    } else {
      filtered = filtered.filter(p => p.beds === parseInt(activeFilters.beds));
    }
  }
  
  // Apply Sorting
  if (activeSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  
  renderListings(filtered);
}

// --- 8. FAVORITES HANDLERS ---

function toggleFavorite(id, elementNode = null) {
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
    if (elementNode) elementNode.classList.add("active");
  } else {
    favorites.splice(index, 1);
    if (elementNode) elementNode.classList.remove("active");
  }
  
  // Sync to localStorage
  localStorage.setItem("luxora_favorites", JSON.stringify(favorites));
  updateFavBadge();
  renderFavoritesDrawer();
  
  // If we un-favorited from inside, re-sync grid buttons state if matches
  if (!elementNode) {
    applyFiltersAndSort();
  }
}

function updateFavBadge() {
  const badge = document.getElementById("fav-badge");
  badge.textContent = favorites.length;
  badge.style.display = favorites.length > 0 ? "flex" : "none";
}

function renderFavoritesDrawer() {
  const drawerContent = document.getElementById("drawer-content");
  drawerContent.innerHTML = "";
  
  if (favorites.length === 0) {
    drawerContent.innerHTML = `
      <div class="drawer-empty-state">
        <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
        <p>Your saved apartments list is empty.</p>
      </div>
    `;
    return;
  }
  
  favorites.forEach(id => {
    const prop = propertiesData.find(p => p.id === id);
    if (!prop) return;
    
    const item = document.createElement("div");
    item.className = "fav-item";
    item.innerHTML = `
      <img src="${prop.image}" alt="${prop.title}">
      <div class="fav-info">
        <h4>${prop.title}</h4>
        <div class="price">$${prop.price.toLocaleString()}/mo</div>
        <button class="btn-remove-fav" data-id="${prop.id}">
          <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-11.5 11.5M8.25 8.25l11.5 11.5" />
          </svg>
          Remove
        </button>
      </div>
    `;
    
    item.querySelector(".btn-remove-fav").addEventListener("click", () => {
      toggleFavorite(prop.id);
    });
    
    drawerContent.appendChild(item);
  });
}

// Open/Close sidebar drawer
function openDrawer() {
  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("drawer").classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeDrawer() {
  document.getElementById("drawer-overlay").classList.remove("active");
  document.getElementById("drawer").classList.remove("active");
  document.body.style.overflow = "auto";
}

// --- 9. DETAILS MODAL HANDLERS ---

function openDetailsModal(id) {
  const prop = propertiesData.find(p => p.id === id);
  if (!prop) return;
  currentModalListing = prop;
  
  const overlay = document.getElementById("modal-overlay");
  const modalGrid = document.querySelector(".modal-grid");
  
  // Populate details
  modalGrid.innerHTML = `
    <!-- Left Details Column -->
    <div class="modal-left">
      <div class="modal-header-section">
        <div class="modal-title-row">
          <h2>${prop.title}</h2>
          <div class="modal-price">$${prop.price.toLocaleString()}<span>/mo</span></div>
        </div>
        <div class="modal-location">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>${prop.location}</span>
        </div>
      </div>
      
      <div class="modal-gallery">
        <img src="${prop.image}" alt="${prop.title}">
      </div>
      
      <div class="modal-specs">
        <div class="modal-spec-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m10.5-3.75h.008v.008H12v-.008zm0 2.25h.008v.008H12v-.008zm-3-2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008v-.008z" />
          </svg>
          <div class="value">${prop.beds}</div>
          <div class="label">Bedrooms</div>
        </div>
        <div class="modal-spec-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3.545L12 6.25M12 6.25L5.25 9M12 6.25v14.75" />
          </svg>
          <div class="value">${prop.baths}</div>
          <div class="label">Bathrooms</div>
        </div>
        <div class="modal-spec-item">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v16.5h16.5V3.75H3.75zm1.5 1.5h13.5v13.5H5.25V5.25z" />
          </svg>
          <div class="value">${prop.sqft.toLocaleString()}</div>
          <div class="label">Sq Feet</div>
        </div>
      </div>
      
      <h3 class="modal-desc-heading">About This Residence</h3>
      <p class="modal-description">${prop.description}</p>
      
      <h3 class="modal-amenities-heading">Premium Amenities</h3>
      <div class="amenities-grid" id="modal-amenities-grid">
        <!-- Will be populated by JS -->
      </div>
    </div>
    
    <!-- Right Booking Column -->
    <div class="modal-right">
      <div class="host-card">
        <div class="host-avatar">${prop.hostName.charAt(0)}${prop.hostName.split(' ')[1]?.charAt(0) || ''}</div>
        <div class="host-info">
          <h4>Hosted by ${prop.hostName}</h4>
          <p>${prop.hostStatus}</p>
        </div>
      </div>
      
      <div class="booking-card" id="booking-card-inner">
        <h3 class="booking-title">Schedule a Viewing</h3>
        <form class="booking-form" id="scheduler-form">
          <div class="form-group">
            <label for="viewer-name">Full Name</label>
            <input type="text" id="viewer-name" class="form-input" placeholder="Your Name" required>
          </div>
          <div class="form-group">
            <label for="viewer-email">Email Address</label>
            <input type="email" id="viewer-email" class="form-input" placeholder="you@example.com" required>
          </div>
          <div class="form-group">
            <label for="view-date">Preferred Date</label>
            <input type="date" id="view-date" class="form-input" required>
          </div>
          
          <div class="price-breakdown">
            <div class="price-row">
              <span>Monthly Rent</span>
              <span>$${prop.price.toLocaleString()}</span>
            </div>
            <div class="price-row">
              <span>Application Fee (Refundable)</span>
              <span>$120</span>
            </div>
            <div class="price-row">
              <span>Processing Service Fee</span>
              <span>$45</span>
            </div>
            <div class="price-row total">
              <span>Estimated Total Due</span>
              <span class="price-val">$${(prop.price + 165).toLocaleString()}</span>
            </div>
          </div>
          
          <button type="submit" class="btn-book">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            Submit Viewing Request
          </button>
        </form>
      </div>
      
      <!-- Success panel -->
      <div class="booking-success-wrap" id="booking-success">
        <div class="success-icon">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
          </svg>
        </div>
        <h4>Request Received</h4>
        <p>A viewing reservation proposal has been sent to <strong>${prop.hostName}</strong>. They will contact you shortly to coordinate details.</p>
        <div class="reservation-summary" style="background:var(--bg-tertiary); padding: 0.75rem 1.25rem; border-radius: var(--radius-sm); border:1px solid var(--border-color); font-size: 0.85rem; text-align: left; width:100%;">
          <div style="margin-bottom:0.25rem;"><strong>Property:</strong> ${prop.title}</div>
          <div style="margin-bottom:0.25rem;"><strong>Date:</strong> <span id="summary-date">TBD</span></div>
          <div><strong>Reviewer:</strong> <span id="summary-name">TBD</span></div>
        </div>
        <button class="btn-success-close" id="success-close-btn">Close Window</button>
      </div>
    </div>
  `;
  
  // Populate amenities with SVG checkmarks
  const amenitiesGrid = document.getElementById("modal-amenities-grid");
  prop.amenities.forEach(amenity => {
    const card = document.createElement("div");
    card.className = "amenity-card";
    card.innerHTML = `
      <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      <span>${amenity}</span>
    `;
    amenitiesGrid.appendChild(card);
  });
  
  // Attach Scheduler Submitter
  const form = document.getElementById("scheduler-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("viewer-name").value;
    const date = document.getElementById("view-date").value;
    
    // Set success fields
    document.getElementById("summary-date").textContent = formatDate(date);
    document.getElementById("summary-name").textContent = name;
    
    // Switch views
    document.getElementById("booking-card-inner").style.display = "none";
    const successPanel = document.getElementById("booking-success");
    successPanel.style.display = "flex";
    
    document.getElementById("success-close-btn").addEventListener("click", closeModal);
  });
  
  // Set date picker minimum date to today
  const dateInput = document.getElementById("view-date");
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  
  overlay.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
  currentModalListing = null;
}

// Helpers
function formatDate(dateString) {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// --- 10. THEME SWITCHING HANDLERS ---

function initTheme() {
  const savedTheme = localStorage.getItem("luxora_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeTogglerIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("luxora_theme", newTheme);
  updateThemeTogglerIcon(newTheme);
}

function updateThemeTogglerIcon(theme) {
  const btn = document.getElementById("theme-toggle");
  if (theme === "light") {
    // Show Moon icon (switch back to dark)
    btn.innerHTML = `
      <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    `;
  } else {
    // Show Sun icon (switch to light)
    btn.innerHTML = `
      <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m0 13.5V21M5.25 12H3m18 0h-2.25m-1.336-6.364l-1.591 1.591M6.82 17.18l-1.591 1.591m12.728 0l-1.591-1.591M6.82 6.82L5.229 5.23m13.542 13.542l-1.591-1.591M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
      </svg>
    `;
  }
}
