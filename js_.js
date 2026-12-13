const cartWrapper = document.querySelector('.cart-wrapper');
window.addEventListener('click', function (event) {
    if (event.target.hasAttribute('data-cart')) {
        const card = event.target.closest('.card');
        const productInfo = {
            id: card.dataset.id,
            imgSrc: card.querySelector('.product-img').getAttribute('src'),
            title: card.querySelector('.item-title').innerText,
            itemsInBox: card.querySelector('[data-items-in-box]').innerText,
            weight: card.querySelector('.price__weight').innerText,
            price: card.querySelector('.price__currency').innerText,
            counter: card.querySelector('[data-counter]').innerText,
        };
        console.log(productInfo);
        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);
        if (itemInCart) {
            const counterElement = itemInCart.querySelector('[data-counter]');
            counterElement.innerText = parseInt(counterElement.innerText, 10) + parseInt(productInfo.counter, 10);
        } else {
            const cartItemHTML = `
                <!-- Cart item -->
                <div class="cart-item" data-id="${productInfo.id}">
                    <div class="cart-item__top">
                        <div class="cart-item__img">
                            <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
                        </div>
                        <div class="cart-item__desc">
                            <div class="cart-item__title">${productInfo.title}</div>
                            <div class="cart-item__weight">${productInfo.itemsInBox} / ${productInfo.weight}</div>

                            <!-- cart-item__details -->
                            <div class="cart-item__details">
                                <div class="items items--small counter-wrapper">
                                    <div class="items__control" data-action="minus">-</div>
                                    <div class="items__current" data-counter="">${productInfo.counter}</div>
                                    <div class="items__control" data-action="plus">+</div>
                                </div>

                                <div class="price">
                                    <div class="price__currency">${productInfo.price}</div>
                                </div>
                            </div>
                            <!-- // cart-item__details -->
                        </div>
                    </div>
                </div>
                <!-- // Cart item -->
            `;
            cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
        }
        card.querySelector('[data-counter]').innerText = '1';
        toggleCartStatus();
        calcCartPrice();
    }
    if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
        if (event.target.closest('.cart-wrapper')) {
            toggleCartStatus();
            calcCartPrice();
        }
    }
});
function toggleCartStatus() {
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    if (cartWrapper.children.length > 0) {
        cartEmptyBadge.style.display = 'none';
    } else {
        cartEmptyBadge.style.display = 'block';
    }
}
function calcCartPrice() {
    const cartItems = cartWrapper.querySelectorAll('.cart-item');
    const totalPriceEl = document.querySelector('.total-price');
    let totalPrice = 0;
    cartItems.forEach(function (item) {
        const amountEl = item.querySelector('[data-counter]');
        const priceEl = item.querySelector('.price__currency');
        const currentPrice = parseInt(amountEl.innerText, 10) * parseInt(priceEl.innerText, 10);
        totalPrice += currentPrice;
    });
    totalPriceEl.innerText = `${totalPrice} грн.`;
}
