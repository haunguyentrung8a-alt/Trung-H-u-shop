document.addEventListener("DOMContentLoaded", function () {
  const products = [
    {
      id: 1,
      name: "MAMAFIA WOMEN TANKTOP - WHITE",
      price: 550000,
      image: "images/aothun2.jpg",
    },
    {
      id: 2,
      name: "FALL25 SSMA BASIC T-SHIRT ",
      price: 650000,
      image: "images/Aothun.jpg",
    },
    {
      id: 3,
      name: "SSMA COACH ZIP HOODIE - BLACK",
      price: 980000,
      image: "images/aokhoac.jpg",
    },
    {
      id: 4,
      name: "HOLIDAY24 8401 ZIP HOODIE - BROWN",
      price: 1100000,
      image: "images/aokhoac2.jpg",
    },
  ];


  const productList = document.getElementById("product-list");
  const search = document.getElementById("search");
  const cartBtn = document.getElementById("cart-btn");
  const cartModal = document.getElementById("cart-modal");
  const checkoutModal = document.getElementById("checkout-modal");
  const closeButtons = document.querySelectorAll(".close");
  const cartItems = document.getElementById("cart-items");
  const totalText = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");
  const checkoutBtn = document.getElementById("checkout-btn");
  const checkoutForm = document.getElementById("checkout-form");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();

  
 function displayProducts(list) {
    productList.innerHTML = "";
    list.forEach((p) => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()}₫</p>
        <button class="add-btn" data-id="${p.id}">Thêm vào giỏ</button>
      `;
      productList.appendChild(div);
    });

    document.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const id = parseInt(this.getAttribute("data-id"));
        addToCart(id);
      });
    });
  }

  displayProducts(products);


  function addToCart(id) {
    const product = products.find((p) => p.id === id);
    if (product) {
      cart.push(product);
      saveCart();
      updateCartCount();
    }
  }


  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
    updateCartCount();
  }


  function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, i) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.name} - ${item.price.toLocaleString()}₫ 
        <button class="remove-btn" data-index="${i}">🗑️</button>
      `;
      total += item.price;
      cartItems.appendChild(li);
    });
    totalText.textContent = `Tổng cộng: ${total.toLocaleString()}₫`;


    document.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = parseInt(this.getAttribute("data-index"));
        removeFromCart(index);
      });
    });
  }


  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }


  function updateCartCount() {
    cartCount.textContent = cart.length;
  }


  search.addEventListener("input", () => {
    const keyword = search.value.toLowerCase();
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
  });


  cartBtn.addEventListener("click", () => {
    cartModal.style.display = "block";
    updateCart();
  });


  closeButtons.forEach((btn) => {
    btn.onclick = () => {
      cartModal.style.display = "none";
      checkoutModal.style.display = "none";
    };
  });


  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Giỏ hàng đang trống!");
      return;
    }
    cartModal.style.display = "none";
    checkoutModal.style.display = "block";
  });


  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("🎉 Cảm ơn bạn đã đặt hàng! Hàng sẽ được giao sớm nhất.");
    checkoutModal.style.display = "none";
    cart = [];
    saveCart();
    updateCartCount();
  });
});
