const express = require('express');
const router = express.Router();
const Ticket = require('../model/ticket');

// GET all tickets
router.get('/', async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch tickets" });
    }
});

// POST a new ticket
router.post('/', async (req, res) => {
    try {
        const newTicket = new Ticket(req.body);
        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);
    } catch (error) {
        res.status(500).json({ message: "Failed to create ticket" });
    }
});

// UPDATE ticket status (Handles BOTH PUT and PATCH to be completely safe)
router.all('/:id', async (req, res, next) => {
    if (req.method === 'PUT' || req.method === 'PATCH') {
        try {
            const updated = await Ticket.findByIdAndUpdate(
                req.params.id, 
                { $set: req.body }, 
                { new: true, runValidators: true }
            );
            if (!updated) {
                return res.status(404).json({ message: "Ticket not found" });
            }
            return res.json(updated);
        } catch (error) { 
            return res.status(400).json({ message: error.message }); 
        }
    }
    next();
});

// DELETE a ticket
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Ticket.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: "Ticket not found" });
        }
        res.json({ message: 'Ticket is Deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;