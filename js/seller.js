/* ============================================
   TOKO BAUT - Seller.js (Seller Side)
   ============================================ */

// Password for Seller Access
const SELLER_PASSWORD = 'tokobaut123';

// DOM Elements
const loginModal = document.getElementById('loginModal');
const dashboard = document.getElementById('dashboard');
const productTableBody = document.getElementById('productTableBody');
const emptyState = document.getElementById('emptyState');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
});

// Authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('sellerLoggedIn');
    if (isLoggedIn === 'true') {
        showDashboard();
    }
}

function login() {
    const password = document.getElementById('passwordInput').value;
    const errorEl = document.getElementById('loginError');
    
    if (password === SELLER_PASSWORD) {
        sessionStorage.setItem('sellerLoggedIn', 'true');
        showDashboard();
    } else {
        errorEl.style.display = 'block';
        document.getElementById('passwordInput').value = '';
        setTimeout(() => {
            errorEl.style.display = 'none';
        }, 3000);
    }
}

function handleLoginKeypress(event) {
    if (event.key === 'Enter') {
        login();
    }
}

function logout() {
    sessionStorage.removeItem('sellerLoggedIn');
    location.reload();
}

function showDashboard() {
    loginModal.style.display = 'none';
    dashboard.classList.add('active');
    loadProducts();
    updateStats();
}

// Load Products
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    
    if (products.length === 0) {
        productTableBody.innerHTML = '';
        emptyState.style.display = 'block';
        document.querySelector('.product-table-container').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.querySelector('.product-table-container').style.display = 'block';
    
    productTableBody.innerHTML = products.map(product => `
        <tr>
            <td>
                ${product.image ? 
                    `<img src="${product.image}" alt="${product.name}" class="product-table-image">` : 
                    `<div class="product-table-image" style="display:flex;align-items:center;justify-content:center;font-size:1.5rem;">${getCategoryEmoji(product.category)}</div>`
                }
            </td>
            <td>
                <strong>${product.name}</strong>
                ${product.shopeeLink ? `<br><a href="${product.shopeeLink}" target="_blank" style="font-size:0.75rem;color:#1a56db;">🔗 Lihat di Shopee</a>` : ''}
            </td>
            <td>${getCategoryLabel(product.category)}</td>
            <td>${formatPrice(product.price)}</td>
            <td>${product.stock} pcs</td>
            <td>
                <div class="table-actions">
                    <button class="table-btn edit" onclick="editProduct('${product.id}')">✏️ Edit</button>
                    <button class="table-btn delete" onclick="deleteProduct('${product.id}')">🗑️ Hapus</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Update Stats
function updateStats() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    
    // Total products
    document.getElementById('statProducts').textContent = products.length;
    
    // Categories count
    const categories = [...new Set(products.map(p => p.category))];
    document.getElementById('statCategories').textContent = categories.length;
    
    // Total stock value
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    document.getElementById('statValue').textContent = formatPrice(totalValue);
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

// Product Modal
function openAddModal() {
    document.getElementById('modalTitle').innerHTML = '➕ Tambah Produk Baru';
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productStock').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('shopeeLink').value = '';
    document.getElementById('imagePreview').innerHTML = '<span>📷 Preview gambar</span>';
    
    document.getElementById('productModal').classList.add('active');
}

function openEditModal(product) {
    document.getElementById('modalTitle').innerHTML = '✏️ Edit Produk';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('shopeeLink').value = product.shopeeLink || '';
    
    if (product.image) {
        document.getElementById('imagePreview').innerHTML = `<img src="${product.image}" alt="Preview">`;
    } else {
        document.getElementById('imagePreview').innerHTML = '<span>📷 Preview gambar</span>';
    }
    
    document.getElementById('productModal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

function editProduct(productId) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);
    if (product) {
        openEditModal(product);
    }
}

function deleteProduct(productId) {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products = products.filter(p => p.id !== productId);
    localStorage.setItem('products', JSON.stringify(products));
    
    loadProducts();
    updateStats();
    showToast('Produk berhasil dihapus', 'success');
}

// Image Preview
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('imagePreview').innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
}

// Save Product
async function saveProduct() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const description = document.getElementById('productDescription').value.trim();
    const shopeeLink = document.getElementById('shopeeLink').value.trim();
    
    // Validation
    if (!name || !category || !price || !stock) {
        showToast('Mohon lengkapi semua field wajib (*)', 'error');
        return;
    }
    
    // Get image
    let image = '';
    const previewImg = document.querySelector('#imagePreview img');
    if (previewImg) {
        image = previewImg.src;
    }
    
    // If editing and no new image, keep old image
    if (id && !image) {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        const existingProduct = products.find(p => p.id === id);
        if (existingProduct) {
            image = existingProduct.image;
        }
    }
    
    let products = JSON.parse(localStorage.getItem('products')) || [];
    
    if (id) {
        // Update existing product
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name,
                category,
                price,
                stock,
                description,
                shopeeLink,
                image
            };
        }
        showToast('Produk berhasil diperbarui', 'success');
    } else {
        // Add new product
        const newProduct = {
            id: generateId(),
            name,
            category,
            price,
            stock,
            description,
            shopeeLink,
            image,
            createdAt: new Date().toISOString()
        };
        products.push(newProduct);
        showToast('Produk berhasil ditambahkan', 'success');
    }
    
    localStorage.setItem('products', JSON.stringify(products));
    closeProductModal();
    loadProducts();
    updateStats();
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Scraper Modal
function openScraperModal() {
    document.getElementById('manualJson').value = '';
    document.getElementById('scraperModal').classList.add('active');
}

function closeScraperModal() {
    document.getElementById('scraperModal').classList.remove('active');
}

// Import Products from JSON
function importProducts() {
    const jsonInput = document.getElementById('manualJson').value.trim();
    
    if (!jsonInput) {
        showToast('Mohon masukkan data JSON', 'error');
        return;
    }
    
    try {
        let importedProducts = JSON.parse(jsonInput);
        
        // Handle single object
        if (!Array.isArray(importedProducts)) {
            importedProducts = [importedProducts];
        }
        
        let products = JSON.parse(localStorage.getItem('products')) || [];
        let importCount = 0;
        
        importedProducts.forEach(item => {
            // Validate required fields
            if (item.name && item.price) {
                const newProduct = {
                    id: generateId(),
                    name: item.name || 'Produk Tanpa Nama',
                    category: mapCategory(item.category) || 'lainnya',
                    price: parseInt(item.price) || 0,
                    stock: parseInt(item.stock) || 100,
                    description: item.description || '',
                    shopeeLink: item.shopeeLink || item.link || '',
                    image: item.image || item.images?.[0] || '',
                    createdAt: new Date().toISOString()
                };
                products.push(newProduct);
                importCount++;
            }
        });
        
        localStorage.setItem('products', JSON.stringify(products));
        closeScraperModal();
        loadProducts();
        updateStats();
        showToast(`Berhasil import ${importCount} produk!`, 'success');
        
    } catch (error) {
        console.error('Parse error:', error);
        showToast('Format JSON tidak valid. Periksa kembali data Anda.', 'error');
    }
}

// Map category from Shopee to our categories
function mapCategory(category) {
    if (!category) return 'lainnya';
    
    const cat = category.toLowerCase();
    
    if (cat.includes('baut') || cat.includes('bolt')) return 'baut';
    if (cat.includes('mur') || cat.includes('nut')) return 'mur';
    if (cat.includes('ring') || cat.includes('washer')) return 'ring';
    if (cat.includes('sekrup') || cat.includes('screw')) return 'sekrup';
    if (cat.includes('paku') || cat.includes('nail')) return 'paku';
    if (cat.includes('fisher') || cat.includes('anchor')) return 'fisher';
    if (cat.includes('kunci') || cat.includes('tool') || cat.includes('wrench')) return 'kunci';
    if (cat.includes('tani') || cat.includes('traktor') || cat.includes('bajak')) return 'pertanian';
    if (cat.includes('belt') || cat.includes('v-belt') || cat.includes('vbelt')) return 'vbelt';
    if (cat.includes('bearing') || cat.includes('laher')) return 'bearing';
    
    return 'lainnya';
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
