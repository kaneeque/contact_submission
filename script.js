const form = document.getElementById("contactForm");

const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const number = document.getElementById("number");

const thankYouMessage = document.getElementById("thankYouMessage");
const submissionError = document.getElementById("submissionError");
const submitBtn = document.getElementById("submitBtn");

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

    const contact = {
        firstName: fname.value.trim(),
        lastName: lname.value.trim(),
        email: email.value.trim(),
        phone: number.value.trim()
    };

    submissionError.textContent = "";
    submitBtn.disabled = true;

    try {
        const response = await fetch("http://localhost:3000/api/contacts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contact)
        });

        const result = await response.json();
// Push sample form submission data to Google Tag Manager dataLayer

    


        if (!response.ok) {
            throw new Error(result.message || "Unable to submit your details.");
        }
window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
        event: "test_data",

        form_data: {
            name: "John Doe",
            email: "john@example.com",
            phone: "9876543210",
            subject: "General Inquiry",
            message: "This is a sample contact form submission."
        }
    });

    console.log("Data pushed successfully:", window.dataLayer);

        form.reset();

        thankYouMessage.hidden = false;


        setTimeout(function () {
            thankYouMessage.hidden = true;
        }, 3000);

    } catch (error) {
        submissionError.textContent = error.message;

    } finally {
        submitBtn.disabled = false;
    }
});
