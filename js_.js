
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
        if (event.target.dataset.action === 'plus'){
            counter.innerText=++counter.innerText;
        } 
        if (event.target.closest('.card-wrapper')&& parseInt(counter.innerText)===1){
            event.target.closest('.card-item').remove();
        }
        if (event.target.dataset.action === 'minus'){
            const counterWrapper = event.target.closest('.counter-wrapper');
            const counter=counterWrapper.querySelector('[data-counter]');
            if(+counter.innerText>1) counter.innerText=--counter.innerText;
        }
        }
    });
