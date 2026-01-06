//product script
// PRODUCT ADD TO CART FUNCTIONALITY
document.querySelectorAll('.product-btn').forEach(button => {
  button.addEventListener('click', function () {
    if (localStorage.getItem("isLoggedIn") !== "true") {
      openLoginForm(); // You must define this elsewhere
    } else {
      const name = this.getAttribute('data-name');
      const price = parseFloat(this.getAttribute('data-price'));
      const image = this.getAttribute('data-image');
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const existingItem = cart.find(item => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ name, price, image, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(name + " added to cart!");
      const cartDetails = document.getElementById('cart-details');
      if (cartDetails) {
        cartDetails.innerHTML = `
          <div>
            <strong>${name}</strong><br>
            Rs.${price}
          </div>
          <button onclick="window.location.href='cart.html'">Go to Cart</button>        `;
        const miniCart = document.getElementById('mini-cart');
        miniCart.style.display = 'flex';
      }
    }
  });
});

// DRAGGABLE MINI CART FUNCTIONALITY
const miniCart = document.getElementById('mini-cart');
if (miniCart) {
  let isDragging = false, offsetX = 0, offsetY = 0;
  miniCart.addEventListener('mousedown', function(e) {
    isDragging = true;
    offsetX = e.clientX - miniCart.offsetLeft;
    offsetY = e.clientY - miniCart.offsetTop;
    miniCart.classList.add('dragging');
  });
  document.addEventListener('mousemove', function(e) {
    if (isDragging) {
      miniCart.style.left = `${e.clientX - offsetX}px`;
      miniCart.style.top = `${e.clientY - offsetY}px`;
    }
  });
  document.addEventListener('mouseup', function() {
    isDragging = false;
    miniCart.classList.remove('dragging');
  });
}
// HERO TEXT ROTATION
const heroHeading = document.querySelector('.hero-content h2');
if (heroHeading) {
  const quotes = [
    "Explore the Best Anime Products!",
    "Limited Edition Hoodies Available!",
    "Get Ready with Naruto & One Piece Merch!",
    "Collectibles Every Otaku Dreams Of!",
    "Exclusive Deals – Only on OtakuMart!"
  ];
  const colors = ["#ffffff", "#ffd700", "#ff69b4", "#00ffff", "#7fff00"];
  let currentQuote = 0;
  setInterval(() => {
    currentQuote = (currentQuote + 1) % quotes.length;
    heroHeading.style.opacity = 0;
    setTimeout(() => {
      heroHeading.innerText = quotes[currentQuote];
      heroHeading.style.color = colors[currentQuote % colors.length];
      heroHeading.style.opacity = 1;
    }, 500);
  }, 4000);
}
// PAYMENT FORM VALIDATION
const paymentForm = document.querySelector('.payment-form');
if (paymentForm) {
  const upiMethod = document.getElementById('upi-method');
  const cardMethod = document.getElementById('card-method');
  const bankMethod = document.getElementById('bank-method');
  const upiId = document.getElementById('upi-id');
  const cardNumber = document.getElementById('card-number');
  const cardName = document.getElementById('card-name');
  const expiryDate = document.getElementById('expiry-date');
  const cvv = document.getElementById('cvv');
  const bankSelect = document.getElementById('bank');
  function updateFields() {
    upiId.required = upiMethod.checked;
    cardNumber.required = cardName.required = expiryDate.required = cvv.required = cardMethod.checked;
    bankSelect.required = bankMethod.checked;
  }
  // Update on load and on change
  updateFields();
  [upiMethod, cardMethod, bankMethod].forEach(el => el.addEventListener('change', updateFields));
  paymentForm.addEventListener('submit', function(event) {
    event.preventDefault();
    if (upiMethod.checked) {
      const upiPattern = /^[\w.-]+@[\w.-]+$/;
      if (!upiPattern.test(upiId.value)) {
        alert("❌ Enter a valid UPI ID (e.g., name@ibl).");
        return;
      }
    }
    if (cardMethod.checked) {
      const cardNumPattern = /^\d{16}$/;
      const namePattern = /^[A-Za-z\s]+$/;
      const expiryPattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
      const cvvPattern = /^\d{3}$/;
      if (!cardNumPattern.test(cardNumber.value)) {
        alert("❌ Card number must be exactly 16 digits.");
        return;
      }
      if (!namePattern.test(cardName.value)) {
        alert("❌ Name on card must contain only letters and spaces.");
        return;
      }
      if (!expiryPattern.test(expiryDate.value)) {
        alert("❌ Expiry date must be in MM/YY format.");
        return;
      }
      if (!cvvPattern.test(cvv.value)) {
        alert("❌ CVV must be exactly 3 digits.");
        return;
      }
    }
    if (bankMethod.checked && (!bankSelect.value || bankSelect.selectedIndex === 0)) {
      alert("❌ Please select a bank for net banking.");
      return;
    }
    // If everything is valid
    alert('🎉 Payment Successful! Thank you for shopping with OtakuMart!');
    paymentForm.reset();  // Optionally reset the form after success
    updateFields(); // Reset required fields based on default (UPI)
  });
}
//cart script
// Contact Form Submission Alert
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission to server
  console.log("Form submitted");  // Check if this is logged in the console
    alert('✅ Thank you for contacting OtakuMart! We will respond shortly.');
  });
}
//index script
    // 🔐 LOGIN CHECK (applies to all pages except index.html)
if (localStorage.getItem("isLoggedIn") !== "true") {
  const currentPage = window.location.pathname;
  if (!currentPage.includes("index.html") && !currentPage.endsWith("/")) {
    window.location.href = "index.html";
  }
}
// 🛒 CART FUNCTIONALITY — Only if you're on cart.html
if (window.location.pathname.includes("cart.html")) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const container = document.getElementById('cart-container');
  const totalElement = document.getElementById('cart-total');
  function renderCart() {
    container.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
      container.innerHTML = '<p class="empty-msg">Your cart is empty 🛍️</p>';
      totalElement.innerHTML = '';
      return;
    }
    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>Rs.${item.price} × ${item.quantity}</p>
          <div class="qty-buttons">
            <button onclick="decreaseQty(${index})">➖</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQty(${index})">➕</button>
          </div>
        </div>
        <div class="cart-actions">
          <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        </div>
      `;
      container.appendChild(cartItem);
    });
    totalElement.innerHTML = `<strong>Total: Rs.${total.toFixed(2)}</strong>`;
  }
  window.increaseQty = function(index) {
    cart[index].quantity += 1;
    saveCart();
  };
  window.decreaseQty = function(index) {
    if (cart[index].quantity > 1) {
      cart[index].quantity -= 1;
    } else {
      cart.splice(index, 1);
    }
    saveCart();
  };
  window.removeItem = function(index) {
    cart.splice(index, 1);
    saveCart();
  };
  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  }
  renderCart();
}
// Product "Add to Cart" functionality
document.querySelectorAll('.product-btn').forEach(button => {
  button.addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = parseFloat(this.getAttribute('data-price'));
    const image = this.getAttribute('data-image');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    // Display a popup message
    document.getElementById('popup-message').textContent = `${name} added to cart!`;
    document.getElementById('popup').style.display = 'flex';
  });
});
// Popup handling
document.getElementById('continue-btn').addEventListener('click', function () {
  document.getElementById('popup').style.display = 'none';
});
document.getElementById('go-to-cart-btn').addEventListener('click', function () {
  document.getElementById('popup').style.display = 'none';
  window.location.href = 'cart.html';
});
// 📝 Login/Signup form switching logic
let isLogin = true;
function openLoginForm() {
  document.getElementById('loginForm').style.display = 'block';
}
function closeLoginForm() {
  document.getElementById('loginForm').style.display = 'none';
}
function switchForm() {
  isLogin = !isLogin;
  if (isLogin) {
    document.getElementById('formTitle').innerText = "Login";
    document.getElementById('extraField').style.display = "none";
    document.querySelector('.switch').innerText = "Don't have an account? Sign up here";
  } else {
    document.getElementById('formTitle').innerText = "Signup";
    document.getElementById('extraField').style.display = "block";
    document.querySelector('.switch').innerText = "Already have an account? Login here";
  }
}
function submitForm() {
  let user = document.getElementById('username').value;
  let pass = document.getElementById('password').value;
  let email = document.getElementById('email').value;
  if (isLogin) {
    if (user === '' || pass === '') {
      alert("Please fill all fields!");
    } else {
      alert("Login Successful!");
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "cart.html";  // Redirect after login
    }
  } else {
    if (user === '' || pass === '' || email === '') {
      alert("Please fill all fields!");
    } else if (!email.includes('@')) {  // Check if email contains '@'
      alert("Please enter a valid email address!");
    } else {
      alert("Signup Successful!");
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "cart.html";  // Redirect after signup
    }
  }
}