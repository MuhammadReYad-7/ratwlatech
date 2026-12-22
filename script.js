"use strict";

const products = [
  {
    id: "sentinel-cam-pro", name: "Ratwla Cam Pro 2K", category: "Security", price: 129.99, oldPrice: 159.99, badge: "Best seller",
    rating: 4.9, reviews: 128, image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1000&q=85"],
    description: "See more, worry less. This weather-ready 2K camera gives you crisp live video, intelligent motion alerts, and clear two-way audio from wherever you are.",
    specs: { "Video quality": "2K QHD", "View angle": "160° wide-angle", "Night vision": "Color night view", "Connectivity": "Wi-Fi, 2.4GHz", "Weather rating": "IP65", "Storage": "Cloud or microSD" }
  },
  {
    id: "nimbus-laptop-air", name: "Nimbus Air 14 Laptop", category: "Computers", price: 899.00, oldPrice: null, badge: "New", rating: 4.8, reviews: 86,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85"],
    description: "A lightweight everyday laptop built to keep up. Enjoy a vivid 14-inch display, responsive performance, and all-day battery life in a beautifully portable design.",
    specs: { "Display": "14-inch Full HD", "Memory": "16GB", "Storage": "512GB SSD", "Battery": "Up to 12 hours", "Weight": "1.35 kg", "Warranty": "1 year limited" }
  },
  {
    id: "aura-smart-doorbell", name: "Aura Video Doorbell", category: "Security", price: 89.99, oldPrice: 109.99, badge: "Save 18%", rating: 4.7, reviews: 214,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=1000&q=85"],
    description: "Know who's at your door, even when you're not home. HD video, smart alerts, and two-way talk help you stay connected to your front door around the clock.",
    specs: { "Video quality": "1080p HD", "Field of view": "155°", "Power": "Rechargeable battery", "Audio": "Two-way talk", "Wi-Fi": "2.4GHz", "Installation": "Wireless or wired" }
  },
  {
    id: "orbit-smartphone", name: "Orbit X Smartphone", category: "Mobile", price: 649.00, oldPrice: null, badge: "", rating: 4.8, reviews: 92,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1000&q=85"],
    description: "Powerful where it counts and easy to love. The Orbit X pairs a bright edge-to-edge display with a versatile camera system and dependable all-day performance.",
    specs: { "Display": "6.4-inch OLED", "Storage": "256GB", "Camera": "50MP triple camera", "Battery": "Up to 24 hours", "Connectivity": "5G, Wi-Fi 6", "Warranty": "1 year limited" }
  },
  {
    id: "fortress-alarm-kit", name: "Fortress Home Alarm Kit", category: "Security", price: 219.00, oldPrice: 259.00, badge: "Bundle deal", rating: 4.9, reviews: 167,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1000&q=85"],
    description: "Start protecting the whole home in one simple box. This flexible kit includes a smart hub, door and window sensors, and a motion detector, with app-based setup.",
    specs: { "What's included": "Hub, 2 sensors, motion detector", "Setup": "DIY, app guided", "Connectivity": "Wi-Fi, Bluetooth", "Backup": "Battery backup", "Expansion": "Up to 64 sensors", "Subscription": "Not required" }
  },
  {
    id: "studio-desktop", name: "Studio Desktop Workstation", category: "Computers", price: 1199.00, oldPrice: null, badge: "", rating: 4.7, reviews: 54,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=85"],
    description: "A dependable desktop for demanding days. Built for smooth multitasking, creative projects, and everyday productivity with room to grow as you do.",
    specs: { "Processor": "8-core performance CPU", "Memory": "16GB DDR5", "Storage": "1TB NVMe SSD", "Graphics": "Integrated graphics", "Connectivity": "Wi-Fi 6, Bluetooth", "Warranty": "2 year limited" }
  },
  {
    id: "pulse-earbuds", name: "Pulse Wireless Earbuds", category: "Accessories", price: 79.00, oldPrice: 99.00, badge: "Popular", rating: 4.6, reviews: 303,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1000&q=85"],
    description: "A little more focus, wherever the day takes you. Enjoy rich balanced sound, comfortable fit, clear calls, and a pocket-sized case that keeps you charged on the go.",
    specs: { "Playback": "Up to 7 hours", "With case": "Up to 28 hours", "Noise control": "Active noise reduction", "Water resistance": "IPX4", "Charging": "USB-C, wireless", "Bluetooth": "Version 5.3" }
  },
  {
    id: "volt-power-bank", name: "Volt 20K Power Bank", category: "Accessories", price: 49.99, oldPrice: null, badge: "New", rating: 4.8, reviews: 71,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
    images: ["https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1609592424845-7a4aa8f608e6?auto=format&fit=crop&w=1000&q=85", "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1000&q=85"],
    description: "Keep your essential devices ready for whatever comes next. A high-capacity, travel-friendly power bank with fast charging and multiple ports for everyday flexibility.",
    specs: { "Capacity": "20,000mAh", "Output": "Up to 30W USB-C", "Ports": "2 USB-C, 1 USB-A", "Charging": "Fast charge", "Travel": "Airline compliant", "Warranty": "1 year limited" }
  }
];

const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const filterButtons = [...document.querySelectorAll(".filter-tab")];
const searchInput = document.getElementById("site-search");
const activeSearch = document.getElementById("active-search");
const cart = loadCart();
let activeCategory = "All";
let searchTerm = "";
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("sentineltech-cart") || "[]");
    return Array.isArray(saved) ? saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    console.warn("Could not read the saved cart.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("sentineltech-cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the cart in this browser.", error);
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
}

function productCard(product) {
  const badge = product.badge ? `<span class="product-badge ${product.badge.toLowerCase().includes("save") ? "sale" : product.badge === "New" ? "new" : ""}">${product.badge}</span>` : "";
  const oldPrice = product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : "";
  return `
    <article class="product-card">
      <div class="product-image-wrap" data-product="${product.id}" tabindex="0" role="button" aria-label="View ${product.name} details">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${badge}
        <button class="wishlist-button" type="button" aria-label="Add ${product.name} to wishlist" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <a class="product-name" href="#product-${product.id}" data-product="${product.id}">${product.name}</a>
        <div class="product-rating" aria-label="${product.rating} out of 5 stars">★★★★★ <small>${product.rating} (${product.reviews})</small></div>
        <div class="product-price-row"><span class="product-price">${formatPrice(product.price)}${oldPrice}</span>
          <button class="add-cart-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
        </div>
      </div>
    </article>`;
}

function getVisibleProducts() {
  const term = searchTerm.trim().toLowerCase();
  const selected = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = !term || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
  const sort = document.getElementById("sort-select").value;
  if (sort === "price-low") selected.sort((a, b) => a.price - b.price);
  if (sort === "price-high") selected.sort((a, b) => b.price - a.price);
  if (sort === "rating") selected.sort((a, b) => b.rating - a.rating);
  return selected;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.innerHTML = visible.map(productCard).join("");
  emptyState.hidden = visible.length > 0;
  activeSearch.hidden = !searchTerm.trim();
  activeSearch.innerHTML = searchTerm.trim() ? `Showing results for <strong>“${escapeHTML(searchTerm.trim())}”</strong> · ${visible.length} product${visible.length === 1 ? "" : "s"}` : "";
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === category));
  renderProducts();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart`);
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("drawer-cart-count").textContent = `(${totalCount})`;
  document.getElementById("cart-subtotal").textContent = formatPrice(totalPrice);
  document.getElementById("cart-empty").hidden = cart.length > 0;
  document.getElementById("cart-summary").hidden = cart.length === 0;
  document.getElementById("cart-items").innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    return `<article class="cart-line">
      <img src="${product.image}" alt="">
      <div class="cart-line-info"><strong>${product.name}</strong><small>${formatPrice(product.price)} each</small>
        <div class="quantity-control"><button type="button" data-quantity="-1" data-id="${product.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-id="${product.id}" aria-label="Increase quantity">+</button></div>
      </div>
      <div class="cart-line-price">${formatPrice(product.price * item.quantity)}<br><button class="remove-item" type="button" data-remove="${product.id}">Remove</button></div>
    </article>`;
  }).join("");
}

function changeQuantity(productId, amount) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  saveCart();
  renderCart();
}

function setOverlay(open) {
  document.getElementById("overlay").classList.toggle("is-visible", open);
  document.body.classList.toggle("no-scroll", open);
}

function openCart() {
  closeProductModal();
  document.getElementById("cart-drawer").classList.add("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
  setOverlay(true);
  document.getElementById("close-cart").focus();
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("is-open");
  document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
  const modalOpen = document.getElementById("product-modal").classList.contains("is-open");
  setOverlay(modalOpen);
}

function openProductModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  closeCart();
  const modal = document.getElementById("product-modal");
  const oldPrice = product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : "";
  document.getElementById("product-detail-content").innerHTML = `
    <div class="detail-grid">
      <div class="detail-gallery">
        <img class="detail-main-image" id="detail-main-image" src="${product.images[0]}" alt="${product.name}">
        <div class="detail-thumbnails">${product.images.map((image, index) => `<button class="detail-thumbnail ${index === 0 ? "active" : ""}" type="button" data-image="${image}" aria-label="View product image ${index + 1}"><img src="${image}" alt=""></button>`).join("")}</div>
      </div>
      <div class="detail-info">
        <span class="product-category">${product.category}</span>
        <h2 id="modal-product-name">${product.name}</h2>
        <div class="product-rating" aria-label="${product.rating} out of 5 stars">★★★★★ <small>${product.rating} (${product.reviews} reviews)</small></div>
        <p class="detail-description">${product.description}</p>
        <div class="detail-price">${formatPrice(product.price)}${oldPrice}</div>
        <div class="availability"><i></i> In stock — ready to ship</div>
        <h3>Product details</h3>
        <ul class="spec-list">${Object.entries(product.specs).map(([label, value]) => `<li><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></li>`).join("")}</ul>
        <button class="button button-primary detail-add" type="button" data-add="${product.id}">Add to cart <span>→</span></button>
      </div>
    </div>`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  setOverlay(true);
  document.getElementById("close-modal").focus();
  history.replaceState(null, "", `#product-${product.id}`);
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  setOverlay(document.getElementById("cart-drawer").classList.contains("is-open"));
  if (location.hash.startsWith("#product-")) history.replaceState(null, "", "#products");
}

document.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  if (filter) setCategory(filter.dataset.filter);

  const categoryLink = event.target.closest("[data-category-link], [data-nav-category], [data-offer-filter]");
  if (categoryLink) {
    const category = categoryLink.dataset.categoryLink || categoryLink.dataset.navCategory || categoryLink.dataset.offerFilter;
    if (category) setCategory(category);
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(addButton.dataset.add);

  const productTarget = event.target.closest("[data-product]");
  if (productTarget && !event.target.closest(".wishlist-button")) openProductModal(productTarget.dataset.product);

  const favorite = event.target.closest(".wishlist-button");
  if (favorite) {
    favorite.classList.toggle("is-favorite");
    favorite.setAttribute("aria-pressed", favorite.classList.contains("is-favorite"));
    favorite.textContent = favorite.classList.contains("is-favorite") ? "♥" : "♡";
    showToast(favorite.classList.contains("is-favorite") ? "Added to your wishlist" : "Removed from your wishlist");
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) changeQuantity(quantityButton.dataset.id, Number(quantityButton.dataset.quantity));

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) changeQuantity(removeButton.dataset.remove, -Infinity);

  const thumbnail = event.target.closest("[data-image]");
  if (thumbnail) {
    document.getElementById("detail-main-image").src = thumbnail.dataset.image;
    document.querySelectorAll(".detail-thumbnail").forEach(button => button.classList.toggle("active", button === thumbnail));
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();
    document.getElementById("main-nav").classList.remove("is-open");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-image-wrap[role='button']")) {
    event.preventDefault();
    openProductModal(event.target.dataset.product);
  }
});

document.getElementById("search-form").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = searchInput.value;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", () => {
  if (!searchInput.value.trim()) {
    searchTerm = "";
    renderProducts();
  }
});
document.getElementById("sort-select").addEventListener("change", renderProducts);
document.getElementById("view-all-link").addEventListener("click", () => {
  setCategory("All");
  searchTerm = "";
  searchInput.value = "";
});
document.getElementById("clear-filters").addEventListener("click", () => {
  setCategory("All");
  searchTerm = "";
  searchInput.value = "";
});
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
document.getElementById("close-modal").addEventListener("click", closeProductModal);
document.getElementById("overlay").addEventListener("click", () => { closeCart(); closeProductModal(); });
document.getElementById("continue-shopping").addEventListener("click", () => { closeCart(); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); });
document.getElementById("continue-shopping-bottom").addEventListener("click", closeCart);
document.getElementById("checkout-button").addEventListener("click", () => showToast("Checkout is not connected yet. Contact us and we'll be happy to help."));

document.getElementById("menu-toggle").addEventListener("click", event => {
  const nav = document.getElementById("main-nav");
  const isOpen = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.getElementById("main-nav").classList.remove("is-open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}));

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get("name").toString().trim();
  document.getElementById("form-feedback").textContent = `Thanks${name ? `, ${name}` : ""}! Your message is ready. This demo form is not connected to a mail service.`;
  event.currentTarget.reset();
});
document.getElementById("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletter-feedback").textContent = "Thanks for signing up! This demo isn't connected to a mailing list.";
  event.currentTarget.reset();
});

document.getElementById("current-year").textContent = new Date().getFullYear();
renderProducts();
renderCart();

if (location.hash.startsWith("#product-")) {
  const productId = location.hash.slice("#product-".length);
  if (products.some(product => product.id === productId)) openProductModal(productId);
}
