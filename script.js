const products = [
  { id: 1, name: "xbox revolution X UNLIMITED controller", price: 175.90, category: "controller", image: "https://media.nacongaming.com/media/catalog/product/x/b/xbxrevolutionxu_main.webp" },
  { id: 2, name: "RIG 500HD headset", price: 69.90, category: "headset", image: "https://media.nacongaming.com/media/catalog/product/r/i/rig_600_pro_hs_hx_main.webp" },
  { id: 3, name: "CL-7500M Gaming Keyboard", price: 74.90, category: "keyboard", image: "https://media.nacongaming.com/media/catalog/product/p/c/pccl-750omfr_main.webp" },
  { id: 4, name: "GM-300 Gaming Mouse", price: 24.90, category: "mouse", image: "https://media.nacongaming.com/media/catalog/product/p/c/pcgm-300_main.webp" },
  { id: 5, name: "BenQ Zowie XL2546K", price: 369.99, category: "accessory", image: "https://image.benq.com/is/image/benqco/xl2546k-2-3?$ResponsivePreset$&fmt=png-alpha" },
  { id: 6, name: "YETI GX", price: 89.99, category: "accessory", image: "https://resource.logitech.com/content/dam/gaming/en/plp-microphones/pdp-yeti-gx-gaming-microphone/yeti-gx-gallery-1.png" },
  { id: 7, name: "PWR's Jinwoo's mouspad", price: 19.99, category: "accessory", image: "https://pwr.supply/cdn/shop/files/20250718-PWRxSL-volx_studio-11.jpg?v=1753102298&width=1080" },
  { id: 8, name: "PCCH-310 white gaming chair", price: 299.99, category: "accessory", image: "https://media.nacongaming.com/media/catalog/product/p/c/pcch-310white_main.webp" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  count.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function loadProducts(category = "") {
  const container = document.getElementById("product-list");
  const searchTerm = document.getElementById("search-input").value.toLowerCase();
  container.innerHTML = "";

  const filtered = products.filter(p =>
    (!category || p.category === category) && p.name.toLowerCase().includes(searchTerm)
  );

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });

  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalBox = document.getElementById("total-price");

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>${item.quantity} × $${item.price.toFixed(2)}</p>
      </div>
      <button onclick="removeFromCart(${index})" class="remove-btn">×</button>
    `;
    container.appendChild(div);
  });

  totalBox.textContent = `Total: $${total.toFixed(2)}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

function checkout() {
  if (cart.length === 0) return alert("Your cart is empty!");
  alert("Thank you for your purchase!");
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
}

// Sidebar toggle
const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");
const overlay = document.getElementById("overlay");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
  overlay.classList.add("show");
  renderCart();
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
});

overlay.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
});

document.getElementById("checkout-btn").addEventListener("click", checkout);
document.getElementById("search-input").addEventListener("input", () => loadProducts());

document.querySelectorAll("nav a[data-category]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const category = link.getAttribute("data-category");
    loadProducts(category);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadProducts();
});
