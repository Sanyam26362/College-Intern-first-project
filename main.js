document.addEventListener('DOMContentLoaded', () => {
    fetch('https://dummyjson.com/products?limit=194')
        .then(response => response.json())
        .then(data => {
            const productList = document.getElementById('product-list');
            productList.innerHTML = ''; // Clear loading text
            
            data.products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'card';
                
                card.innerHTML = `
                    <img src="${product.thumbnail}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p class="price">$${product.price}</p>
                    <a href="product.html?id=${product.id}" class="btn">View Details</a>
                `;
                
                productList.appendChild(card);
            });
        })
        .catch(error => {
            document.getElementById('product-list').innerHTML = '<p>Error loading products.</p>';
            console.error(error);
        });
});