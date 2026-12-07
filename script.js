const form = document.getElementById("contactForm");

const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const number = document.getElementById("number");

const thankYouMessage = document.getElementById("thankYouMessage");
const submissionError = document.getElementById("submissionError");
const submitBtn = document.getElementById("submitBtn");

const APP_SCRIPT_URL = "https://script.google.com/a/macros/elephantintheboardroom.in/s/AKfycbxpcKTtFSpU7gTn69jKgBHpIoPAmSiyG5itY51sM2IHrN9zhp6c6LqR3OFptjM4POGJ/exec";

async function test_data() {

    // Sample form values
    const payload = {
        event: "test_data",

        form_data: {
            fname: fname.value || "John",
            lname: lname.value || "Doe",
            email: email.value || "john@example.com",
            number: number.value || "9876543210"
        }
    };

    // Push to DataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    console.log("DataLayer:", payload);

    // Send the same data to Google Sheets
    try {
        await fetch(APP_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(payload)
        });

        console.log("Request sent to Google Sheets");

    } catch (error) {
        console.error("Submission error:", error);
    }
}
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

window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
        event: "test_data",

        form_data: {
        fname: "John",
        lname: "Doe",
        email: "john@example.com",
        number: "9876543210"
    }
    });

    console.log("Data pushed successfully:", window.dataLayer);

        form.reset();

        thankYouMessage.hidden = false;


        setTimeout(function () {
            thankYouMessage.hidden = true;
        }, 3000);

    } );
