const order = JSON.parse(localStorage.getItem("loomlinkOrder"));

const miniBody = document.getElementById("miniBody");
const miniBorder = document.getElementById("miniBorder");

miniBody.style.background = order.bodyColor;
miniBorder.style.background = order.borderColor;

document.getElementById("fabric").innerText = order.fabric;
document.getElementById("pattern").innerText = order.pattern;

/* PRICE LOGIC */

let fabricCost = 0;
let patternCost = 0;
let labour = 1200;

/* fabric price */
if(order.fabric === "cotton"){
    fabricCost = 2500;
}else{
    fabricCost = 6000;
}

/* pattern price */
if(order.pattern === "cotton"){
    patternCost = 400;
}
else if(order.pattern === "silk"){
    patternCost = 800;
}
else{
    patternCost = 0;
}

const total = fabricCost + patternCost + labour;

document.getElementById("fabricCost").innerText = fabricCost;
document.getElementById("patternCost").innerText = patternCost;
document.getElementById("labour").innerText = labour;
document.getElementById("total").innerText = total;

function confirmOrder(){

    // save order history
    let orders =
        JSON.parse(localStorage.getItem("loomlinkOrders")) || [];

    orders.push(order);

    localStorage.setItem(
        "loomlinkOrders",
        JSON.stringify(orders)
    );

    // show success message
    document.getElementById("successMsg").innerText =
        "✅ Order placed successfully! Weaver will start weaving soon.";

    // optional redirect after 3 seconds
    setTimeout(()=>{
        window.location.href="dashboard.html";
    },3000);
}