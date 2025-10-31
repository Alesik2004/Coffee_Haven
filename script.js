// Bootstrap Modal functionality
const modalTrigger = document.getElementById("openModal");
if (modalTrigger) {
  modalTrigger.addEventListener("click", function() {
    const modal = new bootstrap.Modal(document.getElementById("myModal"));
    modal.show();
  });
}

// Bootstrap navbar handles burger menu automatically

// Bootstrap tabs work automatically with data-bs-toggle="tab"

// Filter functionality for coffee beans
const filterButtons = document.querySelectorAll("[data-filter]");
const filterItems = document.querySelectorAll(".filter-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const filterValue = this.getAttribute("data-filter");

    // Update button states
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-outline-primary");
    });
    this.classList.add("active");
    this.classList.remove("btn-outline-primary");
    this.classList.add("btn-primary");

    // Filter items
    filterItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Bootstrap carousel works automatically with data-bs-ride="carousel"

// Bootstrap accordion works automatically with data-bs-toggle="collapse"

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Cart functionality
const cart = {
  items: [],
  total: 0,

  addItem(name, price, size) {
    const existingItem = this.items.find(
      (item) => item.name === name && item.size === size
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({
        name,
        price: parseFloat(price),
        size,
        quantity: 1,
      });
    }

    this.updateTotal();
    this.render();
  },

  removeItem(index) {
    this.items.splice(index, 1);
    this.updateTotal();
    this.render();
  },

  updateQuantity(index, delta) {
    const item = this.items[index];
    item.quantity += delta;

    if (item.quantity <= 0) {
      this.removeItem(index);
    } else {
      this.updateTotal();
      this.render();
    }
  },

  updateTotal() {
    this.total = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },

  render() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (this.items.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
      cartItems.innerHTML = this.items
        .map(
          (item, index) => `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <p>${item.size} - $${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
              <div class="quantity-control">
                <button class="quantity-btn" onclick="cart.updateQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="cart.updateQuantity(${index}, 1)">+</button>
              </div>
              <button class="remove-item" onclick="cart.removeItem(${index})">&times;</button>
            </div>
          </div>
        `
        )
        .join("");
    }

    cartTotal.textContent = `$${this.total.toFixed(2)}`;
  },
};

// Add to cart button click handlers
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", function () {
    const card = this.closest(".product-card");
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent.replace("$", "");
    const size = card.querySelector(".size-select").value;

    cart.addItem(name, price, size);

    // Show success message
    const originalText = this.textContent;
    this.textContent = "Added to Cart!";
    this.disabled = true;

    setTimeout(() => {
      this.textContent = originalText;
      this.disabled = false;
    }, 2000);
  });
});

// Bootstrap form validation
(function() {
  'use strict';
  window.addEventListener('load', function() {
    const forms = document.getElementsByClassName('needs-validation');
    Array.prototype.filter.call(forms, function(form) {
      form.addEventListener('submit', function(event) {
        if (form.checkValidity() === false) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });
  }, false);
})();

// Checkout button click handler
const checkoutBtn = document.querySelector(".checkout-btn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function () {
    if (cart.items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    //show a checkout modal
    alert("Proceeding to checkout...");
  });
}
