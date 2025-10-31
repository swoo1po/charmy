// Mobile menu
// Mobile menu toggle
 
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuBtn.classList.toggle('open');
  });


// Cart logic
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ...existing code...

function updateCartCount() {
  // Update all cart count spans (header + bottom nav)
  const counts = document.querySelectorAll('#cart-count, #bottom-cart-count');
  // Sum all quantities
  const totalCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  counts.forEach(el => {
    if (el) el.textContent = totalCount;
  });
}
updateCartCount();

// ...existing code...

// Add to cart
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);

    // Check if product already in cart
    let existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Toast Notification
    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.className = "toast show";
      setTimeout(() => {
        toast.className = "toast";
      }, 2500);
    }
    showToast(`${name} added to cart!`);
  });
});

// Render cart on cart.html
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    if (totalEl) totalEl.textContent = "";
    return;
  }

  // ...existing code...

let html = "<ul>";
let total = 0;
cart.forEach((item, i) => {
  html += `<li>${item.name} - ₹${item.price.toFixed(2)} × ${item.quantity || 1}
  <button onclick="removeItem(${i})">Remove</button></li>`;
  total += item.price * (item.quantity || 1);
});
html += "</ul>";
container.innerHTML = html;
if (totalEl) totalEl.textContent = "Total: ₹" + total.toFixed(2);
  
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Checkout Modal Logic
function checkout() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  const modal = document.getElementById("checkoutModal");
  const closeBtn = document.querySelector(".close-btn");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

renderCart();
checkout();