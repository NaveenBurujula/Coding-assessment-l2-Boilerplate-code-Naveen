const products = [
  { id: 1, name: "Tie-Dye Lounge Set", price: 150, image: "images/product1.jpg" },
  { id: 2, name: "Sunburst Tracksuit", price: 150, image: "images/product2.jpg" },
  { id: 3, name: "Retro Red Streetwear", price: 150, image: "images/product3.jpg" },
  { id: 4, name: "Urban Sportwear Combo", price: 150, image: "images/product4.jpg" },
  { id: 5, name: "Oversized Knit & Coat", price: 150, image: "images/product5.jpg" },
  { id: 6, name: "Chic Monochrome Blazer", price: 150, image: "images/product6.jpg" }
];

const cart = {};
const cartItemsEl = document.querySelector('.cart-items');
const subtotalEl = document.querySelector('.subtotal');
const discountEl = document.querySelector('.discount');
const checkoutBtn = document.querySelector('.checkout-btn');

document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = btn.closest('.product-card');
    const id = +card.dataset.id;
    if (cart[id]) return;
    cart[id] = { ...products.find(p => p.id === id), qty: 1 };
    btn.classList.add('active');
    btn.textContent = "Added to Bundle ✓";
    renderCart();
  });
});

function renderCart() {
  cartItemsEl.innerHTML = '';
  let subtotal = 0;
  Object.values(cart).forEach(item => {
    subtotal += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}">
      <div class="info">
        <div>${item.name}</div>
        <div>$${item.price.toFixed(2)}</div>
      </div>
      <div class="qty">
        <button class="minus">-</button>
        <div>${item.qty}</div>
        <button class="plus">+</button>
      </div>
      <div class="remove">🗑️</div>
    `;
    // Quantity handlers
    div.querySelector('.minus').onclick = () => {
      if (item.qty > 1) {
        item.qty--;
      }
      renderCart();
    };
    div.querySelector('.plus').onclick = () => {
      item.qty++;
      renderCart();
    };
    div.querySelector('.remove').onclick = () => {
      delete cart[item.id];
      document.querySelector(`.product-card[data-id="${item.id}"] .add-btn`).classList.remove('active');
      document.querySelector(`.product-card[data-id="${item.id}"] .add-btn`).innerHTML = 'Add to Bundle <span class="plus">+</span>';
      renderCart();
    };
    cartItemsEl.appendChild(div);
  });
  let discount = Object.keys(cart).length >= 3 ? subtotal * 0.3 : 0;
  subtotalEl.textContent = `$${(subtotal - discount).toFixed(2)}`;
  discountEl.textContent = `- $${discount.toFixed(2)} (${discount > 0 ? "30%" : "0%"})`;
  checkoutBtn.disabled = Object.keys(cart).length < 3;
}


