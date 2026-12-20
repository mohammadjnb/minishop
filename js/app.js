// value's

const products = JSON.parse(localStorage.getItem("productss"));
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const productInCart = document.getElementById("product-in-cart");

// function's

import { myCartShortCut , totalItems , filterProduct , productSearcher , searchResult ,searchCancel} from "./utils.js";

// product selector function

function productSelctor(selctor, a) {
  const selctedProduct = a.find((product) => {
    return product.id == selctor;
  });
  return selctedProduct;
}

function productSelctor2(selctor, a, x) {
  const selctedProduct = a.find((product) => {
    return product.id + x == selctor;
  });
  return selctedProduct;
}

// product card in shopping cart genrator function

function plusMinesbutton(btnCtn, product) {
  const buttonCountainer = btnCtn;
  const creatPMButton = document.createElement("div");
  const creatPlusButton = document.createElement("button");
  const creatQuantity = document.createElement("p");
  const creatMinusButton = document.createElement("button");

  const countainer = buttonCountainer.appendChild(creatPMButton);
  countainer.className = "count-countainer";
  countainer.id = product.id + "countainer";

  const minusBtn = countainer.appendChild(creatMinusButton);
  minusBtn.className = "minus-btn m-8";
  minusBtn.id = product.id + "minus-btn";
  minusBtn.textContent = "-";

  const quantity = countainer.appendChild(creatQuantity);
  quantity.className = "m-8";
  quantity.textContent = product.quantity;
  quantity.id = product.id + "quantity";

  const plusBtn = countainer.appendChild(creatPlusButton);
  plusBtn.className = "plus-btn m-8";
  plusBtn.id = product.id + "plus-btn";
  plusBtn.textContent = "+";
}



// object remover from array function

function objectRemover(index) {
  if (index !== -1) {
    cart.splice(index, 1);
  }
}



// quantity update in product cards

function quantityUpdate(product) {
  const quantity = document.getElementById(product.id + "quantity");
  quantity.textContent = product.quantity;
  localStorage.setItem("cart", JSON.stringify(cart));
}

// mycart shortcut

myCartShortCut();

// product genrator

{
  const container = document.getElementById("product-countainer");

  products.forEach((product) => {
    const creatCards = document.createElement("div");
    const creatLink = document.createElement("a");
    const creatStciker = document.createElement("p");
    const creatImg = document.createElement("img");
    const creatUpperPragraph = document.createElement("p");
    const creatPragraph = document.createElement("p");
    const creatLowerPragraph = document.createElement("p");

    const creatDivCtn = document.createElement("div");
    const creatPrice = document.createElement("p");
    const creatButton = document.createElement("button");

    creatCards.className = "product-cards";
    creatCards.id = product.id + "product-card";

    const link = creatCards.appendChild(creatLink);
    link.className = "product-detial-link";

    const url = new URL("./pages/product-detail.html", window.location.href);
    url.searchParams.set("product", product.id);
    url.searchParams.set("name", product.name);

    link.href = url.href;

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
    divCtn.className = "btn-ctn";
    divCtn.id = product.id + "btn-ctn";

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

// selcted product details pushed into local storage

{
  const productDetailLinks = document.querySelectorAll(".product-detial-link");

  productDetailLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.closest(".product-cards").id;

      const selctedProduct = productSelctor2(
        productId,
        products,
        "product-card",
      );

      localStorage.setItem("selectedProduct", JSON.stringify(selctedProduct));
    });
  });
}

// add to cart button action

{
  const addToCartBtn = document.getElementsByClassName("add-to-cart");
  Array.from(addToCartBtn).forEach((button) => {
    button.addEventListener("click", () => {
      const selctedProduct = productSelctor(button.id, products);
      const index = cart.findIndex((product)=>{
        return product.id === selctedProduct.id;
      })
      selctedProduct.quantity = 1;
      if (index === -1){
        cart.push(selctedProduct);
      };
      localStorage.setItem("cart", JSON.stringify(cart));

      totalItems(cart);
    });
  });
}

// plus and minus button's craetion

{
  const addToCartBtn = document.getElementsByClassName("add-to-cart");
  Array.from(addToCartBtn).forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.id;
      const productButtonCountainer = document.getElementById(id + "btn-ctn");
      const product = productSelctor(id, cart);
      const addButton = document.getElementById(id);
      const countainer = document.getElementById(id + "countainer")

      if (!countainer){
        plusMinesbutton(productButtonCountainer, product);
      }
      else {
        countainer.classList.remove("display-none");
        const quantity = document.getElementById(product.id + "quantity");
        quantity.textContent = product.quantity;
      }
      addButton.classList.add("display-none");
    });
  });
}

// plus and minus button's action

{
  const product = document.getElementById("product-countainer");

  product.addEventListener("click", (event) => {
    const plus = event.target.closest(".plus-btn");
    const minus = event.target.closest(".minus-btn");

    if (plus) {
      const id = plus.id;
      const product = productSelctor2(id, cart, "plus-btn");
      product.quantity += 1;

      quantityUpdate(product);
    }
    if (minus) {
      const id = minus.id;
      const product = productSelctor2(id, cart, "minus-btn");
      product.quantity -= 1;

      quantityUpdate(product);

      if (product.quantity === 0) {
        const countainer = document.getElementById(product.id + "countainer");
        countainer.classList.add("display-none");

        const addToCartBtn = document.getElementById(product.id);
        addToCartBtn.classList.remove("display-none");

        const index = cart.findIndex((selctedProduct) => {
          return selctedProduct.id === product.id;
        });

        objectRemover(index);
        localStorage.setItem("cart", JSON.stringify(cart));
        console.log(cart);

        totalItems(cart);
      }
    }
  });
}

// total item's count

totalItems(cart)

// filter action

{
  const filters = document.getElementById("filter-bar");
  filters.addEventListener("click", (event) =>{
    const filter = event.target.closest(".filter");
    if (!filter) return;

    filterProduct(products , filter);

    const wasActive = document.querySelector(".active-filter");
    wasActive.classList.remove("active-filter");
    filter.classList.add("active-filter")
  });
}

// search action

{
  const searchBtn = document.getElementById("search-btn");
  const search = document.getElementById("search");
  let count = 0;
  searchBtn.addEventListener("click",()=>{
    if (count%2 === 0){
      const searchValue = search.value;
      const result = productSearcher(products , searchValue);
      
      searchResult(products)
      searchBtn.id = "search-cancel"

      console.log(result)
    };
    if (count%2 === 1){
      searchCancel(products)
      searchBtn.id = "search-btn"
      search.value = ""
    };
    count ++;
  });
}
