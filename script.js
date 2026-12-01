/* ==============================
   CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    contactStatus.textContent =
        `Thank you, ${name}! Your message has been received.`;

    contactForm.reset();
});


/* ==============================
   STAR RATING
================================= */

const stars = document.querySelectorAll("#ratingStars span");
const ratingText = document.getElementById("ratingText");

let selectedRating = 0;

const ratingMessages = [
    "Poor Experience",
    "Needs Improvement",
    "Average Experience",
    "Good Experience",
    "Excellent Experience!"
];

stars.forEach(function (star) {

    star.addEventListener("click", function () {

        selectedRating = Number(star.dataset.rating);

        stars.forEach(function (item) {
            const value = Number(item.dataset.rating);

            item.classList.toggle(
                "selected",
                value <= selectedRating
            );
        });

        ratingText.textContent =
            ratingMessages[selectedRating - 1];
    });

});


/* ==============================
   FEEDBACK FORM
================================= */

const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");

feedbackForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const feedbackName =
        document.getElementById("feedbackName").value.trim();

    const feedbackMessage =
        document.getElementById("feedbackMessage").value.trim();

    if (selectedRating === 0) {
        feedbackStatus.textContent =
            "Please select a star rating first.";
        return;
    }

    feedbackStatus.textContent =
        `Thank you ${feedbackName}! Your ${selectedRating}-star feedback has been submitted.`;

    feedbackForm.reset();

    stars.forEach(function (star) {
        star.classList.remove("selected");
    });

    selectedRating = 0;
    ratingText.textContent = "Rate Your Experience";

});