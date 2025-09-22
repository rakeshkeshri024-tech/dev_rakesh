document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');

    let cart = JSON.parse(localStorage.getItem('myStoreCart')) || [];

    const saveCart = () => {
        localStorage.setItem('myStoreCart', JSON.stringify(cart));
        // We'll update the main cart counter later
    };

    const removeItemFromCart = (productIdToRemove) => {
        cart = cart.filter(product => product.id !== productIdToRemove);
        saveCart();
        displayCartItems(); // पेज पर डिस्प्ले को रिफ्रेश करें
    };

    const displayCartItems = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-center text-gray-500">Your cart is empty.</p>';
            cartTotalElement.textContent = '0.00';
            return;
        }

        const cartList = document.createElement('ul');
        cartList.className = 'divide-y divide-gray-200';

        cart.forEach(product => {
            const itemElement = document.createElement('li');
            itemElement.className = 'py-6 flex';
            itemElement.innerHTML = `
                <div class="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                    <img src="https://via.placeholder.com/150" alt="${product.name}" class="w-full h-full object-center object-cover">
                </div>
                <div class="ml-4 flex-1 flex flex-col">
                    <div>
                        <div class="flex justify-between text-base font-medium text-gray-900">
                            <h3>${product.name}</h3>
                            <p class="ml-4">₹${product.price}</p>
                        </div>
                    </div>
                    <div class="flex-1 flex items-end justify-between text-sm">
                        <p class="text-gray-500">Qty 1</p>
                        <div class="flex">
                            <button type="button" class="font-medium text-indigo-600 hover:text-indigo-500 remove-btn" data-product-id="${product.id}">
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            `;
            cartList.appendChild(itemElement);
            total += product.price;
        });

        cartItemsContainer.appendChild(cartList);
        cartTotalElement.textContent = total.toFixed(2);
    };

    cartItemsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-btn')) {
            const productId = event.target.dataset.productId;
            removeItemFromCart(productId);
        }
    });

    displayCartItems();
});