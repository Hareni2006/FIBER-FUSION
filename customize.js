const body = document.getElementById("sareeBody");
const border = document.getElementById("sareeBorder");
const patternLayer = document.getElementById("patternLayer");

const bodyColor = document.getElementById("bodyColor");
const borderColor = document.getElementById("borderColor");
const fabric = document.getElementById("fabric");
const pattern = document.getElementById("pattern");

/* BODY COLOR */
bodyColor.addEventListener("input", function(){
    body.style.backgroundColor = this.value;
});

/* BORDER COLOR */
borderColor.addEventListener("input", function(){
    border.style.backgroundColor = this.value;
});

/* FABRIC EFFECT */
fabric.addEventListener("change", function(){
    if(this.value === "cotton"){
        body.style.opacity = "0.9";
    } else {
        body.style.opacity = "1";
    }
});

/* PATTERN SELECTION */
pattern.addEventListener("change", function(){

    if(this.value === "cotton"){
        patternLayer.style.backgroundImage =
        "url('../assets/images/cotton-pattern.jpg')";
    }
    else if(this.value === "silk"){
        patternLayer.style.backgroundImage =
        "url('../assets/images/silk.jpg')";
    }
    else{
        patternLayer.style.backgroundImage = "none";
    }

});

/* ORDER PAGE NAVIGATION */
function goToOrder(){

    const orderData = {
        bodyColor: bodyColor.value,
        borderColor: borderColor.value,
        fabric: fabric.value,
        pattern: pattern.value
    };

    localStorage.setItem(
        "loomlinkOrder",
        JSON.stringify(orderData)
    );

    window.location.href="order.html";
}