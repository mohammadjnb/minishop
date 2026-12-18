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