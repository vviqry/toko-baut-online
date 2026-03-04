/* ============================================
   TOKO BAUT - App.js (Buyer Side)
   ============================================ */

// WhatsApp Number for Checkout
const WHATSAPP_NUMBER = '6282388007591';

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartUI();
    setupCategoryFilters();
    setupSearch();
});

// Load Products from localStorage
function loadProducts(category = 'all', searchQuery = '') {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    
    let filteredProducts = products;
    
    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Filter by search
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }
    
    renderProducts(filteredProducts);
}

// Render Products
function renderProducts(products) {
    if (products.length === 0) {
        productGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                ${product.image ? 
                    `<img src="${product.image}" alt="${product.name}">` : 
                    getCategoryEmoji(product.category)
                }
            </div>
            ${product.stock < 10 ? '<span class="product-badge">Stok Terbatas!</span>' : ''}
            <div class="product-info">
                <div class="product-category">${getCategoryLabel(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-stock ${product.stock < 10 ? 'low' : ''}">
                    Stok: ${product.stock} pcs
                </div>
                <button class="add-cart-btn" onclick="addToCart('${product.id}')">
                    🛒 Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Category helpers
function getCategoryEmoji(category) {
    const emojis = {
        'baut': '🔩',
        'mur': '⚙️',
        'ring': '⭕',
        'sekrup': '🪛',
        'paku': '📍',
        'fisher': '🔌',
        'kunci': '🔧',
        'pertanian': '🚜',
        'vbelt': '🔄',
        'bearing': '💿',
        'lainnya': '📦'
    };
    return emojis[category] || '📦';
}

function getCategoryLabel(category) {
    const labels = {
        'baut': 'Baut',
        'mur': 'Mur',
        'ring': 'Ring',
        'sekrup': 'Sekrup',
        'paku': 'Paku',
        'fisher': 'Fisher',
        'kunci': 'Kunci & Alat',
        'pertanian': 'Pertanian',
        'vbelt': 'V-Belt',
        'bearing': 'Bearing',
        'lainnya': 'Lainnya'
    };
    return labels[category] || category;
}

// Format Price
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Setup Category Filters
function setupCategoryFilters() {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadProducts(btn.dataset.category, searchInput.value);
        });
    });
}

// Setup Search
function setupSearch() {
    searchInput.addEventListener('input', (e) => {
        const activeCategory = document.querySelector('.category-btn.active').dataset.category;
        loadProducts(activeCategory, e.target.value);
    });
}

function searchProducts() {
    const activeCategory = document.querySelector('.category-btn.active').dataset.category;
    loadProducts(activeCategory, searchInput.value);
}

// Cart Functions
function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.qty < product.stock) {
            existingItem.qty++;
            showToast('Jumlah produk diperbarui', 'success');
        } else {
            showToast('Stok tidak mencukupi', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            qty: 1
        });
        showToast('Produk ditambahkan ke keranjang', 'success');
    }
    
    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Produk dihapus dari keranjang', 'success');
}

function updateQty(productId, change) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    const newQty = item.qty + change;
    
    if (newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (product && newQty > product.stock) {
        showToast('Stok tidak mencukupi', 'error');
        return;
    }
    
    item.qty = newQty;
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h3>Keranjang kosong</h3>
                <p>Yuk mulai belanja!</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    ${item.image ? 
                        `<img src="${item.image}" alt="${item.name}">` : 
                        getCategoryEmoji(item.category)
                    }
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">🗑️</button>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.textContent = formatPrice(total);
}

function toggleCart() {
    document.getElementById('cartOverlay').classList.toggle('active');
    document.getElementById('cartSidebar').classList.toggle('active');
}

// Checkout via WhatsApp
function checkout() {
    if (cart.length === 0) {
        showToast('Keranjang masih kosong', 'error');
        return;
    }
    
    let message = '🛒 *PESANAN BARU dari TokoBaut*\n\n';
    message += '-----------------------------------\n';
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   ${item.qty} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.qty)}\n\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    message += '-----------------------------------\n';
    message += `*TOTAL: ${formatPrice(total)}*\n\n`;
    message += '📍 Alamat Pengiriman:\n(Mohon isi alamat lengkap)\n\n';
    message += '📞 No. HP:\n(Mohon isi nomor yang bisa dihubungi)';
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after checkout
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
    showToast('Mengarahkan ke WhatsApp...', 'success');
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');
    
    toastIcon.textContent = type === 'success' ? '✅' : '❌';
    toastMessage.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
