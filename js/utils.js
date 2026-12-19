export function myCartShortCut (){
    const link = document.getElementById("cart");
    const url = new URL("./my-cart.html" , window.location.href);
    


    link.href = url.href;
};

export function homePageShortCut (){
    const link = document.getElementById("home-page")
    const url = new URL("./index.html",window.location.href)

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
    
        removeButton.id =  product.id + "remove-btn"
        minusButton.id = product.id + "minus-btn"
        plusButton.id = product.id + "plus-btn"
    
        name.textContent = product.name
        removeButton.textContent = "remove"
        minusButton.textContent = "-"
        plusButton.textContent = "+"
        count.textContent = product.quantity
        price.textContent = `$${product.price}`
        totalPriceElement.textContent = `$${totalPrice(cart)}`
    });
};