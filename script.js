
// Select the billing toggle
const billingToggle = document.getElementById("billing-toggle");

// Select all pricing cards
const cards = document.querySelectorAll(".pricing-card");

// Store monthly and yearly prices
const monthlyPrices = [199, 499, 999];
const yearlyPrices = [1990, 4990, 9990];

// Change prices when toggle is clicked
billingToggle.addEventListener("change", function() {

    cards.forEach(function(card, index) {

        const price = card.querySelector("h3");
        const period = price.querySelector("span");

        if (billingToggle.checked) {
            price.firstChild.textContent = "₹" + yearlyPrices[index] + " ";
            period.textContent = "/year";
        } else {
            price.firstChild.textContent = "₹" + monthlyPrices[index] + " ";
            period.textContent = "/month";
        }

    });

});

// Get Started button functionality
cards.forEach(function(card) {

    const button = card.querySelector("button");
    const planName = card.querySelector("h2").textContent;

    button.addEventListener("click", function() {

        const price = card.querySelector("h3").firstChild.textContent.trim();
        const period = card.querySelector("h3 span").textContent;

        alert(
            "You selected " + planName +
            "\nPrice: " + price + period
        );

    });

});
