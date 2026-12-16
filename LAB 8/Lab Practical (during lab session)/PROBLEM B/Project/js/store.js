
/* =========================================
   1. SHOPPING CART VARIABLES
========================================= */

let cart = [];

const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");


/* =========================================
   2. ADD TO CART FUNCTION
========================================= */

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName = this.dataset.name;

        const productPrice = Number(this.dataset.price);

        // Add product to cart
        cart.push({

            name: productName,

            price: productPrice

        });

        // Update cart information
        updateCart();

        // Show notification
        showToast(productName);

    });

});


/* =========================================
   3. UPDATE CART FUNCTION
========================================= */

function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item text-center">
                Your cart is empty.
            </li>
        `;

    }

    cart.forEach(function(item) {

        total += item.price;

        const li = document.createElement("li");

        li.className = "list-group-item";

        const name = document.createElement("span");

        name.textContent = item.name;

        const price = document.createElement("strong");

        price.textContent = "RM " + item.price.toFixed(2);

        li.appendChild(name);

        li.appendChild(price);

        cartItems.appendChild(li);

    });

    cartTotal.textContent = total.toFixed(2);

}


/* =========================================
   4. TOAST NOTIFICATION
========================================= */

function showToast(productName) {

    const toastElement = document.getElementById("cartToast");

    const toastMessage = document.getElementById("toastMessage");

    toastMessage.textContent =
        productName + " has been added to your cart!";

    const toast = bootstrap.Toast.getOrCreateInstance(toastElement);

    toast.show();

}


/* =========================================
   5. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        document.getElementById("contactSuccess")
            .classList.remove("d-none");

        contactForm.reset();

    } else {

        contactForm.reportValidity();

    }

});


/* =========================================
   6. MOBILE NAVIGATION
========================================= */

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("menu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            const collapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            collapse.hide();

        }

    });

});
