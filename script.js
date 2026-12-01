// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// FAQ ACCORDION
const faqBoxes = document.querySelectorAll(".faq-box");

faqBoxes.forEach(box => {

    const question = box.querySelector(".faq-question");
    const answer = box.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const alreadyOpen = box.classList.contains("active");

        faqBoxes.forEach(item => {
            item.classList.remove("active");
            item.querySelector(".faq-answer").style.maxHeight = null;
        });

        if (!alreadyOpen) {
            box.classList.add("active");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }

    });

});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const tripType = document.getElementById("tripType").value;
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = phone.replace(/\D/g, "");

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "#D13D3D";
        return;
    }

    if (phoneDigits.length < 10) {
        formStatus.textContent = "Please enter a valid phone number.";
        formStatus.style.color = "#D13D3D";
        return;
    }

    const subject = `Travel Enquiry - ${name}`;

    const body = `
Name: ${name}
Email: ${email}
Phone: ${phone}
Destination: ${destination || "Not specified"}
Travel Type: ${tripType}

Message:
${message}
`;

    const mailLink =
        "mailto:hello@luxevoyage.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    formStatus.textContent = "Opening your email application...";
    formStatus.style.color = "#287A45";

    window.location.href = mailLink;

    contactForm.reset();

});


// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.style.display =
        window.scrollY > 400 ? "grid" : "none";

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});