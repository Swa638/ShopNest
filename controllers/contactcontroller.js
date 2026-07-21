const Contact = require("../models/Contact");

// Save Contact Message
const addContact = async (req, res) => {

    try {

        const contact = await Contact.create(req.body);

        res.status(201).json({
            message: "Message Sent Successfully",
            contact
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get All Messages (Admin)
const getContacts = async (req, res) => {

    try {

        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json(contacts);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    addContact,
    getContacts
};