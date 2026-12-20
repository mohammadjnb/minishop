export function myCartShortCut (){
    const link = document.getElementById("cart");
    const url = new URL("./pages/my-cart.html" , window.location.href);
    


    link.href = url.href;
};
export function myCartShortCut2 (){
    const link = document.getElementById("cart");
    const url = new URL("./my-cart.html" , window.location.href);
    


    link.href = url.href;
};

export function homePageShortCut (){
    const link = document.getElementById("home-page")
    const url = new URL("../index.html",window.location.href)

    link.href = url.href
};

// total price function

export function totalPrice(cart) {
  const total = cart.reduce((sum, selcted) => {
    return (sum = sum + selcted.price * selcted.quantity);
  }, 0);
  return total;
}

export function renderCartCards(cart){
    cart.forEach((product) => {
        const cardCountainer = document.getElementById("product-in-cart");
        const totalPriceElement = document.getElementById("total-price")
        const card = document.createElement("div")
        const name = document.createElement("p")
        const countainer = document.createElement("div")
        const quantityButtons = document.createElement("div")
        const removeButton = document.createElement("button")
        const price = document.createElement("p")
        const minusButton = document.createElement("button")
        const count = document.createElement("P")
        const plusButton = document.createElement("button")
    
        cardCountainer.appendChild(card)
        card.append(name , countainer)
        countainer.append(quantityButtons , removeButton , price)
        quantityButtons.append(minusButton , count , plusButton)
    
        card.className = "cart-card m-8"
        name.className = "m-16"
        countainer.className = "product-cart-countainer m-8"
        quantityButtons.className = "count-countainer m-8"
        removeButton.className = "remove-btn m-8"
        minusButton.className = "minus-btn m-8"
        count.className = "m-8"
        plusButton.className = "plus-btn m-8"
        price.className = "m-16"
        
        card.id = product.id + "card"
        removeButton.id =  product.id + "remove-btn"
        minusButton.id = product.id + "minus-btn"
        plusButton.id = product.id + "plus-btn"
        count.id = product.id +"count"
    
        name.textContent = product.name
        removeButton.textContent = "remove"
        minusButton.textContent = "-"
        plusButton.textContent = "+"
        count.textContent = product.quantity
        price.textContent = `$${product.price}`
        totalPriceElement.textContent = `$${totalPrice(cart)}`
    });
};

// product selector function

export function productSelctor(selctor, a) {
  const selctedProduct = a.find((product) => {
    return product.id == selctor;
  });
  return selctedProduct;
}

export function productSelctor2(selctor, a, x) {
  const selctedProduct = a.find((product) => {
    return product.id + x == selctor;
  });
  return selctedProduct;
}

// object remover from array function

export function objectRemover(index ,cart) {
  if (index !== -1) {
    cart.splice(index, 1);
  }
}

// shopping cart display changer

export function displayChanger(cart){
    const emptyState = document.getElementById("empty-state")
    const productInCart = document.getElementById("product-in-cart")

    if (cart.length === 0){
        emptyState.classList.remove("display-none")
        productInCart.classList.add("display-none")
    };
    if (cart.length !== 0){
        productInCart.classList.remove("display-none")
        emptyState.classList.add("display-none")
    };
};

// total item's in cart function

export function totalItems(cart) {
  const totalItemCount = document.getElementById("wishlist-count");
  totalItemCount.textContent = cart.length;
}

// product filter function

export function filterProduct(products , filter){
  products.forEach((product)=>{
    const productCard = document.getElementById(product.id + "product-card")
    product.visibility = false ;
    productCard.classList.add("display-none")
    if (filter.textContent.toUpperCase() === product.upTitle){
      product.visibility = true ;
    };
    if (filter.textContent === "all"){
      product.visibility = true ;
    }
    if (product.visibility){
      productCard.classList.remove("display-none")
    };
  });
};

// search function

export function productSearcher (products , searchValue){
  const result = products.filter((product) => {
    return product.name.toLowerCase().includes(searchValue.toLowerCase());
  });
  result.forEach((product) =>{
    product.visibility = false ;
  });
  return result ;
};

export function searchResult (products){
  products.forEach((product)=>{
    const productCard = document.getElementById(product.id + "product-card")
    product.visibility = !product.visibility;
    if (!product.visibility){
      productCard.classList.add("display-none")
    }
  });
};

export function searchCancel (products){
  products.forEach((product)=>{
    if (!product.visibility){
      product.visibility = true;
      const productCard = document.getElementById(product.id + "product-card")
      productCard.classList.remove("display-none")
    };
  });
};