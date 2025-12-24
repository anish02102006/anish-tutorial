const validateContact = (req, res, next) => {
  const { name, email, phone, message } = req.body || {};
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name is required and should be at least 2 characters.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    errors.push('A valid email is required.');
  }

  if (!message || message.trim().length < 10) {
    errors.push('Message is required and should be at least 10 characters.');
  }

  if (phone && phone.trim() && !/^[0-9]{10,15}$/.test(phone.trim())) {
    errors.push('Phone number should contain 10-15 digits.');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  return next();
};

module.exports = validateContact;

