
// Selecteer alle productknoppen
const addToCartButtons = document.querySelectorAll('.product-card button');
const shoppingCart = document.querySelector('.shopping-cart');
const wishlist = document.querySelector('.wishlist');

// Winkelmandje object
let cart = {};
let wish = {};

// Functie om winkelmandje bij te werken
function updateCart() {
    shoppingCart.innerHTML = '<h2>Winkelmandje</h2>';
    let total = 0;

    for (const key in cart) {
        const item = cart[key];
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <p>${item.name} (${item.quantity}) - €${itemTotal.toFixed(2)}</p>
            <button class="remove-btn">❌</button>
        `;

        // Verwijder knop
        cartItem.querySelector('.remove-btn').addEventListener('click', () => {
            delete cart[key];
            updateCart();
        });

        shoppingCart.appendChild(cartItem);
    }

    const totalP = document.createElement('p');
    totalP.innerHTML = `<strong>Totaal: €${total.toFixed(2)}</strong>`;
    shoppingCart.appendChild(totalP);
}


function updateWishlist() {
    wishlist.innerHTML = '<h2>Wishlist</h2>';
    let total = 0;

    for (const key in wish) {
        const item = wish[key];
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const wishItem = document.createElement('div');
        wishItem.className = 'wish-item';
        wishItem.innerHTML = `
            <p>${item.name} (${item.quantity}) - €${itemTotal.toFixed(2)}</p>
            <button class="remove-btn">❌</button>
        `;

        wishItem.querySelector('.remove-btn').addEventListener('click', () => {
            delete wish[key];
            updateWishlist();
        });

        wishlist.appendChild(wishItem);
    }

    const totalP = document.createElement('p');
    totalP.innerHTML = `<strong>Totaal: €${total.toFixed(2)}</strong>`;
    wishlist.appendChild(totalP);
}

// Productknoppen event listener
addToCartButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const productCard = button.parentElement;
        const name = productCard.querySelector('h3').textContent;
        const priceText = productCard.querySelector('.price').textContent;
        const price = parseFloat(priceText.replace('€', '').replace(',', '.'));

        // Voeg toe aan cart
        if (cart[name]) {
            cart[name].quantity++;
        } else {
            cart[name] = { name, price, quantity: 1 };
        }

        updateCart();
    });
});

// Wishlist toggle (optioneel: hartje)
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    const wishBtn = document.createElement('button');
    wishBtn.textContent = '♡'; // leeg hartje
    wishBtn.classList.add('wishlist-btn');
    card.appendChild(wishBtn);

    const name = card.querySelector('h3').textContent;
    const priceText = card.querySelector('.price').textContent;
    const price = parseFloat(priceText.replace('€', '').replace(',', '.'));

    wishBtn.addEventListener('click', () => {
        if (wish[name]) {
            // Verwijder uit wishlist
            delete wish[name];
            wishBtn.textContent = '♡';
        } else {
            // Voeg toe aan wishlist
            wish[name] = { name, price, quantity: 1 };
            wishBtn.textContent = '❤️';
        }
        updateWishlist();
    });
});