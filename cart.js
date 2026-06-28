document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const billSummaryContainer = document.getElementById('bill-summary');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is currently empty.</p>';
        return;
    }

    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        
        // Thumbnail is now safely rendered
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <img src="${item.thumbnail}" alt="${item.title}" class="cart-img">
                <div>
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-qty">Quantity: ${item.quantity} | $${item.price} each</div>
                </div>
            </div>
            <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
        `;
        
        cartItemsContainer.appendChild(itemDiv);
    });

    billSummaryContainer.innerHTML = `
        <h2>Total Amount: $${grandTotal.toFixed(2)}</h2>
        <button class="btn" style="max-width: 300px; display: inline-block;">Proceed to Checkout</button>
    `;
});