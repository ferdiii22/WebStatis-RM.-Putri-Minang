const CONFIG = {
  grabfood: "https://app.grab.com/s/OiAj8x4j",
  whatsapp: "6285218118318",
  telepon: "085218118318",
  teleponTampil: "+62 852-1811-8318",
  instagram: "",
  showPrice: true
};

const BUSINESS_ADDRESS = "Jalan Siliwangi Kasturi No.5, Cirendang, Kuningan, Kabupaten Kuningan, Jawa Barat 45517";

// Ganti ilustrasi kategori ini dengan foto asli lewat properti image.
const MENU_ITEMS = [
  { nama: "Paket Hemat Nasi Campur Ayam Goreng", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan ayam goreng", price: 12000, image: "images/menu-paket.svg" },
  { nama: "Paket Hemat Nasi Campur Rendang", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan rendang", price: 12000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Rendang", kategori: "Paket Nasi Campur", deskripsi: "Nasi hangat dengan rendang berbumbu kaya rempah.", price: 19000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Ayam Bakar", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan ayam bakar berbumbu hingga harum.", price: 19000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Ikan Kembung", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan ikan kembung gurih.", price: 17000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Ayam Goreng", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan ayam berbumbu yang digoreng keemasan.", price: 19000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Ayam Gulai", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan ayam dalam gulai kaya rempah.", price: 19000, image: "images/menu-paket.svg" },
  { nama: "Nasi Campur Kikil", kategori: "Paket Nasi Campur", deskripsi: "Nasi campur dengan kikil berbumbu khas Minang.", price: 30000, image: "images/menu-paket.svg" },
  { nama: "Rendang Daging", kategori: "Lauk Pauk (satuan)", deskripsi: "Daging dengan bumbu rendang khas Minang.", price: 14000, image: "images/menu-lauk.svg" },
  { nama: "Ikan Kembung", kategori: "Lauk Pauk (satuan)", deskripsi: "Ikan kembung, pilihan lauk bercita rasa gurih.", price: 13000, image: "images/menu-lauk.svg" },
  { nama: "Perkedel Kentang", kategori: "Lauk Pauk (satuan)", deskripsi: "Perkedel kentang lembut yang pas sebagai lauk.", price: 5000, image: "images/menu-lauk.svg" },
  { nama: "Telur Balado", kategori: "Lauk Pauk (satuan)", deskripsi: "Telur dengan balutan sambal balado.", price: 5000, image: "images/menu-lauk.svg" },
  { nama: "Peyek Udang", kategori: "Lauk Pauk (satuan)", deskripsi: "Peyek renyah dengan udang gurih.", price: 5000, image: "images/menu-lauk.svg" },
  { nama: "Gulai Nangka", kategori: "Sayuran & Pelengkap", deskripsi: "Gulai nangka muda dengan kuah berbumbu.", price: 0, image: "images/menu-pelengkap.svg" },
  { nama: "Daun Singkong", kategori: "Sayuran & Pelengkap", deskripsi: "Daun singkong rebus, pelengkap kesukaan masakan Minang.", price: 0, image: "images/menu-pelengkap.svg" },
  { nama: "Teh Tawar", kategori: "Minuman", deskripsi: "Teh sederhana untuk menemani hidangan.", price: 0, image: "images/menu-minuman.svg" },
  { nama: "Es Teh Manis", kategori: "Minuman", deskripsi: "Teh manis dingin yang menyegarkan.", price: 8000, image: "images/menu-minuman.svg" },
  { nama: "Es Jeruk", kategori: "Minuman", deskripsi: "Minuman jeruk dingin yang segar.", price: 13000, image: "images/menu-minuman.svg" },
  { nama: "Jus Alpukat", kategori: "Minuman", deskripsi: "Jus alpukat lembut dan menyegarkan.", price: 13000, image: "images/menu-minuman.svg" }
];

const menuGrid = document.querySelector("#menu-grid");
const filterContainer = document.querySelector("#menu-filters");
const categories = ["Semua", ...new Set(MENU_ITEMS.map((item) => item.kategori))];
const favoriteNames = new Set([
  "Nasi Campur Rendang",
  "Nasi Campur Ayam Bakar",
  "Nasi Campur Ikan Kembung"
]);
const rupiahFormatter = new Intl.NumberFormat("id-ID");

function renderMenu(category = "Semua") {
  const visibleCategories = category === "Semua"
    ? categories.slice(1)
    : [category];

  menuGrid.innerHTML = visibleCategories.map((menuCategory) => {
    const items = MENU_ITEMS.filter((item) => item.kategori === menuCategory);
    const cards = items.map((item, index) => {
      const priceLabel = item.price === 0
        ? "Gratis"
        : `Rp${rupiahFormatter.format(item.price)}`;
      const favorite = favoriteNames.has(item.nama)
        ? '<span class="menu-favorite">Favorit</span>'
        : "";
      const teaNote = item.kategori === "Paket Nasi Campur"
        ? '<p class="menu-inclusion">sudah termasuk teh tawar</p>'
        : "";
      const price = CONFIG.showPrice
        ? `<p class="menu-price">${priceLabel}</p>`
        : "";
      return `
        <article class="menu-card" style="--card-index: ${index}">
          ${favorite}
          <img src="${escapeHtml(item.image)}" alt="Ilustrasi ${escapeHtml(item.nama)}" loading="lazy">
          <div class="menu-card-body">
            <h3>${escapeHtml(item.nama)}</h3>
            <p class="menu-card-description">${escapeHtml(item.deskripsi)}</p>
            ${teaNote}
            ${price}
          </div>
        </article>
      `;
    }).join("");
    return `
      <section class="menu-category-group" aria-label="${escapeHtml(menuCategory)}">
        <h3 class="menu-group-title">${escapeHtml(menuCategory)}</h3>
        <div class="menu-category-cards">${cards}</div>
      </section>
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
