// Data for the Products
const products = [
    { id: 1, name: 'Wireless Headphones', price: 59.99, image: 'headphone.jpg', description: 'Noise-cancelling, 20-hour battery life.' },
    { id: 2, name: 'Mechanical Keyboard', price: 119.50, image: 'keyboard.jpg', description: 'Tactile keys with customizable RGB light.' },
    { id: 3, name: '4K Monitor 27"', price: 299.00, image: 'monitor.jpg', description: 'Vibrant colors and high refresh rate.' },
    { id: 4, name: 'Portable SSD 1TB', price: 89.99, image: 'ssd.jpg', description: 'Ultra-fast external storage for backups.' },
];

let cart = []; // The array to hold items currently in the cart

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const productList = document.getElementById('product-list');
    const cartSidebar = document.getElementById('cart-sidebar');
    const viewCartBtn = document.getElementById('view-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsList = document.getElementById('cart-items');
    const cartCountSpan = document.getElementById('cart-count');
    const cartTotalSpan = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    // --- Core Functions ---

    /**
     * Renders all product cards dynamically using the 'products' array.
     * This is a key step for dynamic web apps!
     */
    function renderProducts() {
        productList.innerHTML = ''; // Clear existing content

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="https://via.placeholder.com/300x200?text=${product.name.replace(' ', '+')}" alt="${product.name}" loading="lazy">
                <div class="card-content">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productList.appendChild(card);
        });

        // Attach click listeners to all newly created "Add to Cart" buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', handleAddToCart);
        });
    }

    /**
     * Handles the click event for "Add to Cart".
     */
    function handleAddToCart(event) {
        const productId = parseInt(event.target.getAttribute('data-product-id'));
        const productToAdd = products.find(p => p.id === productId);

        if (productToAdd) {
            // Check if the item is already in the cart
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ ...productToAdd, quantity: 1 });
            }
            
            updateCartUI();
            alert(`${productToAdd.name} added to cart!`);
        }
    }

    /**
     * Renders the cart items in the sidebar and updates totals.
     */
    function updateCartUI() {
        cartItemsList.innerHTML = ''; // Clear the current cart list
        let total = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li>Your cart is empty.</li>';
        }

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const listItem = document.createElement('li');
            listItem.innerHTML = `
                ${item.name} (${item.quantity}) - $${itemTotal.toFixed(2)}
                <button class="remove-item-btn" data-product-id="${item.id}">Remove</button>
            `;
            cartItemsList.appendChild(listItem);
        });

        // Update the cart total and count in the header
        cartTotalSpan.textContent = total.toFixed(2);
        cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

        // Attach listeners for remove buttons
        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', handleRemoveFromCart);
        });
    }

    /**
     * Handles the removal of an item from the cart.
     */
    function handleRemoveFromCart(event) {
        const productId = parseInt(event.target.getAttribute('data-product-id'));
        
        // Filter the cart array to keep only items that don't match the ID
        cart = cart.filter(item => item.id !== productId);
        
        updateCartUI(); // Re-render the cart
    }

    // --- Event Listeners for UI ---
    
    viewCartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('visible');
    });

    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('visible');
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert(`Checkout successful! Total amount: $${cartTotalSpan.textContent}`);
            cart = []; // Empty the cart
            updateCartUI();
            cartSidebar.classList.remove('visible');
        } else {
            alert('Your cart is empty. Please add items before checking out.');
        }
    });

    // Initial load: Render products and update cart (starts empty)
    renderProducts();
    updateCartUI();
});