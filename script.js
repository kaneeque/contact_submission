const form = document.getElementById("contactForm");

const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const number = document.getElementById("number");

const thankYouMessage = document.getElementById("thankYouMessage");
const submissionError = document.getElementById("submissionError");
const submitBtn = document.getElementById("submitBtn");

const APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxpcKTtFSpU7gTn69jKgBHpIoPAmSiyG5itY51sM2IHrN9zhp6c6LqR3OFptjM4POGJ/exec";

function showError(input, message) {
    const errorElement = document.getElementById(input.id + "Error");

    errorElement.textContent = message;
    input.classList.add("invalid");
}

function clearError(input) {
    const errorElement = document.getElementById(input.id + "Error");

    errorElement.textContent = "";
    input.classList.remove("invalid");
}

function validateFirstName() {
    const value = fname.value.trim();
    const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    if (value === "") {
        showError(fname, "First name is required.");
        return false;
    }

    if (!namePattern.test(value)) {
        showError(fname, "Please enter a valid first name.");
        return false;
    }

    clearError(fname);
    return true;
}

function validateLastName() {
    const value = lname.value.trim();
    const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    if (value === "") {
        showError(lname, "Last name is required.");
        return false;
    }

    if (!namePattern.test(value)) {
        showError(lname, "Please enter a valid last name.");
        return false;
    }

    clearError(lname);
    return true;
}

function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        showError(email, "Email address is required.");
        return false;
    }

    if (!emailPattern.test(value)) {
        showError(email, "Please enter a valid email address.");
        return false;
    }

    clearError(email);
    return true;
}

function validatePhone() {
    const value = number.value.trim();
    const phonePattern = /^[0-9]{10}$/;

    if (value === "") {
        showError(number, "Phone number is required.");
        return false;
    }

    if (!phonePattern.test(value)) {
        showError(number, "Phone number must contain exactly 10 digits.");
        return false;
    }

    clearError(number);
    return true;
}

number.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);

    if (this.classList.contains("invalid")) {
        validatePhone();
    }
});

fname.addEventListener("input", validateFirstName);
lname.addEventListener("input", validateLastName);
email.addEventListener("input", validateEmail);

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const isFormValid =
        validateFirstName() &&
        validateLastName() &&
        validateEmail() &&
        validatePhone();

    if (!isFormValid) {
        return;
    }

    const payload = {
        event: "contact_form_submit",
        form_data: {
            fname: fname.value.trim(),
            lname: lname.value.trim(),
            email: email.value.trim(),
            number: number.value.trim()
        }
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    submissionError.textContent = "";

    try {
        await fetch(APP_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        });

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(payload);

        form.reset();
        thankYouMessage.hidden = false;
        setTimeout(function () {
            thankYouMessage.hidden = true;
        }, 3000);

    } catch (error) {
        submissionError.textContent = "Something went wrong. Please try again.";
        console.error("Submission error:", error);
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit";
});
