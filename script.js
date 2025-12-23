// Product Database (Simulated)
const defaultProducts = [
  {
    id: 1,
    name: "Ultra Slim Laptop",
    price: 1200,
    category: "Laptops",
    image: "https://placehold.co/600x400?text=Laptop",
    description: "High performance laptop with 16GB RAM and SSD."
  },
  {
    id: 2,
    name: "Pro Smart Phone",
    price: 800,
    category: "Phones",
    image: "https://placehold.co/600x400?text=Phone",
    description: "Latest 5G smartphone with OLED screen."
  },
  {
    id: 3,
    name: "Noise Cancelling Headphones",
    price: 250,
    category: "Audio",
    image: "https://placehold.co/600x400?text=Headphone",
    description: "Best in class sound quality and comfort."
  },
  {
    id: 4,
    name: "4K Monitor",
    price: 400,
    category: "Monitors",
    image: "https://placehold.co/600x400?text=Monitor",
    description: "Ultra HD display for creators and gamers."
  },
  {
    id: 5,
    name: "Smart Watch Series 5",
    price: 300,
    category: "Wearables",
    image: "https://placehold.co/600x400?text=Watch",
    description: "Track your health and fitness metrics."
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 150,
    category: "Accessories",
    image: "https://placehold.co/600x400?text=Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches."
  }
];

// Load products from localStorage or use default
let products = JSON.parse(localStorage.getItem('products')) || defaultProducts;

// Ensure default products are saved if nothing is there
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Cart Management
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart!");
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.length;
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.textContent = count;
    }
}

function getCartItems() {
    const cartIds = JSON.parse(localStorage.getItem('cart')) || [];
    // Map IDs to product objects. Handle case where product might have been deleted (though not implemented in requirements)
    return cartIds.map(id => products.find(p => p.id == id)).filter(p => p);
}

// Page Specific Logic
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    const path = window.location.pathname;

    // Index Page
    if (path.endsWith('index.html') || path.endsWith('/')) {
        const grid = document.getElementById('product-grid');
        if (grid) {
            renderProductGrid(grid);
        }
    }

    // Product Details Page
    if (path.endsWith('product.html')) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        if (id) {
            renderProductDetails(id);
        }
    }

    // Cart Page
    if (path.endsWith('cart.html')) {
        renderCartPage();
    }

    // Login Page logic removed from here as we use inline onclick/onsubmit to avoid event listener issues in some environments

    // Admin Page
    if (path.endsWith('admin.html')) {
        renderAdminPage();
    }
});

// Render Functions
function renderProductGrid(container) {
    container.innerHTML = products.map(product => `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-body">
                <h3 class="card-title">${product.name}</h3>
                <p class="card-category">${product.category}</p>
                <p class="card-price">$${product.price}</p>
                <div style="display: flex; gap: 10px; margin-top: auto;">
                    <a href="product.html?id=${product.id}" class="btn btn-secondary" style="flex: 1; text-align: center;">View Details</a>
                    <button onclick="addToCart(${product.id})" class="btn" style="flex: 1;">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderProductDetails(id) {
    const product = products.find(p => p.id == id);
    const container = document.getElementById('product-details-container');

    if (product && container) {
        container.innerHTML = `
            <div class="product-details">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h2>${product.name}</h2>
                    <p class="price">$${product.price}</p>
                    <p><strong>Category:</strong> ${product.category}</p>
                    <p>${product.description}</p>
                    <button onclick="addToCart(${product.id})" class="btn">Add to Cart</button>
                    <br><br>
                    <a href="index.html" class="btn btn-secondary">Back to Home</a>
                </div>
            </div>
        `;
    } else if (container) {
        container.innerHTML = '<p>Product not found.</p>';
    }
}

function renderCartPage() {
    const cartItems = getCartItems();
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total');

    if (container) {
        if (cartItems.length === 0) {
            container.innerHTML = '<tr><td colspan="4" style="text-align:center;">Your cart is empty.</td></tr>';
            if (totalElement) totalElement.textContent = '0';
        } else {
            // Group items to show quantity? The prompt implies "lists selected items", simpler to list individually or grouped.
            // Let's list individually for simplicity as per "Map IDs from storage".
            // Actually, usually carts show quantity. But "Map IDs ... and display them in a table/list" suggests a simple mapping.
            // I'll stick to simple list for now.

            container.innerHTML = cartItems.map((item, index) => `
                <tr>
                    <td>${item.name}</td>
                    <td>$${item.price}</td>
                    <td>1</td>
                    <td>$${item.price}</td>
                </tr>
            `).join('');

            const total = cartItems.reduce((sum, item) => sum + item.price, 0);
            if (totalElement) totalElement.textContent = total;
        }
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            if (cartItems.length > 0) {
                localStorage.removeItem('cart');
                alert("Order Placed Successfully!");
                window.location.reload();
            } else {
                alert("Your cart is empty!");
            }
        };
    }
}

window.handleLogin = function(e) {
    e.preventDefault();
    console.log("handleLogin called");
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === 'admin@shop.com' && password === '123') {
        console.log("Credentials correct, redirecting");
        // Use relative path directly
        const currentPath = window.location.pathname;
        const newPath = currentPath.replace('login.html', 'admin.html');
        window.location.href = newPath;
    } else {
        console.log("Invalid credentials");
        alert('Invalid credentials!');
    }
}

function renderAdminPage() {
    const tableBody = document.getElementById('admin-products-table');
    if (tableBody) {
        tableBody.innerHTML = products.map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>$${product.price}</td>
                <td>${product.category}</td>
            </tr>
        `).join('');
    }

    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('p-name').value;
            const price = parseFloat(document.getElementById('p-price').value);
            const category = document.getElementById('p-category').value;
            const image = document.getElementById('p-image').value;
            const description = document.getElementById('p-desc').value;

            const newProduct = {
                id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
                name,
                price,
                category,
                image,
                description
            };

            products.push(newProduct);
            localStorage.setItem('products', JSON.stringify(products));
            alert('Product added successfully!');
            window.location.reload();
        });
    }
}
