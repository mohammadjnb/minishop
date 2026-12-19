// variable's

const cart = JSON.parse(localStorage.getItem("cart"));

// function's

import { homePageShortCut , renderCartCards} from"./utils.js";

// homepage shortcut

homePageShortCut();

// cart section state choser

(function (){
    const emptyCart = document.getElementById("empty-state")
    const productInCart = document.getElementById("product-in-cart")

    if (cart.length === 0){
        productInCart.classList.add("display-none")
    }
    else{
        emptyCart.classList.add("display-none")
    }
}());

// cart section card's render

renderCartCards(cart);

