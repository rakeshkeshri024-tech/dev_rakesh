document.addEventListener('DOMContentLoaded', () => {
    // --- Cart Logic ---
    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];
    const cartBadge = document.getElementById('cart-count-badge');

    const updateCartCount = () => {
        if (cartBadge) {
            cartBadge.textContent = cart.length;
            if (cart.length > 0) {
                cartBadge.style.display = 'flex';
            } else {
                cartBadge.style.display = 'none';
            }
        }
    };

    const saveCart = () => {
        localStorage.setItem('myStoreCart', JSON.stringify(cart));
    };
    
    // --- Product Display Logic ---
    const productGrid = document.getElementById('product-grid-container');

    const displayProducts = (products) => {
        if (!productGrid) return;
        productGrid.innerHTML = '';

        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card group relative bg-white p-6 rounded-lg shadow-md transition duration-300 ease-in-out';
            productCard.setAttribute('data-aos', 'fade-up');

            productCard.innerHTML = `
                <div class="w-full min-h-80 bg-gray-200 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75 lg:h-80 lg:aspect-none">
                    <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-full object-center object-cover lg:w-full lg:h-full">
                </div>
                <div class="mt-4 flex justify-between">
                    <div>
                        <h3 class="text-sm text-gray-700">
                            <a href="#">
                                <span aria-hidden="true" class="absolute inset-0"></span>
                                ${product.name}
                            </a>
                        </h3>
                        <p class="mt-1 text-sm text-gray-500">Premium Quality</p>
                    </div>
                    <p class="text-sm font-medium text-gray-900">₹${product.price}</p>
                </div>
                <div class="mt-4">
                    <button 
                        data-product-id="${product.productId}" 
                        data-product-name="${product.name}" 
                        data-product-price="${product.price}"
                        class="add-to-cart-btn w-full bg-indigo-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Add to cart
                    </button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    };

    // Fetch products only if the grid container exists on the page
    if (productGrid) {
        // ...
fetch('/api/products')
    .then(response => response.json())
    .then(products => {

        console.log('Products received on front-end:', products); // <-- यह लाइन जोड़ें

        displayProducts(products);
    })
    .catch(error => console.error('Error fetching products:', error));
// ...
        
        // Add to cart event listener using event delegation
        productGrid.addEventListener('click', (event) => {
            if (event.target.classList.contains('add-to-cart-btn')) {
                const button = event.target;
                const product = {
                    id: button.dataset.productId,
                    name: button.dataset.productName,
                    price: parseFloat(button.dataset.productPrice)
                };
                cart.push(product);
                saveCart();
                updateCartCount();
                alert(`${product.name} has been added to your cart!`);
            }
        });
    }

    // Update cart count on initial page load
    updateCartCount();
});

// Initialize external libraries after a short delay to ensure DOM is ready
setTimeout(() => {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    }
}, 100);