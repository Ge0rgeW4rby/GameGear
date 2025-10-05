const products = [
  {
    id: 1,
    name: "xbox revolution X UNLIMITED controller",
    price: 175.90,
    category: "controller",
    image: "https://media.nacongaming.com/media/catalog/product/x/b/xbxrevolutionxu_main.webp"
  },
  {
    id: 2,
    name: "RIG 500HD headset",
    price: 69.90,
    category: "headset",
    image: "https://media.nacongaming.com/media/catalog/product/r/i/rig_600_pro_hs_hx_main.webp"
  },
  {
    id: 3,
    name: "CL-7500M Gaming Keyboard",
    price: 74.90,
    category: "keyboard",
    image: "https://media.nacongaming.com/media/catalog/product/p/c/pccl-750omfr_main.webp"
  },
  {
    id: 4,
    name: "GM-300 Gaming Mouse",
    price: 24.90,
    category: "mouse",
    image: "https://media.nacongaming.com/media/catalog/product/p/c/pcgm-300_main.webp"
  },
  {
    id: 5,
    name: "BenQ Zowie XL2546K",
    price: 369.99,
    category:"accessory",
    image: "https://image.benq.com/is/image/benqco/xl2546k-2-3?$ResponsivePreset$&fmt=png-alpha"
  },
  {
    id: 6,
    name: "YETI GX",
    price: 89.99,
    category: "accessory",
    image: "https://resource.logitech.com/content/dam/gaming/en/plp-microphones/pdp-yeti-gx-gaming-microphone/yeti-gx-gallery-1.png"
  },
  {
    id: 7,
    name: "PWR's Jinwoo's mouspad",
    price: 19.99,
    category: "accessory",
    image: "https://pwr.supply/cdn/shop/files/20250718-PWRxSL-volx_studio-11.jpg?v=1753102298&width=1080"
  },
  {
    id: 8,
    name: "PCCH-310 white gaming chair",
    price: 299.99,
    category: "accessory",
    image: "https://media.nacongaming.com/media/catalog/product/p/c/pcch-310white_main.webp"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const counter = document.getElementById("cart-count");
  if (counter) counter.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadProducts() {
  const container = document.getElementById("product-list");
  const searchInput = document.getElementById("search-input");
  if (!container) return;

  const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
  container.innerHTML = "";

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm)
  );

  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
  }
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function loadCart() {
  const container = document.getElementById("cart-items");
  const totalBox = document.getElementById("total-price");
  const checkoutBox = document.getElementById("checkout-box");
  if (!container || !totalBox || !checkoutBox) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    totalBox.textContent = "";
    checkoutBox.innerHTML = "";
    return;
  }

  let total = 0;
  container.innerHTML = "";
  cart.forEach((product, index) => {
    const subtotal = product.price * product.quantity;
    total += subtotal;
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>${product.quantity} × $${product.price.toFixed(2)} = <strong>$${subtotal.toFixed(2)}</strong></p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    container.appendChild(div);
  });

  totalBox.textContent = `Total: $${total.toFixed(2)}`;
  checkoutBox.innerHTML = `<button onclick="checkout()">Place Order</button>`;
}

function removeFromCart(index) {
  if (confirm("Remove this item from cart?")) {
    cart.splice(index, 1);
    saveCart();
    loadCart();
    updateCartCount();
  }
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  alert("Thank you for your order!");
  cart = [];
  saveCart();
  loadCart();
  updateCartCount();
}

function getCategoryFromURL() {
  const url = new URL(window.location.href);
  return url.searchParams.get("type");
}

function loadCategoryPage() {
  const category = getCategoryFromURL();
  const container = document.getElementById("product-list");
  const title = document.getElementById("category-title");

  if (!category || !container || !title) return;

  const filtered = products.filter(p => p.category === category);
  title.textContent = category.charAt(0).toUpperCase() + category.slice(1);

  if (filtered.length === 0) {
    container.innerHTML = "<p>No products found in this category.</p>";
    return;
  }

  container.innerHTML = "";
  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  if (document.getElementById("product-list") && window.location.pathname.includes("category.html")) {
    loadCategoryPage();
  } else if (document.getElementById("product-list")) {
    loadProducts();
    const searchBox = document.getElementById("search-input");
    if (searchBox) {
      searchBox.addEventListener("input", loadProducts);
    }
  }
  if (document.getElementById("cart-items")) loadCart();
});
