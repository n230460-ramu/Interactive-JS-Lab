
let cart = [];
let selectedCategory = "all";
new Typewriter("#welcome-text", {
    strings: [
        "Your campus, your cravings!",
        "Fresh food, happy students!",
        "Order your favourites today!"
    ],
    autoStart: true,
    loop: true,
    delay: 55,
    deleteSpeed: 30
});


particlesJS("particles-js", {
    particles: {
        number: { value: 35 },
        color: { value: "#451bdf" },
        shape: { type: "circle" },
        opacity: { value: 0.45 },
        size: { value: 5, random: true },
        line_linked: {
            enable: true,
            distance: 130,
            color: "#5b2ed8",
            opacity: 0.25,
            width: 1
        },
        move: {
            enable: true,
            speed: 1.5
        }
    },
    interactivity: {
        events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" }
        },
        modes: {
            grab: {
                distance: 130,
                line_linked: { opacity: 0.5 }
            },
            push: { particles_nb: 3 }
        }
    }
});

VanillaTilt.init(
    document.querySelectorAll("[data-tilt]"),
    {
        max: 7,
        speed: 400,
        glare: true,
        "max-glare": 0.15
    }
);
gsap.from(".header-content h1", {
    y: -25,
    opacity: 0,
    duration: 1
});

gsap.from(".food-card", {
    y: 20,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    delay: 0.3
});

AOS.init({
    duration: 700,
    once: true,
    offset: 60
});

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(
            item => item.name === name
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
    });

});


function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
    }

    cart.forEach((item, index) => {

        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("div");

        details.innerHTML = `
            <h4>${item.name}</h4>
            <p>Price: ₹${item.price}</p>
            <p>Subtotal: ₹${item.price * item.quantity}</p>
        `;

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-btn";
        remove.addEventListener("click", () => {
            removeItem(index);
        });

        controls.append(minus, quantity, plus, remove);
        row.append(details, controls);

        cartItems.appendChild(row);
    });

    calculateBill();

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").textContent =
        totalQuantity + (totalQuantity === 1 ? " item" : " items");
}

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

function calculateBill() {

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const gst = subtotal * 0.05;

    const discount = subtotal * 0.10;

    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);
}
document.getElementById("searchInput").addEventListener(
    "input",
    filterFood
);

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterFood();
    });

});


function filterFood() {

    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    const cards = document.querySelectorAll(".food-card");

    let visibleCount = 0;

    cards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        const category = card.dataset.category;

        const matchesName = name.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesName && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").hidden =
        visibleCount !== 0;
}

document.getElementById("placeOrder").addEventListener(
    "click",
    function () {

        if (cart.length === 0) {
            alert("Your cart is empty. Please add food items first.");
            return;
        }

        const confirmed = confirm(
            "Are you sure you want to place this order?"
        );

        if (!confirmed) {
            return;
        }

        const customerName = prompt("Please enter your name:");

        if (
            customerName === null ||
            customerName.trim() === ""
        ) {
            alert("Please enter a valid name.");
            return;
        }

        const amount =
            document.getElementById("finalTotal").textContent;

        document.getElementById("orderMessage").textContent =
            "Thank you, " + customerName +
            "! Your order has been placed. Total: ₹" + amount;

        alert("Order placed successfully! Thank you for ordering.");

        cart = [];

        updateCart();
    }
);
updateCart();
