// variable's

const cart = JSON.parse(localStorage.getItem("cart"));

// function's

import { homePageShortCut , renderCartCards , productSelctor ,productSelctor2 , objectRemover, totalPrice ,displayChanger , totalItems} from"./utils.js";

// homepage shortcut

homePageShortCut();

// cart section state choser

displayChanger(cart);

// cart section card's render

renderCartCards(cart);

// total item count

totalItems(cart)

// quantity buttons action , remove button action , clear all button action

{
    const shoppingCart = document.getElementById("shopping-cart")
    shoppingCart.addEventListener("click" , (event) =>{
        const plus = event.target.closest(".plus-btn");
        const minus = event.target.closest(".minus-btn");
        const remove = event.target.closest(".remove-btn");
        const clear = event.target.closest("#clear-btn")

        const totalPriceCount = document.getElementById("total-price")
        
        if(plus){
            const id = plus.id;
            const product = productSelctor2(id , cart , "plus-btn");
            product.quantity +=1;
            const count = document.getElementById(product.id +"count")
            count.textContent = product.quantity
            localStorage.setItem("cart" , JSON.stringify(cart))
        };
        if(minus){
            const id = minus.id;
            const product = productSelctor2(id , cart , "minus-btn");
            product.quantity -=1;
            const count = document.getElementById(product.id +"count")
            count.textContent = product.quantity
            localStorage.setItem("cart" , JSON.stringify(cart))
            if (product.quantity === 0){
                const card = document.getElementById(`${product.id}card`)
                card.remove()
                const index = cart.findIndex((selctedProduct) =>{
                    return selctedProduct.id === product.id;
                });
                objectRemover(index , cart);
                localStorage.setItem("cart" , JSON.stringify(cart))
                totalItems(cart)
                
            };
        };
        if(remove){
            const id = remove.id;
            const product = productSelctor2(id , cart , "remove-btn");
            const card = document.getElementById(`${product.id}card`)
            card.remove()
            const index = cart.findIndex((selctedProduct) =>{
                return selctedProduct.id === product.id;
            });
            objectRemover(index , cart);
            localStorage.setItem("cart" , JSON.stringify(cart))
            totalItems(cart)
        };
        if (clear){
            const productCart = document.getElementById("product-in-cart");
            productCart.innerHTML = "";

            cart.length = 0;
            localStorage.setItem("cart" , JSON.stringify(cart))
            totalItems(cart)
        };

        displayChanger(cart)

        totalPriceCount.textContent = `$${totalPrice(cart)}`
    });
};

