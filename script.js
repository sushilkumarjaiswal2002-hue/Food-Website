let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;
  updateCart();
}

function updateCart() {
  let cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

function placeOrder() {
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }

  alert("Order placed successfully!");
  cart = [];
  total = 0;
  updateCart();
}