document.addEventListener('DOMContentLoaded', () => {
    const productForm = document.getElementById('edit-product-form');
    const successMessage = document.getElementById('update-success-message');

    // 1. URL से प्रोडक्ट की ID निकालें
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        window.location.href = '/admin.html'; // अगर ID न मिले तो वापस भेज दें
        return;
    }

    // 2. उस ID वाले प्रोडक्ट का डेटा API से fetch करें और फॉर्म भरें
    fetch(`/api/products/${productId}`)
        .then(response => response.json())
        .then(product => {
            document.getElementById('productId').value = product.productId;
            document.getElementById('name').value = product.name;
            document.getElementById('price').value = product.price;
            document.getElementById('imageUrl').value = product.imageUrl;
        })
        .catch(error => console.error('Error fetching product details:', error));

    // 3. फॉर्म सबमिट होने पर अपडेटेड डेटा भेजें (नया लॉजिक)
    productForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const updatedData = {
            productId: document.getElementById('productId').value,
            name: document.getElementById('name').value,
            price: parseFloat(document.getElementById('price').value),
            imageUrl: document.getElementById('imageUrl').value
        };

        fetch(`/api/products/${productId}`, {
            method: 'PUT', // अपडेट करने के लिए PUT मेथड
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData),
        })
        .then(response => response.json())
        .then(data => {
            successMessage.textContent = 'Product updated successfully!';
            // 1 सेकंड बाद एडमिन पेज पर वापस भेज दें
            setTimeout(() => {
                window.location.href = '/admin.html';
            }, 1000);
        })
        .catch(error => console.error('Error updating product:', error));
    });
});