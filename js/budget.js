const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const expenseFields = [
    "transport",
    "hotel",
    "food",
    "activities",
    "other"
];

const totalBudget = document.getElementById("totalBudget");
const perPerson = document.getElementById("perPerson");
const perDay = document.getElementById("perDay");
const perPersonDay = document.getElementById("perPersonDay");

const travellerCount = document.getElementById("travellerCount");
const dayCount = document.getElementById("dayCount");

const errorMessage = document.getElementById("errorMessage");
const budgetMessage = document.getElementById("budgetMessage");

function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

calculateBtn.addEventListener("click", function () {

    errorMessage.textContent = "";

    let total = 0;

    for (let field of expenseFields) {

        const input = document.getElementById(field);
        const value = input.value.trim();

        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
            errorMessage.textContent =
                "Please enter valid non-negative amounts in all expense fields.";
            input.focus();
            return;
        }

        total += Number(value);
    }

    const travellers = Number(
        document.getElementById("travellers").value
    );

    const days = Number(
        document.getElementById("days").value
    );

    if (!Number.isInteger(travellers) || travellers < 1 ||
        !Number.isInteger(days) || days < 1) {

        errorMessage.textContent =
            "Please enter at least 1 traveller and 1 travel day.";
        return;
    }

    const personCost = total / travellers;
    const dayCost = total / days;
    const personDayCost = total / (travellers * days);

    totalBudget.textContent = formatCurrency(total);

    perPerson.textContent = formatCurrency(personCost);

    perDay.textContent = formatCurrency(dayCost);

    perPersonDay.textContent = formatCurrency(personDayCost);

    travellerCount.textContent = travellers;
    dayCount.textContent = days;

    budgetMessage.textContent =
        total === 0
        ? "✦ Add your estimated expenses to plan your journey."
        : "✦ Your budget is ready! Travel smart and enjoy every moment.";

});


resetBtn.addEventListener("click", function () {

    expenseFields.forEach(function (field) {
        document.getElementById(field).value = "";
    });

    document.getElementById("travellers").value = 1;
    document.getElementById("days").value = 1;

    totalBudget.textContent = "₹0";
    perPerson.textContent = "₹0";
    perDay.textContent = "₹0";
    perPersonDay.textContent = "₹0";

    travellerCount.textContent = "1";
    dayCount.textContent = "1";

    errorMessage.textContent = "";

    budgetMessage.textContent =
        "✦ Your journey starts with a smart plan.";

});
