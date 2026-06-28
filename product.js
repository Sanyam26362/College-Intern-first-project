document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        fetch(`https://dummyjson.com/products/${productId}`)
            .then(response => response.json())
            .then(product => {
                const detailsContainer = document.getElementById('product-details');
                
                detailsContainer.innerHTML = `
                    <div class="product-image-container">
                        <img src="${product.thumbnail}" alt="${product.title}">
                    </div>
                    <div class="product-info-container">
                        <span class="brand-badge">${product.brand || 'Generic Brand'}</span>
                        <h1>${product.title}</h1>
                        <p>${product.description}</p>
                        <h2>$${product.price}</h2>
                        <button id="add-to-cart" class="btn">Add to Cart</button>
                    </div>
                `;

                document.getElementById('add-to-cart').addEventListener('click', () => {
                    let cart = JSON.parse(localStorage.getItem('cart')) || [];
                    
                    const existingItem = cart.find(item => item.id === product.id);
                    
                    if (existingItem) {
                        existingItem.quantity += 1;
                    } else {
                        cart.push({ 
                            id: product.id, 
                            title: product.title, 
                            price: product.price,
                            thumbnail: product.thumbnail, // Thumbnail saved!
                            quantity: 1 
                        });
                    }
                    
                    localStorage.setItem('cart', JSON.stringify(cart));
                    
                    // Simple animation/feedback on button click
                    const btn = document.getElementById('add-to-cart');
                    btn.innerText = 'Added! ✓';
                    btn.style.background = '#059669'; // Green success color
                    setTimeout(() => {
                        btn.innerText = 'Add to Cart';
                        btn.style.background = ''; // Revert to CSS default
                    }, 2000);
                });
            })
            .catch(error => console.error('Error:', error));
    } else {
        document.getElementById('product-details').innerHTML = '<h2>Product not found.</h2>';
    }
});