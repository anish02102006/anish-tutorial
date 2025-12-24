"use strict";

const express = require("express");
const Contact = require("../models/contact");
const { validateContact } = require("../validators/contact");

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { value, error } = validateContact(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        details: error.details.map((item) => item.message),
      });
    }

    const saved = await Contact.create(value);
    return res.status(201).json({
      success: true,
      message: "Message received",
      data: { id: saved.id },
    });
  } catch (err) {
    return next(err);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, data: contacts });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;


