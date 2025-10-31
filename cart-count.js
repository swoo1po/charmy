// cart-count.js

// Cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elements
const cartCountTop = document.getElementById("cart-count");
const cartCountBottom = document.getElementById("bottom-cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Update display counts
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCountTop) cartCountTop.textContent = count;
  if (cartCountBottom) cartCountBottom.textContent = count;
}

// Add product to cart
function addToCart(name, price) {
  let product = cart.find(item => item.name === name);
  if (product) {
    product.quantity++;
  } else {
    cart.push({ name, price: parseFloat(price), quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast("Added to cart!");
}

// Render cart page
function renderCart() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty 💖</p>";
    if (cartTotal) cartTotal.textContent = "Total: ₹0";
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - ₹${item.price} × ${item.quantity}</p>
      <button class="btn small remove-btn">Remove</button>
    `;
    div.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(item.name);
    });
    cartItemsContainer.appendChild(div);
  });

  if (cartTotal) cartTotal.textContent = "Total: ₹" + total;
}

// Remove item
function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

// Event listeners for "Add to Cart" buttons (on shop/index pages)
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.name, button.dataset.price);
  });
});

// Initialize
updateCartCount();
renderCart();
