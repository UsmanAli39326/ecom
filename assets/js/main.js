/**
 * Main Application Logic
 */

// Format currency
const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
};

// Storage Wrapper
const Storage = {
    get: (key) => JSON.parse(localStorage.getItem(key)),
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    remove: (key) => localStorage.removeItem(key)
};

// Cart Managment
const Cart = {
    getCart: () => Storage.get('cart') || [],

    addItem: (product, size = 'M') => {
        let cart = Cart.getCart();
        const existingItem = cart.find(item => item.id === product.id && item.size === size);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, size });
        }

        Storage.set('cart', cart);
        updateCartCount();
        showToast('Item added to cart!');
    },

    removeItem: (id, size) => {
        let cart = Cart.getCart();
        cart = cart.filter(item => !(item.id === id && item.size === size));
        Storage.set('cart', cart);
        updateCartCount();
    },

    updateQuantity: (id, size, quantity) => {
        let cart = Cart.getCart();
        const item = cart.find(item => item.id === id && item.size === size);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                Cart.removeItem(id, size);
                return;
            }
            Storage.set('cart', cart);
            updateCartCount();
        }
    },

    getTotal: () => {
        const cart = Cart.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    clear: () => {
        Storage.set('cart', []);
        updateCartCount();
    }
};

// Auth Management
const Auth = {
    login: (email, password) => {
        const users = Storage.get('users') || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            Storage.set('currentUser', { ...user, password: '' }); // Don't store password in session
            return true;
        }

        // Admin check (hardcoded for simplicity as per requirements)
        if (email === 'admin@store.com' && password === 'admin123') {
            Storage.set('currentUser', { name: 'Admin', email, role: 'admin' });
            return true;
        }

        return false;
    },

    signup: (name, email, password) => {
        const users = Storage.get('users') || [];
        if (users.find(u => u.email === email)) {
            return false; // User exists
        }

        users.push({ name, email, password, role: 'customer' });
        Storage.set('users', users);
        return true;
    },

    logout: () => {
        Storage.remove('currentUser');
        window.location.href = 'login.html';
    },

    getCurrentUser: () => Storage.get('currentUser'),

    requireAuth: () => {
        if (!Auth.getCurrentUser()) {
            window.location.href = 'login.html';
        }
    }
};

// UI Helpers
const updateCartCount = () => {
    const countElement = document.querySelector('.cart-count');
    if (countElement) {
        const cart = Cart.getCart();
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = count;
        countElement.style.display = count > 0 ? 'flex' : 'none';
    }
};

const showToast = (message, type = 'success') => {
    // Create toast container if not exists
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        container.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
        `;
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        background: ${type === 'success' ? 'var(--primary)' : 'var(--danger)'};
        color: white;
        padding: 1rem 2rem;
        margin-top: 10px;
        border-radius: var(--radius-sm);
        box-shadow: var(--shadow-lg);
        animation: slideIn 0.3s ease;
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Add slideIn animation style if not present
    if (!document.getElementById('toast-style')) {
        const style = document.createElement('style');
        style.id = 'toast-style';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
});
