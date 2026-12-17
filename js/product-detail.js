// variabele's

const selctedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
const cart = JSON.parse(localStorage.getItem("cart"));
import { productsMoreDetail } from "./data.js"

// function's

import { myCartShortCut } from "./utils.js";
import { homePageShortCut } from "./utils.js";

// product finder in array with id ------ a stand's for array

function productFinder(selctor ,a){
    const product = a.find((product) =>{
        return product.id === selctor;
    });
    return product;
};

//class remover 

function classRemover(elements , className){
    elements.forEach(element =>{
        element.classList.remove(className)
    })
};

// cart counter 

function cartCounter(){
    const cartCount = document.querySelector("#wishlist-count")

    cartCount.textContent = cart.length
};

// mycart shortcut

myCartShortCut();
homePageShortCut();

// product section generator

(function (){
    const productDetail = document.querySelector(".detailes")
    const productLabel = document.querySelector(".label")
    productLabel.textContent = selctedProduct.upTitle
    const productName = document.querySelector(".product-name")
    productName.textContent = selctedProduct.name
    const productPrice = document.querySelector(".product-price")
    productPrice.textContent = "$"+selctedProduct.price
    return productDetail

})();

// product section buttons's display code

(function (){
    const product = productFinder(selctedProduct.id , cart)
    const addToCartBtn = document.querySelector(".add-to-cart")
    const quantityButtons = document.querySelector(".quantity-btn-countainer")
    const quantityCount = document.querySelector(".quantity-count")
    if( product === undefined){
        quantityButtons.className = "display-none"
    }
    else{
        addToCartBtn.className = "display-none"
        quantityCount.textContent = product.quantity
    }
    console.log(quantityButtons.classList)
})();

// product image's code 

(function (){
    const activeImage = document.querySelector(".active-img")
    activeImage.src = selctedProduct.image

    const product = productFinder(selctedProduct.id , productsMoreDetail)
    
    const firstImage = document.getElementById("first-image")
    firstImage.src = product.image1

    const secondImage = document.getElementById("second-image")
    secondImage.src = product.image2

    const thirdImage = document.getElementById("third-image")
    thirdImage.src = product.image3
})();

// description section url reader

(function (){
    const url = new URLSearchParams(window.location.search)
    const tab = url.get("tab")

    const titles = document.querySelectorAll(".product-titles")
    const description = document.querySelector(".description")
    const product =  productFinder(selctedProduct.id , productsMoreDetail)

    if (tab === "overviewTab"){
        classRemover(titles , "active-title")
        description.textContent = product.overView
        const title = document.getElementById("overeview")
        title.classList.add("active-title")
    }
    if (tab === "reviewTab"){
        classRemover(titles , "active-title")
        description.textContent = product.review
        const title = document.getElementById("review")
        title.classList.add("active-title")
    }
    if (tab === "specificationTab"){
        classRemover(titles , "active-title")
        description.textContent = product.specification
        const title = document.getElementById("specification")
        title.classList.add("active-title")
    }
}());

// add to cart button action

{
    const addToCartBtn = document.querySelector(".add-to-cart");
    const quantitybuttons = document.querySelector("#quantity-btn-countainer")
    const quantityCount = document.querySelector(".quantity-count")
    console.log(quantitybuttons)
    addToCartBtn.addEventListener("click", () =>{
        selctedProduct.quantity = 1;
        cart.push(selctedProduct);
        console.log(cart);

        addToCartBtn.classList.add("display-none");
        quantitybuttons.classList.remove("display-none");
        quantitybuttons.classList.add("quantity-btn-countainer");
        quantityCount.textContent = 1;

        cartCounter()
    });
}

// quantity button action 

{
    const quantityButtons = document.querySelector("#quantity-btn-countainer")
    const addToCartBtn = document.querySelector(".add-to-cart")

    quantityButtons.addEventListener("click" , (event) =>{
        const plus = event.target.closest(".plus-btn");
        const minus = event.target.closest(".minus-btn");
        const quantityCount = document.querySelector(".quantity-count")
        const product = productFinder(selctedProduct.id , cart);

        if (plus){
            product.quantity +=1;
            quantityCount.textContent = product.quantity;
        }
        if (minus){
            product.quantity -=1;
            quantityCount.textContent = product.quantity;
        }
        
        if ( product.quantity === 0 ){
            quantityButtons.classList.add("display-none");
            addToCartBtn.classList.remove("display-none");

            const index = cart.findIndex( object => object.id === product.id);

            cart.splice(index , 1);
        }
    });
};

// my cart counter

cartCounter()

// image's action

{
    const images = document.querySelector(".img-countainer")
    const seconderyImage = document.querySelectorAll(".secondery-img");

    images.addEventListener("click" , (event) =>{
        const image = event.target.closest(".secondery-img");
        const activeImage = document.querySelector(".active-img");

        if (!image) return;

        classRemover(seconderyImage , "active-img-class")

        activeImage.src = image.src;
        image.classList.add("active-img-class")
    });
}

// description section url , action and active class

{
    const titles = document.querySelector(".title-countainer");
    const overViwes = document.querySelectorAll(".product-titles")
    const description = document.querySelector(".description");

    titles.addEventListener("click" , (event) =>{
        // active class

        const title = event.target.closest(".product-titles")

        classRemover(overViwes , "active-title")
        title.classList.add("active-title")
        // action

        const product =  productFinder(selctedProduct.id , productsMoreDetail)
        if(title.id === "overeview"){
            description.textContent = product.overView
        }
        if(title.id === "review"){
            description.textContent = product.review
        }
        if(title.id === "specification"){
            description.textContent = product.specification
        }
        // url

        const url = new URL(window.location.href)
        url.searchParams.set("tab",title.id +"Tab")
        window.history.replaceState({},"",url)
    });
}