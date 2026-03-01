const recommendationsContainer = document.getElementById("recommendationsContainer");

// Sample AI suggestions
const recommendations = [
    { name: "Silk Floral Wedding Saree", fabric: "Silk", img: "../assets/images/silk.jpg" },
    { name: "Bright Cotton Casual Saree", fabric: "Cotton", img: "../assets/images/cotton.jpg" },
    { name: "Silk Bordered Party Saree", fabric: "Silk", img: "../assets/images/silk-border.jpg" }
];

// Display recommendations
recommendations.forEach(rec => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.cursor = "pointer";
    card.onclick = () => {
        alert(`You clicked on ${rec.name}! 😄`);
    };
    card.innerHTML = `
        <img src="${rec.img}">
        <h3>${rec.name}</h3>
        <p>Fabric: ${rec.fabric}</p>
    `;
    recommendationsContainer.appendChild(card);
});