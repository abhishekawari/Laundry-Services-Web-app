// Laundry Services Web App

// Available Services
const services = [
    { id: 1, name: "Washing", price: 100 },
    { id: 2, name: "Dry Cleaning", price: 200 },
    { id: 3, name: "Ironing", price: 50 },
    { id: 4, name: "Steam Press", price: 80 },
    { id: 5, name: "Stain Removal", price: 120 },
    { id: 6, name: "Express Laundry", price: 250 }
];

// Cart
let cart = [];

// Display Services
function displayServices() {
    const serviceList = document.getElementById("service-list");

    if (!serviceList) return;

    serviceList.innerHTML = "";

    services.forEach(service => {
        serviceList.innerHTML += `
            <div class="service-card">
                <h3>${service.name}</h3>
                <p>Price: ₹${service.price}</p>
                <button onclick="addToCart(${service.id})">
                    Add Item
                </button>
            </div>
        `;
    });
}

// Add Service to Cart
function addToCart(id) {
    const service = services.find(item => item.id === id);

    if (service) {
        cart.push(service);
        updateCart();
    }
}

// Remove Service from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalAmount = document.getElementById("total-amount");

    if (!cartItems || !totalAmount) return;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    totalAmount.textContent = "₹" + total;
}

// Book Now
function bookNow(event) {
    if (event) event.preventDefault();

    if (cart.length === 0) {
        alert("Please add at least one service!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();

    if (!name || !email || !phone) {
        alert("Please fill all the details!");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    alert(
        "Thank you " + name + "!\n" +
        "Your booking is successful.\n" +
        "Total Amount: ₹" + total
    );

    cart = [];
    updateCart();

    document.getElementById("booking-form").reset();
}

// Newsletter Subscription
function subscribeNewsletter(event) {
    if (event) event.preventDefault();

    const email = document.getElementById("newsletter-email").value.trim();

    if (!email) {
        alert("Please enter your email!");
        return;
    }

    alert("Thank you for subscribing!");
    event.target.reset();
}

// Initialize Website
document.addEventListener("DOMContentLoaded", function () {
    displayServices();
    updateCart();
});