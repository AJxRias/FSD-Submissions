const API = '/api/products';
let allProducts = [];
let deleteTargetId = null;

// ── Fetch & render table ──────────────────────────────────────────────────────
async function fetchProducts() {
  try {
    const res = await fetch(API);
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    allProducts = json.data;
    renderTable(allProducts);
    document.getElementById('table-loading').classList.add('hidden');
    document.getElementById('product-count').textContent = allProducts.length;
  } catch (err) {
    document.getElementById('table-loading').textContent = 'Error: ' + err.message;
  }
}

function renderTable(products) {
  const tbody = document.getElementById('product-tbody');
  const empty = document.getElementById('table-empty');
  tbody.innerHTML = '';

  if (products.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/48x36?text=N/A'" /></td>
      <td>${p.name}</td>
      <td>${p.category || '—'}</td>
      <td>₹${Number(p.price).toLocaleString('en-IN')}</td>
      <td>${p.stock}</td>
      <td>
        <button class="btn-edit" data-id="${p._id}">Edit</button>
        <button class="btn-delete" data-id="${p._id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Edit buttons
  tbody.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = allProducts.find(p => p._id === btn.dataset.id);
      if (product) loadEditForm(product);
    });
  });

  // Delete buttons
  tbody.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteTargetId = btn.dataset.id;
      document.getElementById('delete-modal').classList.remove('hidden');
    });
  });
}

// ── Search ────────────────────────────────────────────────────────────────────
document.getElementById('admin-search').addEventListener('input', function () {
  const q = this.value.toLowerCase();
  renderTable(allProducts.filter(p => p.name.toLowerCase().includes(q)));
});

// ── Add / Edit Form ───────────────────────────────────────────────────────────
document.getElementById('product-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  const id = document.getElementById('edit-id').value;
  const payload = {
    name:        document.getElementById('p-name').value.trim(),
    description: document.getElementById('p-desc').value.trim(),
    price:       parseFloat(document.getElementById('p-price').value),
    category:    document.getElementById('p-category').value.trim(),
    image:       document.getElementById('p-image').value.trim() || undefined,
    stock:       parseInt(document.getElementById('p-stock').value) || 0,
  };

  try {
    const url    = id ? `${API}/${id}` : API;
    const method = id ? 'PUT' : 'POST';
    const res    = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);

    showMsg(id ? 'Product updated successfully!' : 'Product added successfully!', 'success');
    resetForm();
    fetchProducts();
  } catch (err) {
    showMsg('Error: ' + err.message, 'error');
  }
});

function loadEditForm(product) {
  document.getElementById('form-title').textContent = 'Edit Product';
  document.getElementById('edit-id').value       = product._id;
  document.getElementById('p-name').value        = product.name;
  document.getElementById('p-desc').value        = product.description || '';
  document.getElementById('p-price').value       = product.price;
  document.getElementById('p-category').value   = product.category || '';
  document.getElementById('p-image').value       = product.image || '';
  document.getElementById('p-stock').value       = product.stock;
  document.getElementById('submit-btn').textContent = 'Update Product';
  document.getElementById('cancel-btn').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  document.getElementById('product-form').reset();
  document.getElementById('edit-id').value = '';
  document.getElementById('form-title').textContent = 'Add New Product';
  document.getElementById('submit-btn').textContent = 'Add Product';
  document.getElementById('cancel-btn').classList.add('hidden');
}

document.getElementById('cancel-btn').addEventListener('click', resetForm);

// ── Delete confirm modal ──────────────────────────────────────────────────────
document.getElementById('confirm-delete').addEventListener('click', async () => {
  if (!deleteTargetId) return;
  try {
    const res  = await fetch(`${API}/${deleteTargetId}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    showMsg('Product deleted.', 'success');
    fetchProducts();
  } catch (err) {
    showMsg('Error: ' + err.message, 'error');
  }
  deleteTargetId = null;
  document.getElementById('delete-modal').classList.add('hidden');
});

document.getElementById('cancel-delete').addEventListener('click', () => {
  deleteTargetId = null;
  document.getElementById('delete-modal').classList.add('hidden');
});

// ── Helpers ───────────────────────────────────────────────────────────────────
function showMsg(text, type) {
  const el = document.getElementById('form-msg');
  el.textContent = text;
  el.className = 'form-msg ' + type;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 3500);
}

// ── Init ──────────────────────────────────────────────────────────────────────
fetchProducts();
