
// Get billing toggle
const billingToggle = document.getElementById("billingToggle");

// Get all price elements
const amounts = document.querySelectorAll(".amount");

// Get all billing periods
const periods = document.querySelectorAll(".period");

// Listen for toggle changes
billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    amounts.forEach(function (amount) {

        if (isYearly) {

            amount.textContent = amount.dataset.yearly;

        } else {

            amount.textContent = amount.dataset.monthly;

        }

    });

    // Update billing period text
    periods.forEach(function (period) {

        if (isYearly) {
            period.textContent = "/month (billed yearly)";
        } else {
            period.textContent = "/month";
        }

    });

});

// Button click events
const buttons = document.querySelectorAll(".choose-btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const planName = button.parentElement.querySelector("h2").textContent;

        alert("You selected the " + planName + " plan!");

    });

});
