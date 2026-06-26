let cartCount = 0;


const cartNumber = document.getElementById("cart-count");


const buttons = document.querySelectorAll(".add-cart");


buttons.forEach(button => {


    button.addEventListener("click", function(){


        cartCount++;


        cartNumber.textContent = cartCount;


        alert("Product added to cart");


    });


});

const searchInput = document.getElementById("search");

const products = document.querySelectorAll(".product");


searchInput.addEventListener("keyup", function(){


    let value = searchInput.value.toLowerCase();


    products.forEach(product => {


        let name = product.querySelector("h3").textContent.toLowerCase();


        if(name.includes(value)){

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }


    });


});