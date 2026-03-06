const express = require("express");
const validator = require("validator");

const router = express.Router();

const { sendDemoMail } = require("../utils/mailer");

router.post("/request-demo", async (req, res) => {

    let { name, email, phone, message } = req.body;

    name = name?.trim();
    email = email?.trim();
    phone = phone?.trim();
    message = message?.trim();

    // NAME VALIDATION
    if (!name || name.length < 2)
        return res.status(400).json({ error: "Invalid name" });

    // EMAIL VALIDATION
    if (!validator.isEmail(email))
        return res.status(400).json({ error: "Invalid email address" });

    // PHONE VALIDATION
    if (!validator.isNumeric(phone) || phone.length < 7)
        return res.status(400).json({ error: "Invalid phone number" });

    // MESSAGE VALIDATION
    if (!message || message.length < 5)
        return res.status(400).json({ error: "Invalid message" });

    try {

        await sendDemoMail({ name, email, phone, message });

        res.json({ success: true });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: "Email sending failed"
        });

    }

});

module.exports = router;