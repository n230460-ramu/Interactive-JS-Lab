const canteenName = "Campus Canteen";
const gstRate = 5;

let cartItems = [];

var oldMessage = "Welcome to the canteen";

console.log(canteenName);
console.log(gstRate);
console.log(oldMessage);


function exploreScope() {

    let result = "";
    result += "Global variable: " + canteenName + "\n";


    function showFunctionScope() {
        let billAmount = 500;
        result += "Function scope: " + billAmount + "\n";
    }

    showFunctionScope();

    
    if (true) {
        let discount = 50;
        const tax = 5;

        result += "Block scope discount: " + discount + "\n";
        result += "Block scope tax: " + tax + "\n";
    }

    
    function cartScope() {
        let total = 300;

        function displayTotal() {
            result += "Lexical scope total: " + total;
        }

        displayTotal();
    }

    cartScope();

    document.getElementById("scopeResult").innerText = result;
    console.log(result);
}

function calculateTotal(price, quantity) {
    return price * quantity;
}

function showDeclaration() {
    let total = calculateTotal(100, 2);
    document.getElementById("functionResult").innerText =
        "Function Declaration: " + total;
}


const calculateGST = function(amount) {
    return amount * 0.05;
};

function showExpression() {
    let gst = calculateGST(500);
    document.getElementById("functionResult").innerText =
        "Function Expression - GST: ₹" + gst;
}


const calculateDiscount = (amount) => amount * 0.10;

function showArrow() {
    let discount = calculateDiscount(500);
    document.getElementById("functionResult").innerText =
        "Arrow Function - Discount: ₹" + discount;
}


function showAnonymous() {
    let message = function() {
        return "Anonymous function executed";
    };

    document.getElementById("functionResult").innerText = message();
}


function showIIFE() {
    (function() {
        document.getElementById("functionResult").innerText =
            "IIFE executed immediately";
    })();
}
function welcomeMessage() {
    console.log("Welcome to " + canteenName);
}

welcomeMessage();



const mouseButton = document.getElementById("mouseButton");
const mouseResult = document.getElementById("mouseResult");

mouseButton.addEventListener("click", function() {
    mouseResult.innerText = "Mouse click event occurred";
});

mouseButton.addEventListener("dblclick", function() {
    mouseResult.innerText = "Double click event occurred";
});

mouseButton.addEventListener("mouseover", function() {
    mouseResult.innerText = "Mouse pointer entered";
});

mouseButton.addEventListener("mouseout", function() {
    mouseResult.innerText = "Mouse pointer left";
});

mouseButton.addEventListener("mousedown", function() {
    mouseResult.innerText = "Mouse button pressed";
});

mouseButton.addEventListener("mouseup", function() {
    mouseResult.innerText = "Mouse button released";
});

mouseButton.addEventListener("mousemove", function() {
    console.log("Mouse is moving");
});


const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event) {
    document.getElementById("keyResult").innerText =
        "Key pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function(event) {
    console.log("Key released: " + event.key);
});


const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function() {
    demoName.style.backgroundColor = "#ffffcc";
});

demoName.addEventListener("blur", function() {
    demoName.style.backgroundColor = "white";
});

document.getElementById("demoForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formResult").innerText =
        "Form submitted. Hello " + demoName.value;
});

const searchInput = document.getElementById("searchInput");

function searchFood() {
    let searchValue = searchInput.value.toLowerCase();
    let foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function(card) {
        let foodName = card.getAttribute("data-name");

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", searchFood);
searchInput.addEventListener("keyup", searchFood);


window.addEventListener("load", function() {
    console.log("Page fully loaded");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML document loaded");
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolled");
});



function inlineMessage() {
    document.getElementById("triggerResult").innerText =
        "Inline event handling executed";
}

document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerResult").innerText =
        "DOM event property executed";
};


function showListenerMessage() {
    document.getElementById("triggerResult").innerText =
        "Event listener is working";
}

const listenerButton = document.getElementById("listenerButton");

listenerButton.addEventListener("click", showListenerMessage);


document.getElementById("removeButton").addEventListener("click", function() {
    listenerButton.removeEventListener("click", showListenerMessage);

    document.getElementById("triggerResult").innerText =
        "Event listener removed";
});


document.getElementById("triggerButton").addEventListener("click", function() {
    document.getElementById("domButton").click();
});


document.getElementById("autoAddButton").addEventListener("click", function() {
    document.querySelector(".addBtn").click();
});


document.getElementById("customButton").addEventListener("click", function() {

    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerResult").innerText =
        "Custom Event: Order ID " + event.detail.orderId +
        " - " + event.detail.status;
});



function showAlert() {
    alert("Welcome to Campus Canteen!");
}

function showConfirm() {
    let result = confirm("Do you want to continue?");

    if (result) {
        document.getElementById("popupResult").innerText =
            "You clicked OK";
    } else {
        document.getElementById("popupResult").innerText =
            "You clicked Cancel";
    }
}

function showPrompt() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupResult").innerText =
            "Welcome " + customerName;
    }
}



const addButtons = document.querySelectorAll(".addBtn");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let itemName = button.getAttribute("data-name");
        let itemPrice = Number(button.getAttribute("data-price"));

        let existingItem = cartItems.find(function(item) {
            return item.name === itemName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({
                name: itemName,
                price: itemPrice,
                quantity: 1
            });
        }

        updateCart();

        // dispatchEvent()
        const cartEvent = new Event("itemAdded");
        document.getElementById("cart").dispatchEvent(cartEvent);
    });
});



document.getElementById("cart").addEventListener("itemAdded", function() {
    console.log("Cart updated successfully");
});


function updateCart() {

    const cart = document.getElementById("cart");

    cart.innerHTML = "";

    if (cartItems.length === 0) {
        cart.innerHTML = "<p>Your cart is empty.</p>";
    }

    cartItems.forEach(function(item, index) {

        let itemSubtotal = calculateTotal(item.price, item.quantity);

        let div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <p><b>${item.name}</b></p>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ₹${itemSubtotal}</p>

            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cart.appendChild(div);
    });

    calculateBill();
}



function changeQuantity(index, amount) {

    cartItems[index].quantity += amount;

    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }

    updateCart();
}


function removeItem(index) {
    cartItems.splice(index, 1);
    updateCart();
}



function calculateBill() {

    let subtotal = 0;

    cartItems.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * (gstRate / 100);

    
    let discount = calculateDiscount(subtotal);

    let finalAmount = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("finalTotal").innerText =
        finalAmount.toFixed(2);
}


// Place order
document.getElementById("orderButton").addEventListener("click", function() {

    if (cartItems.length === 0) {
        alert("Please add food items to your cart first.");
        return;
    }

    let confirmation = confirm("Do you want to place this order?");

    if (confirmation) {

        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter a valid name.");
            return;
        }

        let finalAmount = document.getElementById("finalTotal").innerText;

        alert("Order placed successfully!");

        document.getElementById("customerResult").innerText =
            "Thank you " + customerName +
            "! Your order total is ₹" + finalAmount;

        // Notify application using a custom event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: finalAmount
            }
        });

        document.dispatchEvent(orderEvent);

        cartItems = [];
        updateCart();

    } else {
        alert("Order cancelled.");
    }
});


document.addEventListener("orderPlaced", function(event) {
    console.log("Order placed for: " + event.detail.customer);
});


(function() {
    console.log("Campus Canteen Application Initialized");
    welcomeMessage();
})();
