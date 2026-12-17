// value's

const products =JSON.parse( localStorage.getItem("productss"))
const cart = [];
const productInCart = document.getElementById("product-in-cart");

// function's

import { myCartShortCut } from "./utils.js"

// product selector function

function productSelctor(selctor , a) {
  const selctedProduct = a.find((product) => {
    return product.id == selctor;
  });
  return selctedProduct;
}

function productSelctor2(selctor , a , x) {
  const selctedProduct = a.find((product) => {
    return (product.id + x) == selctor;
  });
  return selctedProduct;
}

// product card in shopping cart genrator function

function renderCart(productInCart) {
  cart.forEach((selected) => {
    if (selected.quantity === 0) {
      const productInCartCard = document.createElement("div");
      const productInCartName = document.createElement("p");
      const productInCartCountainer = document.createElement("div");
      const productInCartCountCountainer = document.createElement("div");
      const productInCartCountBtnPluss = document.createElement("button");
      const productInCartCount = document.createElement("p");
      const productInCartCountBtnMiness = document.createElement("button");
      const productInCartPrice = document.createElement("p");
      const productInCartRemove = document.createElement("button");

      const card = productInCart.appendChild(productInCartCard);
      card.className = "cart-card m-16";
      card.id = selected.id;

      const name = productInCartCard.appendChild(productInCartName);
      name.textContent = selected.name;
      name.className = "product-cart-name p-8";

      const countainer = productInCartCard.appendChild(productInCartCountainer);
      countainer.className = "product-cart-countainer p-8";

      const countCountainer = productInCartCountainer.appendChild(
        productInCartCountCountainer,
      );
      countCountainer.className = "count-countainer";

      const minessBtn = productInCartCountCountainer.appendChild(
        productInCartCountBtnMiness,
      );
      minessBtn.className = "miness-btn";
      minessBtn.id = selected.id + "3";
      minessBtn.textContent = "-";

      const count = productInCartCountCountainer.appendChild(productInCartCount);
      count.className = "product-count m-8";
      count.id = selected.id + "1";
      count.textContent = 1;

      const plussBtn = productInCartCountCountainer.appendChild(productInCartCountBtnPluss);
      plussBtn.className = "pluss-btn";
      plussBtn.id = selected.id + "2";
      plussBtn.textContent = "+";

      const price = productInCartCountainer.appendChild(productInCartPrice);
      price.textContent = `$${selected.price}`;
      price.className = "product-cart-price m-8";

      const remove = productInCartCountainer.appendChild(productInCartRemove);
      remove.textContent = "remove";
      remove.id = selected.id;
      remove.className = "remove-btn";

      selected.quantity++;

      return productInCart;
    } else {
      const count = document.getElementById(selected.id + "1");
      count.textContent = selected.quantity;
    }
  });
}

// total price function

function totalPrice() {
  const total = cart.reduce((sum, selcted) => {
    return (sum = sum + selcted.price * selcted.quantity);
  }, 0);
  return total;
}

// object remover from array function

function objectRemover(index) {
  if (index !== -1) {
    cart.splice(index, 1);
  }
}

// total item's in cart function

function totalItems (a){
  return a.length;
};

// mycart shortcut

myCartShortCut()

// product genrator

{
  const container = document.getElementById("product-countainer");
  
  products.forEach((product) => {
    const creatCards = document.createElement("div");
    const creatLink =document.createElement("a")
    const creatStciker = document.createElement("p");
    const creatImg = document.createElement("img");
    const creatUpperPragraph = document.createElement("p");
    const creatPragraph = document.createElement("p");
    const creatLowerPragraph = document.createElement("p");

    const creatDivCtn = document.createElement("div");
    const creatPrice = document.createElement("p");
    const creatButton = document.createElement("button");
  
    creatCards.className = "product-cards";
    creatCards.id = product.id ;

    const link = creatCards.appendChild(creatLink);
    link.className = "product-detial-link";
    
    const url = new URL("./product-detail.html" , window.location.href)
    url.searchParams.set("product", product.id);
    url.searchParams.set("name", product.name);

    link.href = url.href
  
    const sticker = link.appendChild(creatStciker);
    sticker.textContent = product.sticker;
    sticker.className = "sticker";
  
    const img = link.appendChild(creatImg);
    img.src = product.image;
  
    const upperPragraph = link.appendChild(creatUpperPragraph);
    upperPragraph.textContent = product.upTitle;
    upperPragraph.className = "upper-pragraph m-8";
  
    const paragraph = link.appendChild(creatPragraph);
    paragraph.textContent = product.name;
    paragraph.className = "pragraph m-8";
  
    const lowerPragraph = link.appendChild(creatLowerPragraph);
    lowerPragraph.textContent = product.subTitle;
    lowerPragraph.className = "lower-pragraph m-8";
  
    const divCtn = creatCards.appendChild(creatDivCtn);
  
    const price = divCtn.appendChild(creatPrice);
    price.textContent = `$${product.price}`;
    price.className = "m-8 price";
  
    const addToCartBtn = divCtn.appendChild(creatButton);
    addToCartBtn.textContent = "+ add to cart";
    addToCartBtn.className = "add-to-cart m-8";
    addToCartBtn.id = product.id;
  
    container.appendChild(creatCards);
  });
}

// product in cart's genrator

{
  const addToCart = document.getElementsByClassName("add-to-cart");
  
  Array.from(addToCart).forEach((button) => {
    button.addEventListener("click", () => {
      const selected = productSelctor(button.id , products);
  
      if (selected.quantity === 0) {
        cart.push(selected);
      } else {
        selected.quantity++;
      }
      console.log(cart);
  
      const productInCart = document.getElementById("product-in-cart");
      const emptyState = document.getElementById("empty-state");
      if (cart.length === 0) {
        productInCart.style.display = "none";
      } else {
        emptyState.style.display = "none";
        productInCart.style.display = "block";
  
        renderCart(productInCart);
      }
  
      // total price
  
      const totalValue = document.getElementById("total-price");
      totalValue.textContent = `$${totalPrice(cart)}`;
  
      // total item's
  
      const totalItem = document.getElementById("wishlist-count")
      totalItem.textContent = totalItems(cart)
      localStorage.setItem("cart", JSON.stringify(cart))
    });
  });
}

// remove button's action ------ event deligation

productInCart.addEventListener("click", (event) => {
  const remove = event.target.closest(".remove-btn");
  if (!remove) return;

  const index = cart.findIndex((product) => product.id === remove.id);
  for (const product of cart) {
    if (product.id === remove.id) {
      product.quantity = 0;
    }
  }
  objectRemover(index);

  remove.closest(".cart-card").remove();

  const total = document.getElementById("total-price");
  total.textContent = `$${totalPrice(cart)}`;

  const totalItem = document.getElementById("wishlist-count")
  totalItem.textContent = totalItems(cart)

  if (cart.length === 0) {
    productInCart.style.display = "none";

    const emptyState = document.getElementById("empty-state");
    emptyState.style.display = "flex";
  }
  localStorage.setItem("cart", JSON.stringify(cart))
});

// claer cart button action

{
  const claerBtn = document.getElementById("clear-btn");

  claerBtn.addEventListener("click", () => {
    for (const product of cart){
      product.quantity = 0;
    }
    cart.length = 0;
    productInCart.innerHTML = "";

    const totalValue = document.getElementById("total-price");
    totalValue.textContent = `$${totalPrice(cart)}`;

    const totalItem = document.getElementById("wishlist-count")
    totalItem.textContent = totalItems(cart)

    if (cart.length === 0) {
      productInCart.style.display = "none";

      const emptyState = document.getElementById("empty-state");
      emptyState.style.display = "flex";
    }
    localStorage.setItem("cart", JSON.stringify(cart))
  });
}

// quantity button's action

{
  productInCart.addEventListener("click" , (event)=>{
    const pluss = event.target.closest(".pluss-btn");
    const miness = event.target.closest(".miness-btn");

    if (pluss){
      const product = productSelctor2(pluss.id , cart , "2");
      product.quantity ++ ;
      const count = document.getElementById(product.id + "1");
      count.textContent = product.quantity ;

      const totalValue = document.getElementById("total-price");
      totalValue.textContent = `$${totalPrice(cart)}`;

      const totalItem = document.getElementById("wishlist-count")
      totalItem.textContent = totalItems(cart)
    };
    if (miness){
      const product = productSelctor2(miness.id , cart , "3");
      if (product.quantity > 1){
        product.quantity -- ;
        const count = document.getElementById(product.id + "1");
        count.textContent = product.quantity ;
  
        const totalValue = document.getElementById("total-price");
        totalValue.textContent = `$${totalPrice(cart)}`;

        const totalItem = document.getElementById("wishlist-count")
        totalItem.textContent = totalItems(cart)
      }
      localStorage.setItem("cart", JSON.stringify(cart))
    };
  });
}

{
 
  const productDetailLinks = document.querySelectorAll(".product-detial-link");

  productDetailLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.closest(".product-cards").id;

      const selctedProduct = products.find(
        (product) => product.id === productId
      );

      localStorage.setItem(
        "selectedProduct",
        JSON.stringify(selctedProduct)
      );
      localStorage.setItem("cart", JSON.stringify(cart))
    });
  });
}




