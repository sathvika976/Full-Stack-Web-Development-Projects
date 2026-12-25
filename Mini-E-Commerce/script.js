
// Product data using JavaScript objects
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "⌚"
    },
    {
        id: 3,
        name: "Laptop",
        price: 45999,
        image: "💻"
    },
    {
        id: 4,
        name: "Mobile Phone",
        price: 15999,
        image: "📱"
    },
    {
        id: 5,
        name: "Camera",
        price: 12999,
        image: "📷"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 1999,
        image: "🔊"
    }
];

// Shopping cart array
let cart = [];

// Get HTML elements
const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalPrice =
    document.getElementById("totalPrice");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const checkoutDetails =
    document.getElementById("checkoutDetails");

const checkoutTotal =
    document.getElementById("checkoutTotal");


// Display Products Dynamically
function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.image;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price.toLocaleString("en-IN");

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(image, name, price, button);

        productContainer.appendChild(card);

    });

}


// Add Product to Cart
function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// Update Shopping Cart
function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyMessage);

    }

    cart.forEach(item => {

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "-";

        decrease.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const increase = document.createElement("button");
        increase.textContent = "+";

        increase.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-btn";

        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        controls.append(decrease, quantity, increase, remove);

        div.append(name, controls);

        cartItems.appendChild(div);

    });

    // Calculate total quantity
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    // Calculate total price
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    totalPrice.textContent =
        "₹" + total.toLocaleString("en-IN");

    checkoutBtn.disabled = cart.length === 0;

}


// Change Quantity
function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

    } else {

        updateCart();

    }

}


// Remove Product
function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();

}


// Open Checkout Modal
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) return;

    checkoutDetails.innerHTML = "";

    cart.forEach(item => {

        const row = document.createElement("p");

        row.textContent =
            item.name + " × " + item.quantity +
            " = ₹" +
            (item.price * item.quantity).toLocaleString("en-IN");

        checkoutDetails.appendChild(row);

    });

    checkoutTotal.textContent = "Total: " + totalPrice.textContent;

    checkoutModal.style.display = "flex";

});


// Close Modal
document.getElementById("closeModal").addEventListener(
    "click",
    function() {
        checkoutModal.style.display = "none";
    }
);


// Close Modal when clicking outside
checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {
        checkoutModal.style.display = "none";
    }

});


// Confirm Order (Demo only)
document.getElementById("confirmBtn").addEventListener(
    "click",
    function() {

        alert("Your demo order has been placed successfully!");

        cart = [];

        updateCart();

        checkoutModal.style.display = "none";

    }
);


// Start Application
displayProducts();
updateCart();
