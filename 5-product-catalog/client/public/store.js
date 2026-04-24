const API = '/api/products';
let allProducts = [];

async function fetchProducts() {
  try {
    const res = await fetch(API);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    allProducts = json.data;
    populateCategories(allProducts);
    renderProducts(allProducts);
    document.getElementById('loading').classList.add('hidden');
  } catch (err) {
    document.getElementById('loading').classList.add('hidden');
    const errEl = document.getElementById('error-msg');
    errEl.textContent = 'Failed to load products: ' + err.message;
    errEl.classList.remove('hidden');
  }
}

function populateCategories(products) {
  const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
  const sel = document.getElementById('category-filter');
  cats.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    sel.appendChild(opt);
  });
}

function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  const noResults = document.getElementById('no-results');
  grid.innerHTML = '';

  if (products.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x180?text=No+Image'" />
      <div class="card-body">
        <div class="card-category">${p.category || 'General'}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-footer">
          <span class="card-price">₹${Number(p.price).toLocaleString('en-IN')}</span>
          <span class="card-stock">${p.stock > 0 ? p.stock + ' in stock' : 'Out of stock'}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

function openModal(p) {
  document.getElementById('modal-img').src = p.image;
  document.getElementById('modal-img').alt = p.name;
  document.getElementById('modal-category').textContent = p.category || 'General';
  document.getElementById('modal-name').textContent = p.name;
  document.getElementById('modal-desc').textContent = p.description || 'No description available.';
  document.getElementById('modal-price').textContent = '₹' + Number(p.price).toLocaleString('en-IN');
  document.getElementById('modal-stock').textContent = p.stock > 0 ? p.stock + ' in stock' : 'Out of stock';
  document.getElementById('modal-overlay').classList.remove('hidden');
}

document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('modal-overlay').classList.add('hidden');
});
document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
});

function filterProducts() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const cat = document.getElementById('category-filter').value;
  const filtered = allProducts.filter(p => {
    const matchName = p.name.toLowerCase().includes(query);
    const matchCat = !cat || p.category === cat;
    return matchName && matchCat;
  });
  renderProducts(filtered);
}

document.getElementById('search-input').addEventListener('input', filterProducts);
document.getElementById('category-filter').addEventListener('change', filterProducts);

fetchProducts();
