/* Mitraa Café & Couture — shared site behaviour */
const CART_KEY = "mitraa_cart";

function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e){ return []; }
}
function setCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function cartLineKey(id, size, color){ return `${id}__${size}__${color}`; }

function addToCart(id, qty, size, color){
  const cart = getCart();
  const product = getProduct(id);
  size = size || product.sizes[0];
  color = color || product.colors[0];
  const key = cartLineKey(id, size, color);
  const existing = cart.find(l => cartLineKey(l.id, l.size, l.color) === key);
  if (existing) { existing.qty += qty; }
  else { cart.push({ id, qty, size, color }); }
  setCart(cart);
  renderCartDrawer();
  showToast(`Added "${product.name}" to your bag`);
}

function setCartToSingle(id, qty, size, color){
  const product = getProduct(id);
  const cart = [{ id, qty, size: size || product.sizes[0], color: color || product.colors[0] }];
  setCart(cart);
}

function removeFromCart(index){
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
  renderCartDrawer();
}

function changeQty(index, delta){
  const cart = getCart();
  cart[index].qty = Math.max(1, cart[index].qty + delta);
  setCart(cart);
  renderCartDrawer();
}

function cartTotal(cart){
  return cart.reduce((sum, line) => {
    const p = getProduct(line.id);
    return sum + (p ? p.price * line.qty : 0);
  }, 0);
}

function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((n, l) => n + l.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

function renderCartDrawer(){
  const body = document.getElementById("cartDrawerBody");
  const foot = document.getElementById("cartDrawerFoot");
  if (!body) return;
  const cart = getCart();
  if (cart.length === 0){
    body.innerHTML = `<div class="cart-empty">
      <p>Your bag is empty.</p>
      <a href="index.html" class="btn btn-outline" style="margin-top:14px;">Continue shopping</a>
    </div>`;
    foot.innerHTML = "";
    return;
  }
  body.innerHTML = cart.map((line, i) => {
    const p = getProduct(line.id);
    return `<div class="cart-line">
      <img src="${p.images[0]}" alt="${p.name}">
      <div class="cart-line-info">
        <span class="name">${p.name}</span>
        <span class="meta">${line.color} · ${line.size}</span>
        <span class="meta">${formatINR(p.price)}</span>
        <div class="cart-line-qty">
          <div class="qty-stepper">
            <button aria-label="Decrease quantity" onclick="changeQty(${i},-1)">&minus;</button>
            <span>${line.qty}</span>
            <button aria-label="Increase quantity" onclick="changeQty(${i},1)">&plus;</button>
          </div>
          <button class="cart-line-remove" onclick="removeFromCart(${i})">Remove</button>
        </div>
      </div>
    </div>`;
  }).join("");
  foot.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><strong>${formatINR(cartTotal(cart))}</strong></div>
    <a href="checkout.html" class="btn btn-block">Checkout</a>
  `;
}

function showToast(msg){
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.querySelector("span").textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Header interactions ---------- */
function initHeader(){
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");
  if (hamburger){
    hamburger.addEventListener("click", () => mainNav.classList.toggle("open"));
  }
  document.querySelectorAll(".has-dropdown > .dropdown-toggle").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (window.innerWidth <= 860){
        e.preventDefault();
        btn.parentElement.classList.toggle("open");
      }
    });
  });

  const searchToggle = document.getElementById("searchToggle");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  if (searchToggle){
    searchToggle.addEventListener("click", () => {
      searchBar.classList.toggle("open");
      if (searchBar.classList.contains("open")) searchInput.focus();
    });
  }
  if (searchInput){
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q){ searchResults.innerHTML = ""; return; }
      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      ).slice(0, 6);
      searchResults.innerHTML = matches.length
        ? matches.map(p => `<a href="product.html?id=${p.id}"><span>${p.name}</span><span>${formatINR(p.price)}</span></a>`).join("")
        : `<p style="padding:10px 12px; color:#8a8377; font-size:0.88rem;">No products found for "${q}"</p>`;
    });
  }

  const cartToggle = document.getElementById("cartToggle");
  const cartDrawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("overlay");
  function openCart(){
    renderCartDrawer();
    cartDrawer.classList.add("open");
    overlay.classList.add("open");
  }
  function closeCart(){
    cartDrawer.classList.remove("open");
    overlay.classList.remove("open");
  }
  if (cartToggle) cartToggle.addEventListener("click", openCart);
  const cartClose = document.getElementById("cartClose");
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (overlay) overlay.addEventListener("click", closeCart);

  window.__openCart = openCart;
  updateCartCount();
}

/* ---------- Newsletter ---------- */
function initNewsletter(){
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input").value.trim();
    const msg = document.getElementById("newsletterMsg");
    if (!/^\S+@\S+\.\S+$/.test(email)){
      msg.textContent = "Please enter a valid email address.";
      msg.style.color = "#e2897b";
      return;
    }
    msg.textContent = "You're on the list. Welcome to the club!";
    msg.style.color = "var(--gold)";
    form.reset();
  });
}

/* ---------- Shared product card renderer ---------- */
function productCardHTML(p){
  const badge = p.compareAt ? '<span class="product-badge">Sale</span>' : '';
  const compare = p.compareAt ? `<span class="compare">${formatINR(p.compareAt)}</span>` : '';
  return `<div class="product-card">
    <div class="product-media">
      <a href="product.html?id=${p.id}" aria-label="${p.name}">
        ${badge}
        <img class="img-main" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <img class="img-hover" src="${p.images[1]}" alt="" loading="lazy">
      </a>
      <button class="quick-add" onclick="quickAdd(event, ${p.id})">+ Quick add</button>
    </div>
    <a href="product.html?id=${p.id}" class="product-info">
      <div class="cat">${p.category}</div>
      <div class="name">${p.name}</div>
      <div class="price">${compare}<span>${formatINR(p.price)}</span></div>
    </a>
  </div>`;
}
function quickAdd(e, id){
  e.preventDefault();
  e.stopPropagation();
  addToCart(id, 1);
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initNewsletter();
});
