// Products and "Starts at" prices from the menu page (menu.html).
// Change a price here and the calculator updates everywhere.
const products = [
  { id: 'SmallDonuts', name: 'Small Donuts', category: 'sweet', price: 200, image: 'images/products/SmallDonuts.png' },
  { id: 'Butterscotch', name: 'Butterscotch', category: 'sweet', price: 300, image: 'images/products/Butterscotch.png' },
  { id: 'CordonBleu', name: 'Cordon Bleu', category: 'savory', price: 300, image: 'images/products/CordonBleu.png' },
  { id: 'LecheFlan', name: 'Leche Flan', category: 'sweet', price: 500, image: 'images/products/LecheFlan.png' },
  { id: 'Cupcakes', name: 'Cupcakes', category: 'sweet', price: 350, image: 'images/products/Cupcakes.png' },
  { id: 'MallowTower', name: 'Mallow Tower', category: 'sweet', price: 400, image: 'images/products/MallowTower.png' },
  { id: 'GrahamBalls', name: 'Graham Balls', category: 'sweet', price: 250, image: 'images/products/GrahamBalls.png' },
  { id: 'Buchi', name: 'Buchi', category: 'sweet', price: 300, image: 'images/products/Buchi.png' },
  { id: 'Kutsinta', name: 'Kutsinta', category: 'sweet', price: 200, image: 'images/products/Kutsinta.png' },
  { id: 'MiniTaco', name: 'Mini Taco', category: 'savory', price: 350, image: 'images/products/MiniTaco.png' },
  { id: 'Pinwheel', name: 'Pinwheel', category: 'savory', price: 300, image: 'images/products/Pinwheel.png' },
  { id: 'Tortilla', name: 'Tortilla Cups', category: 'savory', price: 350, image: 'images/products/Tortilla.png' },
  { id: 'ShooterCups', name: 'Shooter Cups', category: 'sweet', price: 400, image: 'images/products/ShooterCups.png' },
  { id: 'Waffles', name: 'Waffles', category: 'sweet', price: 250, image: 'images/products/Waffles.png' },
  { id: 'GrahamJelly', name: 'Graham/Jelly', category: 'sweet', price: 300, image: 'images/products/OreoGrahamJelly.png' },
  { id: 'Cookies', name: 'Cookies', category: 'sweet', price: 300, image: 'images/products/PretzelCookies.png' },
  { id: 'GarlicBread', name: 'Garlic Bread', category: 'savory', price: 200, image: 'images/products/GarlicBread.png' },
  { id: 'MiniBurger', name: 'Mini Burgers', category: 'savory', price: 450, image: 'images/products/MiniBurger.png' },
  { id: 'OreoCoated', name: 'Coated Oreos', category: 'sweet', price: 300, image: 'images/products/OreoCoated.png' },
  { id: 'PutoRice', name: 'Puto Rice', category: 'sweet', price: 200, image: 'images/products/PutoRice.png' }
];

const productGrid = document.getElementById('productGrid');
const estimateRows = document.getElementById('estimateRows');
const summaryItems = document.getElementById('summaryItems');
const selectedCount = document.getElementById('selectedCount');
const totalAmount = document.getElementById('totalAmount');
const perGuestMath = document.getElementById('perGuestMath');
const perGuestPrice = document.getElementById('perGuestPrice');
const guestCount = document.getElementById('guestCount');
const guestMinus = document.getElementById('guestMinus');
const guestPlus = document.getElementById('guestPlus');
const resetBtn = document.getElementById('resetSelection');
const pills = document.querySelectorAll('.pill-btn');

// selected items look like { SmallDonuts: { qty: 1 } }
// prices always come from the products list above
let selected = {};
let guests = 50;
let currentFilter = 'all';

function peso(amount) {
  return '₱' + Math.round(amount).toLocaleString('en-US');
}

function findProduct(id) {
  return products.find((product) => product.id === id);
}

function saveEstimate() {
  try {
    localStorage.setItem('picaEstimate', JSON.stringify({ selected, guests }));
  } catch (e) {
    // storage blocked, the estimate just won't be remembered
  }
}

function loadEstimate() {
  try {
    const saved = JSON.parse(localStorage.getItem('picaEstimate'));
    if (saved) {
      selected = saved.selected || {};
      guests = saved.guests || 50;
    }
  } catch (e) {
    selected = {};
  }

  // drop anything that is no longer on the menu
  Object.keys(selected).forEach((id) => {
    if (!findProduct(id)) {
      delete selected[id];
    }
  });
}

function addItem(id) {
  const product = findProduct(id);
  if (!product || selected[id]) return;
  selected[id] = { qty: 1 };
  render();
}

function removeItem(id) {
  delete selected[id];
  render();
}

function changeQty(id, amount) {
  if (!selected[id]) return;
  selected[id].qty += amount;
  if (selected[id].qty < 1) {
    removeItem(id);
    return;
  }
  render();
}

function orderText(qty) {
  return qty + (qty === 1 ? ' order' : ' orders');
}

function renderCards() {
  productGrid.innerHTML = '';

  products.forEach((product) => {
    if (currentFilter !== 'all' && product.category !== currentFilter) return;

    const item = selected[product.id];
    const card = document.createElement('article');
    card.className = item ? 'product-card selected' : 'product-card';

    let bottom = '<button type="button" class="add-estimate-btn" data-add="' + product.id + '">+ Add to estimate</button>';
    if (item) {
      bottom = `
        <div class="quantity-row">
          <span class="qty-label">Quantity</span>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-minus="${product.id}" aria-label="Less ${product.name}">−</button>
            <span class="qty-val"><strong>${item.qty}</strong> <small>${item.qty === 1 ? 'order' : 'orders'}</small></span>
            <button type="button" class="qty-btn" data-plus="${product.id}" aria-label="More ${product.name}">+</button>
          </div>
        </div>`;
    }

    card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${item ? '<span class="selected-badge">✓ Selected</span>' : ''}
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span class="category-tag">${product.category.toUpperCase()}</span>
          ${item ? `<button type="button" class="remove-item" data-remove="${product.id}" aria-label="Remove ${product.name}">×</button>` : ''}
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-note">Starts at ${peso(product.price)} / order</p>
        ${bottom}
      </div>`;

    productGrid.appendChild(card);
  });
}

// right side summary: list, total and per guest
function renderSummary() {
  const ids = Object.keys(selected);
  let total = 0;

  summaryItems.innerHTML = '';
  if (ids.length === 0) {
    summaryItems.innerHTML = '<li><span>Nothing selected yet</span></li>';
  }

  ids.forEach((id) => {
    const item = selected[id];
    const lineTotal = item.qty * findProduct(id).price;
    total += lineTotal;

    const li = document.createElement('li');
    li.innerHTML = `<span>${findProduct(id).name} · ${orderText(item.qty)}</span><strong>${peso(lineTotal)}</strong>`;
    summaryItems.appendChild(li);
  });

  selectedCount.textContent = ids.length + (ids.length === 1 ? ' product selected' : ' products selected');
  totalAmount.textContent = peso(total);
  guestCount.textContent = guests;
  perGuestMath.textContent = peso(total) + ' ÷ ' + guests + (guests === 1 ? ' guest' : ' guests');
  perGuestPrice.textContent = peso(total / guests);
}

// step 3 table with the editable quantities
function renderEstimate() {
  const ids = Object.keys(selected);

  estimateRows.innerHTML = '';
  if (ids.length === 0) {
    estimateRows.innerHTML = '<tr><td colspan="5" class="td-empty">No products yet. Add your favorites above.</td></tr>';
  }

  ids.forEach((id) => {
    const product = findProduct(id);
    const item = selected[id];
    const lineTotal = item.qty * product.price;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="td-product">${product.name}</td>
      <td>
        <div class="qty-input-box">
          <input type="number" min="1" step="1" value="${item.qty}" data-qty="${id}" aria-label="${product.name} number of orders" />
          <span class="qty-unit">${item.qty === 1 ? 'order' : 'orders'}</span>
          <div class="qty-arrows">
            <button type="button" class="qty-arrow" data-plus="${id}" aria-label="More ${product.name}">▲</button>
            <button type="button" class="qty-arrow" data-minus="${id}" aria-label="Less ${product.name}">▼</button>
          </div>
        </div>
      </td>
      <td class="td-price">${peso(product.price)}</td>
      <td class="td-total">${peso(lineTotal)}</td>
      <td class="td-delete"><button type="button" data-remove="${id}" aria-label="Delete ${product.name}">🗑</button></td>`;
    estimateRows.appendChild(row);
  });
}

function render() {
  renderCards();
  renderEstimate();
  renderSummary();
  saveEstimate();
}

// one listener handles every add, remove and quantity button
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.add) {
    addItem(btn.dataset.add);
  } else if (btn.dataset.remove) {
    removeItem(btn.dataset.remove);
  } else if (btn.dataset.plus) {
    changeQty(btn.dataset.plus, 1);
  } else if (btn.dataset.minus) {
    // the table arrows stop at 1, use the trash button to remove
    const item = selected[btn.dataset.minus];
    if (btn.classList.contains('qty-arrow') && item && item.qty === 1) return;
    changeQty(btn.dataset.minus, -1);
  }
});

// typing a quantity updates the cards and totals but not the table,
// so the box you are typing in keeps focus
estimateRows.addEventListener('input', (e) => {
  const id = e.target.dataset.qty;
  if (!id || !selected[id]) return;

  const value = Math.floor(Number(e.target.value));
  if (!(value >= 1)) return; // wait until it's a real number

  selected[id].qty = value;

  const row = e.target.closest('tr');
  row.querySelector('.qty-unit').textContent = value === 1 ? 'order' : 'orders';
  row.querySelector('.td-total').textContent = peso(value * findProduct(id).price);

  renderCards();
  renderSummary();
  saveEstimate();
});

// leaving the box empty or at 0 puts the last good number back
estimateRows.addEventListener('change', (e) => {
  const id = e.target.dataset.qty;
  if (!id || !selected[id]) return;
  e.target.value = selected[id].qty;
});

guestMinus.addEventListener('click', () => {
  guests = Math.max(1, guests - 5);
  renderSummary();
  saveEstimate();
});

guestPlus.addEventListener('click', () => {
  guests += 5;
  renderSummary();
  saveEstimate();
});

resetBtn.addEventListener('click', () => {
  selected = {};
  render();
});

pills.forEach((pill) => {
  pill.addEventListener('click', () => {
    pills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilter = pill.dataset.filter;
    renderCards();
  });
});

loadEstimate();

// coming from the menu page: calculator.html?add=SmallDonuts
const addFromMenu = new URLSearchParams(window.location.search).get('add');
if (addFromMenu && findProduct(addFromMenu) && !selected[addFromMenu]) {
  selected[addFromMenu] = { qty: 1 };
}

// clear ?add= from the address bar so a refresh doesn't add it again
if (addFromMenu) {
  history.replaceState(null, '', window.location.pathname);
}

render();
