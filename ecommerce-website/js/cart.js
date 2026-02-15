// Shopping Cart Functionality

// Cart data structure
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Product data
const products = {
    1: { id: 1, name: 'Premium Wireless Headphones', price: 299.99, image: 'images/headphones.jpg' },
    2: { id: 2, name: 'Smart Fitness Watch', price: 199.99, image: 'images/watch.jpg' },
    3: { id: 3, name: 'Professional DSLR Camera', price: 1299.99, image: 'images/camera.jpg' },
    4: { id: 4, name: 'Ultra-Slim Tablet', price: 599.99, image: 'images/tablet.jpg' },
    5: { id: 5, name: 'Gaming Laptop', price: 1599.99, image: 'images/laptop.jpg' },
    6: { id: 6, name: 'Wireless Gaming Controller', price: 79.99, image: 'images/controller.jpg' }
};

// Add to cart function
function addToCart(productId) {
    const product = products[productId];
    if (!product) return;

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartDisplay();
    showNotification('Product added to cart!');
}

// Remove from cart function
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showNotification('Product removed from cart');
}

// Update quantity function
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart display on cart page
function updateCartDisplay() {
    const cartTableBody = document.querySelector('.cart-table tbody');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!cartTableBody) return;

    if (cart.length === 0) {
        cartTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem;">
                    Your cart is empty. <a href="products.html" style="color: var(--accent-color);">Continue shopping</a>
                </td>
            </tr>
        `;
        if (cartSummary) {
            cartSummary.innerHTML = `
                <h2>Order Summary</h2>
                <p>Your cart is empty</p>
            `;
        }
        return;
    }

    // Update table
    cartTableBody.innerHTML = cart.map(item => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                    <span>${item.name}</span>
                </div>
            </td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
                <input type="number" value="${item.quantity}" min="1" max="10" 
                    onchange="updateQuantity(${item.id}, this.value)"
                    style="width: 60px; padding: 0.5rem; border: 2px solid var(--border-color); border-radius: 5px;">
            </td>
            <td>$${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button onclick="removeFromCart(${item.id})" class="btn" style="background-color: var(--secondary-color); padding: 0.5rem 1rem; cursor: pointer; border: none;">Remove</button>
            </td>
        </tr>
    `).join('');

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    // Update summary
    if (cartSummary) {
        cartSummary.innerHTML = `
            <h2>Order Summary</h2>
            <div style="border-bottom: 2px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 1rem;">
                <p style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Subtotal:</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </p>
                <p style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Shipping:</span>
                    <span>${subtotal >= 100 ? 'Free' : '$10.00'}</span>
                </p>
                <p style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>Tax (10%):</span>
                    <span>$${tax.toFixed(2)}</span>
                </p>
            </div>
            <p style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 1.3rem; font-weight: bold;">Total:</span>
                <span class="total">$${total.toFixed(2)}</span>
            </p>
            <button onclick="checkout()" class="btn mt-2" style="width: 100%; text-align: center; cursor: pointer; border: none; font-size: 1rem;">Proceed to Checkout</button>
            <a href="products.html" class="btn mt-2" style="width: 100%; text-align: center; background-color: var(--primary-color); border-color: var(--primary-color); display: block; text-decoration: none;">Continue Shopping</a>
        `;
    }

    updateCartCount();
}

// Update cart count badge
function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    let badge = document.querySelector('.cart-badge');
    
    if (cartCount > 0) {
        if (!badge) {
            const cartLink = document.querySelector('a[href="cart.html"]');
            if (cartLink) {
                badge = document.createElement('span');
                badge.className = 'cart-badge';
                cartLink.style.position = 'relative';
                cartLink.appendChild(badge);
            }
        }
        if (badge) {
            badge.textContent = cartCount;
            badge.style.display = 'inline-block';
        }
    } else if (badge) {
        badge.style.display = 'none';
    }
}

// Show notification
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);

    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your order! This is a demo, so no actual payment will be processed.');
    cart = [];
    saveCart();
    updateCartDisplay();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update cart display if on cart page
    if (window.location.pathname.includes('cart.html')) {
        updateCartDisplay();
    }
    
    // Update cart count on all pages
    updateCartCount();

    // Add click handlers to "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
        });
    });
});
