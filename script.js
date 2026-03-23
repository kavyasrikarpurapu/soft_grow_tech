function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product Added to Cart");
}

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let list = document.getElementById("cartItems");

  let total = 0;

  cart.forEach((item) => {
    let li = document.createElement("li");

    li.innerText = item.name + " - ₹" + item.price;

    list.appendChild(li);

    total += item.price;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}
