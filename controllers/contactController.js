import Contact from '../models/Contact.js';

// @desc Create a new contact message
// @route POST /api/contact
export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      res.status(400).json({ message: 'Please fill in all fields' });
      return;
    }

    const contact = new Contact({ name, email, message });
    const createdContact = await contact.save();
    
    res.status(201).json({ message: 'Message sent successfully', contact: createdContact });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc Get all contact messages
// @route GET /api/contact
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
