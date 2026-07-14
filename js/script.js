// ===== CART ARRAY =====

let cart =
JSON.parse(localStorage.getItem("cart")) || [];



// ===== ADD TO CART FUNCTION =====

function addToCart(name, price, image) {

  // PRODUCT OBJECT

  let product = {

    name: name,

    price: price,

    image: image
  };

  // ADD PRODUCT IN CART

  cart.push(product);

  // SAVE IN LOCAL STORAGE

  localStorage.setItem(

    "cart",

    JSON.stringify(cart)

  );

  // UPDATE COUNTER

  updateCartCount();

  // ALERT MESSAGE

  alert("Product Added To Cart!");
}



// ===== DISPLAY CART ITEMS =====

function displayCart() {

  // GET CART DIV

  let cartItems =
  document.getElementById("cart-items");

  // IF CART PAGE NOT FOUND

  if (!cartItems) return;

  // TOTAL PRICE

  let total = 0;

  // EMPTY BEFORE DISPLAY

  cartItems.innerHTML = "";



  // LOOP THROUGH CART

  cart.forEach((item, index) => {

    total += item.price;

    cartItems.innerHTML += `

      <div class="cart-item">

        <!-- PRODUCT IMAGE -->

        <img src="${item.image}">

        <!-- PRODUCT INFO -->

        <div>

          <h3>${item.name}</h3>

          <p>₹${item.price}</p>

        </div>

        <!-- REMOVE BUTTON -->

        <button

        class="remove-btn"

        onclick="removeItem(${index})">

          Remove

        </button>

      </div>
    `;
  });

  // SHOW TOTAL

  let totalElement =
  document.getElementById("cart-total");

  if (totalElement) {

    totalElement.innerText =
    "Total: ₹" + total;
  }
}



// ===== REMOVE ITEM =====

function removeItem(index) {

  // REMOVE PRODUCT

  cart.splice(index, 1);

  // UPDATE STORAGE

  localStorage.setItem(

    "cart",

    JSON.stringify(cart)

  );

  // REFRESH CART

  displayCart();

  // UPDATE COUNTER

  updateCartCount();
}



// ===== CART COUNTER =====

function updateCartCount() {

  let count =
  document.getElementById("cart-count");

  if (count) {

    count.innerText = cart.length;
  }
}



// ===== SEARCH PRODUCTS =====

function searchProducts() {

  let input =
  document.getElementById("searchInput");

  // IF SEARCH BAR NOT FOUND

  if (!input) return;

  let filter =
  input.value.toLowerCase();

  let products =
  document.querySelectorAll(".product-item");



  products.forEach((product) => {

    let name =
    product.querySelector("h3")
    .innerText
    .toLowerCase();

    if (name.includes(filter)) {

      product.style.display = "block";
    }

    else {

      product.style.display = "none";
    }
  });
}



// ===== CHECKOUT FUNCTION =====

function placeOrder() {

  // ALERT

  alert("Order Placed Successfully!");

  // EMPTY CART

  localStorage.removeItem("cart");

  // REDIRECT

  window.location.href = "index.html";
}



// ===== PAGE LOAD =====

displayCart();

updateCartCount();