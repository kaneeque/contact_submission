// const ExcelJS = require("exceljs");
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "data", "submissions.xlsx");

async function writeContact(contact) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    const workbook = new ExcelJS.Workbook();

    try {
        await fs.access(filePath);
        await workbook.xlsx.readFile(filePath);
    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }

        const worksheet = workbook.addWorksheet("Submissions");

        worksheet.columns = [
            { header: "First Name", key: "firstName", width: 20 },
            { header: "Last Name", key: "lastName", width: 20 },
            { header: "Email", key: "email", width: 30 },
            { header: "Phone", key: "phone", width: 18 },
            { header: "Submission Date", key: "date", width: 18 },
            { header: "Submission Time", key: "time", width: 18 }
        ];
    }

    const worksheet = workbook.getWorksheet("Submissions");

    const now = new Date();

    const date = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata"
    }).format(now);

    const time = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).format(now);

    worksheet.addRow({
        firstName: contact.firstName, lastName: contact.lastName, email: contact.email, phone: contact.phone,
        date, time
    });

    await workbook.xlsx.writeFile(filePath);
}

let saveQueue = Promise.resolve();

function saveContact(contact) {
    const saveOperation = saveQueue.then(() => writeContact(contact));

    saveQueue = saveOperation.catch(() => {});

    return saveOperation;
}

module.exports = { saveContact };
