const API_URL = "http://localhost:3000/api";
const socket = io("http://localhost:3000");

// Global State
let cart = []; // Stores objects like { id, name, price, quantity }
let allProductsCache = []; 
let visibleLimit = 8; 

document.addEventListener('DOMContentLoaded', async () => {
    await fetchProducts();
});

async function fetchProducts() {
    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        allProductsCache = products;
        renderProducts(allProductsCache, true); 
    } catch (err) {
        console.error("Failed to fetch products:", err);
    }
}

function renderProducts(items, useLimit = false) {
    const grid = document.getElementById('product-grid');
    const pagination = document.getElementById('pagination-controls');
    
    grid.innerHTML = ""; 

    let itemsToShow = items;
    if (useLimit && items.length > visibleLimit) {
        itemsToShow = items.slice(0, visibleLimit);
        if(pagination) pagination.style.display = 'block';
    } else {
        if(pagination) pagination.style.display = 'none';
    }

    itemsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.id = `product-${product.id}`; 
        
        const isOutOfStock = product.stock === 0;
        const qtyInCart = getCartCount(product.id);

        let imageHTML = '';
        if (product.image && product.image.trim() !== "") {
            imageHTML = `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
        } else {
            imageHTML = `<i class="fa-solid fa-box-open"></i>`;
        }

        card.innerHTML = `
            <div class="card-image-area">
                ${imageHTML}
            </div>
            <div class="product-title">${product.name}</div> 
            <div class="product-meta">
                <span class="product-price">₹${product.price}</span>
                <span class="stock-count ${product.stock < 5 ? 'stock-low' : ''}">
                    ${isOutOfStock ? 'Out of Stock' : `In Stock: ${product.stock}`}
                </span>
            </div>
            <div class="card-actions" id="actions-${product.id}">
                ${getActionButtonHTML(product.id, product.name, product.price, product.stock, qtyInCart)}
            </div>
        `;
        grid.appendChild(card);
    });
}

function showMoreProducts() {
    visibleLimit += 8;
    renderProducts(allProductsCache, true);
}

// --- CART LOGIC ---
function getCartCount(id) {
    const item = cart.find(p => p.id === id);
    return item ? item.quantity : 0;
}

function getActionButtonHTML(id, name, price, stock, qty) {
    if (qty > 0) {
        return `
            <div class="qty-control">
                <button class="qty-btn" onclick="removeFromCart(${id})">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <span>${qty}</span>
                <button class="qty-btn" onclick="addToCart(${id}, '${name}', ${price})" ${stock === 0 ? 'disabled' : ''}>
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        `;
    } else {
        return `
            <button class="main-btn" onclick="addToCart(${id}, '${name}', ${price})" ${stock === 0 ? 'disabled' : ''}>
                ${stock === 0 ? 'Sold Out' : 'Add to Cart'}
            </button>
        `;
    }
}

function addToCart(id, name, price) {
    socket.emit('purchase', id);
    
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    
    updateCartUI();
    refreshCardButton(id, name, price);
}

function removeFromCart(id) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        socket.emit('return-item', id);
        existingItem.quantity--;
        
        if (existingItem.quantity === 0) {
            cart = cart.filter(item => item.id !== id);
        }
        
        updateCartUI();
        refreshCardButton(id, existingItem.name, existingItem.price);
    }
}

function refreshCardButton(id, name, price) {
    const actionContainer = document.getElementById(`actions-${id}`);
    const card = document.getElementById(`product-${id}`);
    if(!card) return; 
    
    const stockText = card.querySelector('.stock-count').innerText;
    const isSoldOut = stockText.includes('Out of Stock');
    const currentStock = isSoldOut ? 0 : parseInt(stockText.replace(/\D/g, ''));
    
    const qty = getCartCount(id);
    actionContainer.innerHTML = getActionButtonHTML(id, name, price, currentStock, qty);
}

function updateCartUI() {
    const cartList = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('cart-total-amount');
    const countDisplay = document.getElementById('cart-count');
    
    cartList.innerHTML = "";
    let total = 0;
    let totalCount = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;
        totalCount += item.quantity;

        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <div class="cart-item-details">
                    <span>₹${item.price} x ${item.quantity}</span>
                    <span class="item-subtotal">₹${item.price * item.quantity}</span>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        cartList.appendChild(li);
    });

    totalDisplay.innerText = total.toFixed(2);
    countDisplay.innerText = totalCount;
}

// --- CHECKOUT ---
function performCheckout() {
    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    socket.emit('checkout', cart);

    // Refresh buttons for items that were in cart
    const itemsToRefresh = [...cart];
    cart = [];
    updateCartUI();

    itemsToRefresh.forEach(item => {
        const product = allProductsCache.find(p => p.id === item.id);
        if(product) refreshCardButton(item.id, product.name, product.price);
    });

    // Close Sidebar, Open Modal
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('success-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeSuccessModal() {
    document.getElementById('success-modal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    const modal = document.getElementById('success-modal');

    sidebar.classList.toggle('active');
    
    // Only toggle overlay if modal is not active
    if (!modal.classList.contains('active')) {
        overlay.classList.toggle('active');
    }
}

// --- SEARCH ---
async function performSearch() {
    const query = document.getElementById('search-input').value;
    const loading = document.getElementById('loading-indicator');
    
    if(!query) return;
    loading.classList.remove('hidden');

    try {
        const res = await fetch(`${API_URL}/search-smart`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query })
        });
        const results = await res.json();
        renderProducts(results, false); 
    } catch (err) {
        console.error("Search failed:", err);
    } finally {
        loading.classList.add('hidden');
    }
}

// --- SOCKET LISTENER ---
socket.on('update-stock', (data) => {
    const card = document.getElementById(`product-${data.id}`);
    if (card) {
        const stockDisplay = card.querySelector('.stock-count');
        stockDisplay.innerText = data.newStock === 0 ? "Out of Stock" : `In Stock: ${data.newStock}`;
        stockDisplay.className = `stock-count ${data.newStock < 5 ? 'stock-low' : ''}`;
        
        const btn = card.querySelector('button.main-btn');
        if(btn && data.newStock === 0) {
            btn.disabled = true;
            btn.innerText = "Sold Out";
        }
    }

});
