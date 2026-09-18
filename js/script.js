// ===== DATA =====
const products = [
    { id: 1, name: 'Гавайская', price: 500, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/1.jpg' },
    { id: 2, name: 'Маргарита', price: 450, category: 'pizza', type: 'вегетарианская', emoji: '🍕', image: 'images/pizza/2.jpg' },
    { id: 3, name: 'Пепперони', price: 550, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/3.jpg' },
    { id: 4, name: 'Четыре сыра', price: 600, category: 'pizza', type: 'вегетарианская', emoji: '🍕', image: 'images/pizza/4.jpg' },
    { id: 5, name: 'Мясная', price: 650, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/5.jpg' },
    { id: 6, name: 'Вегетарианская', price: 480, category: 'pizza', type: 'вегетарианская', emoji: '🍕', image: 'images/pizza/6.jpg' },
    { id: 7, name: 'Дьявольская', price: 580, category: 'pizza', type: 'острая', emoji: '🍕', image: 'images/pizza/7.jpg' },
    { id: 8, name: 'Барбекю', price: 620, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/8.jpg' },
    { id: 9, name: 'Карбонара', price: 590, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/9.jpg' },
    { id: 10, name: 'Грибная', price: 470, category: 'pizza', type: 'вегетарианская', emoji: '🍕', image: 'images/pizza/10.jpg' },
    { id: 11, name: 'Морская', price: 700, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/11.jpg'},
    { id: 12, name: 'Цыплёнок ранч', price: 560, category: 'pizza', type: 'мясная', emoji: '🍕', image: 'images/pizza/12.jpg' },

    { id: 13, name: 'Комбо “Классика”', price: 980, category: 'combo', type: 'комбо', emoji: '🍽️', image: 'images/kombo/1.jpg' },
    

    { id: 17, name: 'Чизкейк', price: 260, category: 'dessert', type: 'десерт', emoji: '🍰', image: 'images/desserts/1.jpg' },
    { id: 18, name: 'Брауни', price: 210, category: 'dessert', type: 'десерт', emoji: '🍫', image: 'images/desserts/2.jpg' },
    { id: 19, name: 'Маффин', price: 180, category: 'dessert', type: 'десерт', emoji: '🧁', image: 'images/desserts/3.jpg' },
    { id: 20, name: 'Тирамису', price: 290, category: 'dessert', type: 'десерт', emoji: '🍮', image: 'images/desserts/4.jpg' },

    { id: 21, name: 'Лимонад', price: 180, category: 'drink', type: 'напиток', emoji: '🥤', image: 'images/drinks/1.jpg' },
    { id: 22, name: 'Кола', price: 160, category: 'drink', type: 'напиток', emoji: '🥤', image: 'images/drinks/2.jpg' },
    { id: 23, name: 'Сок', price: 170, category: 'drink', type: 'напиток', emoji: '🧃', image: 'images/drinks/3.jpg' },
];

// ===== CART (localStorage) =====
function getCart() {
    const data = localStorage.getItem('pizulka_cart');
    return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
    localStorage.setItem('pizulka_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cartCount');
    if (el) el.textContent = count;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    updateCartCount();
    showToast(`${product.name} добавлена в корзину!`);
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    updateCartCount();
    renderCart();
}

function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
            return;
        }
    }
    saveCart(cart);
    updateCartCount();
    renderCart();
}

function renderCart() {
    const itemsDiv = document.getElementById('cartItems');
    const emptyDiv = document.getElementById('cartEmpty');
    const summaryDiv = document.getElementById('cartSummary');
    if (!itemsDiv) return;

    const cart = getCart();

    if (cart.length === 0) {
        emptyDiv.style.display = 'block';
        itemsDiv.style.display = 'none';
        summaryDiv.style.display = 'none';
        return;
    }

    emptyDiv.style.display = 'none';
    itemsDiv.style.display = 'block';
    summaryDiv.style.display = 'block';

    let html = '<div class="cart-items">';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-img">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price}₽ × ${item.qty} = ${itemTotal}₽</div>
                </div>
                <div class="cart-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `;
    });

    html += '</div>';
    itemsDiv.innerHTML = html;
    document.getElementById('cartTotal').textContent = total + '₽';
}

function renderCheckout() {
    const itemsDiv = document.getElementById('checkoutItems');
    const totalEl = document.getElementById('checkoutTotal');
    if (!itemsDiv) return;

    const cart = getCart();
    let html = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        html += `
            <div class="checkout-item">
                <span>${item.emoji} ${item.name} × ${item.qty}</span>
                <span>${itemTotal}₽</span>
            </div>
        `;
    });

    if (cart.length === 0) {
        html = '<p style="color:#8e5a7a; text-align:center; padding:20px;">Корзина пуста</p>';
    }

    itemsDiv.innerHTML = html;
    if (totalEl) totalEl.textContent = total + '₽';
}

function placeOrder() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Корзина пуста!');
        return;
    }
    showToast('🎉 Заказ оформлен! Ожидайте доставку.');
    saveCart([]);
    updateCartCount();
    setTimeout(() => { window.location.href = 'index.html'; }, 1500);
}

// ===== PRODUCTS RENDERING =====
function createProductCard(product) {
    const imageHtml = product.image
        ? `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${product.emoji}';">`
        : product.emoji;

    return `
        <div class="product-card">
            <div class="product-img">${imageHtml}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-actions">
                <button class="price-btn">от ${product.price}₽</button>
                <button class="add-btn" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
    `;
}

function getCatalogCategory() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    const allowed = ['pizza', 'combo', 'dessert', 'drink'];
    return allowed.includes(category) ? category : 'all';
}

function renderHomeProducts() {
    const grid = document.getElementById('homeProducts');
    if (!grid) return;
    const popular = products.filter(p => p.category === 'pizza').slice(0, 4);
    grid.innerHTML = popular.map(createProductCard).join('');
}

function renderCatalog() {
    const grid = document.getElementById('catalogProducts');
    if (!grid) return;

    const category = getCatalogCategory();
    const title = document.querySelector('.section-title');
    if (title) {
        const labels = {
            all: 'КАТАЛОГ',
            pizza: 'ПИЦЦА',
            combo: 'КОМБО',
            dessert: 'ДЕСЕРТЫ',
            drink: 'НАПИТКИ'
        };
        title.textContent = labels[category] || 'КАТАЛОГ';
    }

    const searchInput = document.getElementById('searchInput');
    const search = searchInput ? searchInput.value.toLowerCase() : '';

    let filtered = category === 'all'
        ? products
        : products.filter(product => product.category === category);

    filtered = filtered.filter(product => product.name.toLowerCase().includes(search));

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-state">Ничего не найдено</div>';
        return;
    }

    grid.innerHTML = filtered.map(createProductCard).join('');
}

function filterProducts() {
    renderCatalog();
}

// ===== LOGIN TABS =====
function switchLoginTab(tab) {
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.login-form').forEach(f => f.classList.remove('active'));

    if (tab === 'login') {
        document.querySelectorAll('.login-tab')[0].classList.add('active');
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.querySelectorAll('.login-tab')[1].classList.add('active');
        document.getElementById('registerForm').classList.add('active');
    }
}

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderHomeProducts();

    // Payment options
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });

    // Nav active state
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const params = new URLSearchParams(window.location.search);
    const activeCategory = params.get('category');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        const category = btn.dataset.category;
        const href = btn.getAttribute('href') || '';
        const pageName = href.split('/').pop();

        const isCategoryActive = currentPage === 'catalog.html' && category && activeCategory === category;
        const isPageActive = currentPage === pageName && !category;

        btn.classList.toggle('active', isCategoryActive || isPageActive);
    });
});