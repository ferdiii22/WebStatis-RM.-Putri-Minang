const CONFIG = {
  grabfood: "https://app.grab.com/s/OiAj8x4j",
  whatsapp: "6285218118318",
  telepon: "085218118318",
  teleponTampil: "+62 852-1811-8318",
  instagram: "",
  showPrice: false
};

const BUSINESS_ADDRESS = "Jalan Siliwangi Kasturi No.5, Cirendang, Kuningan, Kabupaten Kuningan, Jawa Barat 45517";

// Ganti ilustrasi kategori ini dengan foto asli lewat properti image.
const MENU_ITEMS = [
  { category: "Paket Nasi", name: "Nasi Campur Rendang", description: "Nasi hangat dengan rendang berbumbu kaya rempah.", image: "images/menu-paket.svg", price: "" },
  { category: "Paket Nasi", name: "Nasi Campur Ikan Kembung + Teh Tawar", description: "Ikan kembung dan nasi campur ditemani teh tawar.", image: "images/menu-paket.svg", price: "" },
  { category: "Paket Nasi", name: "Nasi Campur Ayam", description: "Nasi campur dengan pilihan ayam goreng, bakar, atau gulai, plus teh tawar.", image: "images/menu-paket.svg", price: "" },
  { category: "Lauk Pauk", name: "Rendang Daging", description: "Daging dengan bumbu rendang khas Minang.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Ayam Goreng", description: "Ayam berbumbu yang digoreng hingga keemasan.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Ayam Bakar", description: "Ayam berbumbu yang dibakar hingga harum.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Ayam Gulai", description: "Ayam dalam gulai kaya rempah.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Ikan Kembung", description: "Ikan kembung, pilihan lauk bercita rasa gurih.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Dendeng Balado", description: "Dendeng dengan balado pedas khas rumah makan Padang.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Telur Balado", description: "Telur dengan balutan sambal balado.", image: "images/menu-lauk.svg", price: "" },
  { category: "Lauk Pauk", name: "Perkedel", description: "Perkedel lembut yang pas sebagai pelengkap hidangan.", image: "images/menu-lauk.svg", price: "" },
  { category: "Sayuran & Pelengkap", name: "Gulai Nangka (Cubadak)", description: "Gulai nangka muda dengan kuah berbumbu.", image: "images/menu-pelengkap.svg", price: "" },
  { category: "Sayuran & Pelengkap", name: "Daun Singkong Rebus", description: "Daun singkong rebus, pelengkap kesukaan masakan Minang.", image: "images/menu-pelengkap.svg", price: "" },
  { category: "Sayuran & Pelengkap", name: "Sambal Hijau dan Sambal Merah", description: "Dua pilihan sambal untuk menambah nikmat santapan.", image: "images/menu-pelengkap.svg", price: "" },
  { category: "Minuman", name: "Teh Tawar", description: "Teh sederhana untuk menemani hidangan.", image: "images/menu-minuman.svg", price: "" },
  { category: "Minuman", name: "Es Teh Manis", description: "Teh manis dingin yang menyegarkan.", image: "images/menu-minuman.svg", price: "" },
  { category: "Minuman", name: "Es Jeruk", description: "Minuman jeruk dingin yang segar.", image: "images/menu-minuman.svg", price: "" }
];

const menuGrid = document.querySelector("#menu-grid");
const filterContainer = document.querySelector("#menu-filters");
const categories = ["Semua", ...new Set(MENU_ITEMS.map((item) => item.category))];

function renderMenu(category = "Semua") {
  const items = category === "Semua"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === category);

  menuGrid.innerHTML = items.map((item, index) => {
    const price = CONFIG.showPrice && item.price
      ? `<p class="menu-price">${escapeHtml(item.price)}</p>`
      : "";
    return `
      <article class="menu-card" style="--card-index: ${index}">
        <img src="${escapeHtml(item.image)}" alt="Ilustrasi ${escapeHtml(item.name)}" loading="lazy">
        <div class="menu-card-body">
          <p class="menu-category">${escapeHtml(item.category)}</p>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="menu-card-description">${escapeHtml(item.description)}</p>
          ${price}
        </div>
      </article>
    `;
  }).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderFilters() {
  filterContainer.innerHTML = categories.map((category, index) => `
    <button class="filter-button" type="button" data-category="${escapeHtml(category)}" aria-pressed="${index === 0}">
      ${escapeHtml(category)}
    </button>
  `).join("");
}

function configureContactLinks() {
  const grabfoodUrl = CONFIG.grabfood.trim();
  const phone = CONFIG.whatsapp.replace(/\D/g, "");
  const telephone = CONFIG.telepon.trim();
  const whatsappUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent("Halo RM. Putri Minang, saya ingin memesan...")}`
    : "";
  const heroActions = document.querySelector("#hero-order-actions");
  const locationActions = document.querySelector("#location-order-actions");
  const floatingActions = document.querySelector("#floating-order-actions");
  const phoneDisplay = document.querySelector("#phone-display");

  heroActions.replaceChildren();
  locationActions.replaceChildren();
  floatingActions.replaceChildren();

  if (grabfoodUrl) {
    const grabfoodHero = createOrderLink("button button-gold", grabfoodUrl, "Pesan via GrabFood");
    const grabfoodLocation = createOrderLink("button button-location", grabfoodUrl, "Pesan via GrabFood");
    heroActions.insertAdjacentHTML("beforeend", grabfoodHero);
    locationActions.insertAdjacentHTML("beforeend", grabfoodLocation);
    floatingActions.insertAdjacentHTML("beforeend", createOrderLink("floating-order", grabfoodUrl, "Pesan via GrabFood"));
  }

  if (whatsappUrl) {
    heroActions.insertAdjacentHTML("beforeend", createOrderLink("button button-outline", whatsappUrl, "Pesan via WhatsApp"));
    locationActions.insertAdjacentHTML("beforeend", createOrderLink("button button-whatsapp", whatsappUrl, "Pesan via WhatsApp"));
    floatingActions.insertAdjacentHTML("beforeend", createOrderLink("floating-order floating-whatsapp", whatsappUrl, "Pesan via WhatsApp"));
  }
  floatingActions.hidden = floatingActions.childElementCount === 0;

  if (telephone) {
    locationActions.insertAdjacentHTML("beforeend", `<a class="button button-phone" href="tel:${escapeHtml(telephone)}">Telepon</a>`);
  }
  const displayedTelephone = CONFIG.teleponTampil.trim();
  phoneDisplay.hidden = !displayedTelephone;
  document.querySelector("#phone-number").textContent = displayedTelephone;

  const socialLinks = document.querySelector("#social-links");
  if (CONFIG.instagram.trim()) {
    const instagramUrl = /^https?:\/\//i.test(CONFIG.instagram)
      ? CONFIG.instagram
      : `https://www.instagram.com/${encodeURIComponent(CONFIG.instagram.replace(/^@/, ""))}/`;
    socialLinks.innerHTML = `<a class="social-link" href="${escapeHtml(instagramUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram RM. Putri Minang">IG</a>`;
  } else {
    socialLinks.hidden = true;
  }
}

function createOrderLink(className, url, label) {
  return `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
}

function configureLocation() {
  const encodedAddress = encodeURIComponent(BUSINESS_ADDRESS);
  document.querySelector(".map-frame iframe").src = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
  document.querySelector(".maps-link").href = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
}

function configureNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#nav-menu");
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
    menu.classList.toggle("is-open", !isOpen);
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu navigasi");
      menu.classList.remove("is-open");
    }
  });
}

function configureReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

renderFilters();
renderMenu();
configureContactLinks();
configureLocation();
configureNavigation();
configureReveal();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  filterContainer.querySelectorAll(".filter-button").forEach((filter) => {
    filter.setAttribute("aria-pressed", String(filter === button));
  });
  renderMenu(button.dataset.category);
});
