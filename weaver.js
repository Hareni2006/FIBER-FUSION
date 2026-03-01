const container = document.getElementById("ordersContainer");

// Get orders from localStorage
let orders = JSON.parse(localStorage.getItem("loomlinkOrders")) || [];

if (orders.length === 0) {
    container.innerHTML = "<h3>No orders available</h3>";
}

/* CREATE ORDER CARDS */
orders.forEach((order, index) => {

    if (!order.status) {
        order.status = "Pending";
    }

    // Calculate price based on fabric and pattern
    let price = 1000; // base
    if (order.fabric === "silk") price += 500;
    if (order.pattern === "cotton") price += 200;
    if (order.pattern === "silk") price += 300;
    order.price = price;

    const card = document.createElement("div");
    card.className = "order-card";

    card.innerHTML = `
        <div class="preview">
            <div style="height:70px; background:${order.bodyColor}; border-radius:4px; margin-bottom:4px;"></div>
            <div style="height:20px; background:${order.borderColor}; border-radius:4px;"></div>
        </div>

        <p><b>Fabric:</b> ${order.fabric}</p>
        <p><b>Pattern:</b> ${order.pattern}</p>
        <p><b>Price:</b> ₹${order.price}</p>
        <p><b>Status:</b> <span id="status-${index}">${order.status}</span></p>

        <button class="btn" onclick="startWeaving(${index})">Start Weaving</button>
        <button class="btn" onclick="completeOrder(${index})" style="margin-top:8px;background:#28a745;">Mark Completed</button>
        <div id="progress-${index}" style="margin-top:10px;"></div>
    `;

    container.appendChild(card);

    showProgress(index);
});

/* START WEAVING */
function startWeaving(i) {
    orders[i].status = "Weaving Started";
    saveOrders();
    document.getElementById(`status-${i}`).innerText = "Weaving Started";
    showProgress(i);
}

/* COMPLETE ORDER */
function completeOrder(i) {
    orders[i].status = "Completed";
    saveOrders();
    document.getElementById(`status-${i}`).innerText = "Completed";
    showProgress(i);
}

/* SHOW PROGRESS IMAGE */
function showProgress(i) {
    const progressDiv = document.getElementById(`progress-${i}`);
    if (orders[i].status === "Weaving Started") {
        progressDiv.innerHTML = `
            <img src="../assets/images/weaving-progress.jpg" style="width:100%;border-radius:6px;margin-top:8px;">
        `;
    } else if (orders[i].status === "Completed") {
        progressDiv.innerHTML = "<p style='color:green;font-weight:bold;'>✔ Saree Completed</p>";
    } else {
        progressDiv.innerHTML = "";
    }
}

/* SAVE ORDERS */
function saveOrders() {
    localStorage.setItem("loomlinkOrders", JSON.stringify(orders));
}