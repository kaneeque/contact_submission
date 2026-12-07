const express = require("express");
const cors = require("cors");
const { saveContact } = require("./dataLayer");

const app = express();

app.use(cors());
app.use(express.json());

function validateContact(contact) {
    const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    return (
        contact &&
        typeof contact.firstName === "string" &&
        typeof contact.lastName === "string" &&
        typeof contact.email === "string" &&
        typeof contact.phone === "string" &&
        namePattern.test(contact.firstName.trim()) &&
        namePattern.test(contact.lastName.trim()) &&
        emailPattern.test(contact.email.trim()) &&
        phonePattern.test(contact.phone.trim())
    );
}

app.post("/api/contacts", async (req, res) => {
    const contact = req.body;

    if (!validateContact(contact)) {
        return res.status(400).json({
            message: "Please provide valid contact details."
        });
    }

    try {
        await saveContact({
            firstName: contact.firstName.trim(),
            lastName: contact.lastName.trim(),
            email: contact.email.trim(),
            phone: contact.phone.trim()
        });

        res.status(201).json({
            message: "Contact submitted successfully."
        });
    } catch (error) {
        console.error("Error saving contact:", error.message);

        res.status(500).json({
            message: "Unable to save your details. Please try again."
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
