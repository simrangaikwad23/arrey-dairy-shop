// script.js

let cart = [];

// Load cart
function loadCart() {
  const stored = localStorage.getItem('cart');
  if (stored) {
    try {
      cart = JSON.parse(stored);
    } catch (e) {
      cart = [];
    }
  } else {
    cart = [];
  }
  updateCartBadge();
}

// Save cart
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

// Update cart badge count
function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
}

// Add to cart
function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  // small toast or alert
  alert(`${item.name} added to cart`);
}

// Render cart items on cart page
function renderCart() {
  loadCart();
  const container = document.getElementById('cart-items');
  if (!container) return;
  container.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.marginBottom = '10px';
      div.innerHTML = `
        <span>${item.name} × ${item.qty}</span>
        <span>₹ ${item.price * item.qty}</span>
        <button onclick="removeFromCart('${item.id}')">Remove</button>
      `;
      container.append(div);
      total += item.price * item.qty;
    });
    const totDiv = document.createElement('div');
    totDiv.className = 'order-summary';
    totDiv.innerHTML = `<h3>Total: ₹ ${total}</h3>`;
    container.append(totDiv);
  }
}

// Remove from cart
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

// Submit order
function submitOrder(e) {
  e.preventDefault();
  loadCart();
  if (cart.length === 0) {
    alert("Cart is empty! Add items first.");
    return;
  }
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  if (!name || !phone || !address) {
    alert("Please fill all delivery details.");
    return;
  }
  // Here you’d send to server; for now just show confirmation
  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  alert(`Thank you, ${name}! Your order for ₹${total} has been placed.\nDelivery to: ${address}`);
  // reset
  cart = [];
  saveCart();
  window.location.href = 'index.html';
}

// On page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  if (document.getElementById('cart-items')) {
    renderCart();
  }
});
