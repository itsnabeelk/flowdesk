const express = require("express");
const validator = require("validator");
const router = express.Router();
const { sendContactMail } = require("../utils/mailer");

router.post("/contact", async (req, res) => {

    let { name, email, phone, message } = req.body;

    // Trim inputs
    name = name?.trim();
    email = email?.trim();
    phone = phone?.trim();
    message = message?.trim();

    // NAME VALIDATION
    if (!name || name.length < 2 || !validator.isAlpha(name.replace(/ /g, ""))) {
        return res.status(400).json({ error: "Invalid name" });
    }

    // EMAIL VALIDATION
    if (!email || !validator.isEmail(email)) {
        return res.status(400).json({ error: "Invalid email address" });
    }

    // PHONE VALIDATION (numbers only 7–15 digits)
    if (!phone || !validator.isNumeric(phone) || phone.length < 7 || phone.length > 15) {
        return res.status(400).json({ error: "Invalid phone number" });
    }

    // MESSAGE VALIDATION
    if (!message || message.length < 5 || message.length > 1000) {
        return res.status(400).json({ error: "Invalid message" });
    }

    try {

        await sendContactMail({ name, email, phone, message });

        return res.json({ success: true });

    } catch (err) {

        console.error("Mail error:", err);

        return res.status(500).json({
            error: "Failed to send email"
        });

    }

});

module.exports = router;