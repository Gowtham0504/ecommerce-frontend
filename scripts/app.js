/* =========================
   HAMBURGER MENU (MOBILE)
========================= */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

/* =========================
   SCROLL TO TOP BUTTON
========================= */
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (topBtn) {
    topBtn.style.display = window.scrollY > 200 ? "block" : "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================
   FETCH PRODUCTS FROM API
========================= */
const productGrid = document.getElementById("productGrid");
const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");

// Check if product grid exists (important)
if (productGrid) {
  fetch("https://fakestoreapi.com/products")
    .then(response => {
      if (!response.ok) {
        throw new Error("API response failed");
      }
      return response.json();
    })
    .then(products => {
      if (loadingText) loadingText.style.display = "none";

      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <img src="${product.image}" alt="${product.title}" loading="lazy">
          <h3>${product.title}</h3>
          <p>₹${Math.round(product.price * 80)}</p>
          <button>Add to Cart</button>
        `;

        productGrid.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error fetching products:", error);
      if (loadingText) loadingText.style.display = "none";
      if (errorText) errorText.style.display = "block";
    });
}
