document.addEventListener('DOMContentLoaded', () => {
    const productForm = document.getElementById('add-product-form');
    console.log('Checking for form:', productForm); // <-- यह नई लाइन जोड़ें
    const successMessage = document.getElementById('success-message');
    const productListContainer = document.getElementById('product-list-container');

    const fetchAndDisplayProducts = () => {
        // ... (यह फंक्शन जैसा था वैसा ही रहेगा, इसलिए यहाँ दोबारा नहीं लिखा) ...
        fetch('/api/products')
            .then(response => response.json())
            .then(products => {
                if (productListContainer) {
                    productListContainer.innerHTML = '';
                    if (products.length === 0) {
                        productListContainer.innerHTML = '<p>No products found.</p>';
                        return;
                    }
                    products.forEach(product => {
                        const productElement = document.createElement('div');
                        productElement.className = 'flex justify-between items-center p-4 border-b';
                        productElement.innerHTML = `
                            <div><p class="font-bold">${product.name}</p><p class="text-sm text-gray-600">ID: ${product.productId}</p></div>
                            <div><a href="edit-product.html?id=${product._id}" class="edit-btn">Edit</a><button class="remove-btn" data-product-id="${product._id}">Delete</button></div>
                        `;
                        productListContainer.appendChild(productElement);
                    });
                }
            });
    };

    // --- Add Product Logic ---
    // यह जांचें कि फॉर्म मौजूद है या नहीं
    if (productForm) {
        productForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const formData = new FormData(productForm);
            const productData = {
                productId: formData.get('productId'),
                name: formData.get('name'),
                price: parseFloat(formData.get('price')),
                imageUrl: formData.get('imageUrl')
            };
            fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            })
            .then(response => response.json())
            .then(data => {
                successMessage.textContent = `Product "${data.name}" added successfully!`;
                productForm.reset();
                fetchAndDisplayProducts();
            })
            .catch(error => console.error('Error:', error));
        });
    }

    // --- Delete Product Logic ---
    // यह जांचें कि प्रोडक्ट लिस्ट कंटेनर मौजूद है या नहीं
    if (productListContainer) {
        productListContainer.addEventListener('click', (event) => {
            if (event.target.classList.contains('remove-btn')) {
                const button = event.target;
                const productId = button.dataset.productId;
                if (confirm('Are you sure you want to delete this product?')) {
                    fetch(`/api/products/${productId}`, { method: 'DELETE' })
                    .then(response => response.json())
                    .then(data => {
                        alert(data.message);
                        fetchAndDisplayProducts();
                    })
                    .catch(error => console.error('Error:', error));
                }
            }
        });
        // पेज लोड होते ही प्रोडक्ट्स दिखाएं
        fetchAndDisplayProducts();
    }
});