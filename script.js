// Sample Mock Products Database
const products = [
    {
        id: 1,
        name: "Minimalist Leather Watch",
        price: 189.00,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Wireless Noise-Cancelling Headphones",
        price: 299.00,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Premium Canvas Backpack",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Sleek Matte Thermos",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0c6b?auto=format&fit=crop&w=500&q=80"
    }
];

// Shopping Cart State using Array
let cart = [];

// DOM Element Selectors
const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

// 1. Initialize & Display Products
function displayProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

// 2. Open / Close Cart UI Actions
function toggleCartDrawer() {
    cartDrawer.classList.toggle('open');
    overlay.classList.toggle('active');
}

cartToggle.addEventListener('click', toggleCartDrawer);
closeCart.addEventListener('click', toggleCartDrawer);
overlay.addEventListener('click', toggleCartDrawer);

// 3. Add item to cart state logic
window.addToCart = function(productId) {
    const targetProduct = products.find(p => p.id === productId);
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...targetProduct, quantity: 1 });
    }
    
    updateCartUI();
    // Open the side cart automatically when an item is added
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
};

// 4. Remove item logic
window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// 5. Compute totals and re-render dynamic items inside the Cart drawer
function updateCartUI() {
    // Update Badge Count
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${item.quantity} &times; $${item.price.toFixed(2)}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');
    }

    // Calculate Total Price
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
}

// Start app
displayProducts();
