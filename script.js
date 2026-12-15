
let allProducts = [
  { id: 1, name: "Stylish Kurti", price: 799, old: 1599, cat: "Fashion", img: "👗", desc: "Cotton Kurti - Super Comfort" },
  { id: 2, name: "Wireless Earbuds", price: 1299, old: 2999, cat: "Electronics", img: "🎧", desc: "Bluetooth 5.0 - 24H Battery" },
  { id: 3, name: "Lipstick Set", price: 499, old: 999, cat: "Beauty", img: "💄", desc: "Matte - 6 Colors Combo" },
  { id: 4, name: "Sneakers", price: 1499, old: 2999, cat: "Fashion", img: "👟", desc: "Trendy Sneakers" },
  { id: 5, name: "Smart Watch", price: 1999, old: 4999, cat: "Electronics", img: "⌚", desc: "Fitness + Calling" },
  { id: 6, name: "Bedsheet", price: 699, old: 1299, cat: "Home", img: "🛏️", desc: "Cotton King Size" }
];


function showProducts(list) {
  let box = document.getElementById('products');
  if (!box) return;
  box.innerHTML = list.map(p => `
    <div class="product-card">
      <div style="font-size:80px; text-align:center;">${p.img}</div>
      <h3>${p.name}</h3>
      <p>⭐ 4.5 | ${p.cat}</p>
      <h3>₹${p.price} <del style="color:gray; font-size:13px;">₹${p.old}</del></h3>
      <p>${p.desc}</p>
      <button onclick="goProduct(${p.id})">View Details</button>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
}


function goProduct(id) {
  localStorage.setItem('selected', id);
  window.location = 'product.html';
}
function loadProductDetail() {
  let id = localStorage.getItem('selected') || 1;
  let p = allProducts.find(x => x.id == id);
  if (!p) return;
  if (document.getElementById('pName')) {
    document.getElementById('pName').innerText = p.name;
    document.getElementById('pPrice').innerHTML = `₹${p.price} <del>₹${p.old}</del> <span style="color:green;">50% OFF</span>`;
    document.getElementById('pDesc').innerText = p.desc;
    document.getElementById('pImage').innerText = p.img;
  }
}
function addToCartFromDetail() {
  let id = localStorage.getItem('selected') || 1;
  addToCart(id);
}
function buyNow() {
  let id = localStorage.getItem('selected') || 1;
  addToCart(id);
  window.location = 'cart.html';
}


function filterCat(cat) {
  if (cat == 'All') showProducts(allProducts);
  else showProducts(allProducts.filter(p => p.cat == cat));
}
function searchProduct() {
  let v = document.getElementById('searchInput').value.toLowerCase();
  showProducts(allProducts.filter(p => p.name.toLowerCase().includes(v)));
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCount();
  alert('Added to Cart! ❤️');
}


function updateCount() {
  let c = document.getElementById('cartCount');
  if (c) c.innerText = JSON.parse(localStorage.getItem('cart') || '[]').length;
}


function loadCart() {
  let box = document.getElementById('cart-items');
  if (!box) return;
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (cart.length == 0) {
    box.innerHTML = '<p>Cart empty! Poi shopping pannu Kaviya! 🛍️</p>';
    return;
  }
  let total = 0;
  box.innerHTML = cart.map(id => {
    let p = allProducts.find(x => x.id == id);
    if (!p) return '';
    total += p.price;
    return `
      <div class="cart-item">
        <span>${p.img} <b>${p.name}</b></span>
        <span>₹${p.price} <button onclick="removeItem(${id})">Remove ❌</button></span>
      </div>
    `;
  }).join('');
  document.getElementById('subTotal').innerText = '₹' + total;
  document.getElementById('total').innerText = '₹' + total;
}
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  let index = cart.indexOf(id);
  if (index > -1) cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
  updateCount();
}


async function register() {
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let password = document.getElementById('password').value;
  if (!name || !email || !password) return alert('Fill all fields!');
  let res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  let data = await res.json();
  alert(data.message || data.error);
}

async function login() {
  let email = document.getElementById('email').value;
  let password = document.getElementById('password').value;
  if (!email || !password) return alert('Email & Password podu!');
  let res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  let data = await res.json();
  if (data.error) return alert(data.error);
  alert('Login Success! Welcome ' + data.user.name + ' ❤️');
  window.location = 'index.html';
}

// 10. ORDER PLACE
async function placeOrder() {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (cart.length == 0) return alert('Cart empty!');
  let address = document.getElementById('address').value;
  let phone = document.getElementById('phone').value;
  let payment = document.getElementById('payment').value;
  let total = 0;
  cart.forEach(id => {
    let p = allProducts.find(x => x.id == id);
    if (p) total += p.price;
  });

  let res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ products: cart, total, address, phone, payment })
  });
  let data = await res.json();
  alert('Order Placed Successfully! Order ID: ' + data.orderId + ' 🎉');
  localStorage.removeItem('cart');
  window.location = 'index.html';
}

// PAGE LOAD AAGUM BODHU
showProducts(allProducts);
loadProductDetail();
loadCart();
updateCount();