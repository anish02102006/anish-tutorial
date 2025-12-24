const Contact = require('../models/Contact');

const createContact = async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;
    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      data: contact,
      message: 'Message received. Thank you for contacting us!',
    });
  } catch (error) {
    return next(error);
  }
};

const getContacts = async (req, res, next) => {
  try {
    const submissions = await Contact.find().sort({ createdAt: -1 });
    return res.json({ success: true, data: submissions });
  } catch (error) {
    return next(error);
  }
};

module.exports = { createContact, getContacts };

