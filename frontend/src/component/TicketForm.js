import React, { useState } from "react";
import axios from 'axios';
import "./TicketForm.css";


function TicketForm() {
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: '',
        createdBy: ''
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/tickets', form);
            alert("ticket created");
            setForm({ title: '', description: '', priority: '', createdBy: '' });
            window.dispatchEvent(new Event('ticketCreated'));
        } catch (error) {
            alert("Error in creating ticket.Please try again ");
            console.error(error);
        }
    };
    return (
        <div className="TicketForm">
            <h2>Ticket form</h2>
            <form onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='title'>TITLE:</label>
                    <input type='text' id='title' name='title' value={form.title} onChange={handleChange} required />

                    <label htmlFor='description'>Description:</label>
                    <input type='text' id='description' name='description' value={form.description} onChange={handleChange} required />

                    <label htmlFor='priority'>PRIORITY:</label>
                    <select name='priority' value={form.priority} onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <label htmlFor='createdBy'>CREATEDBY(Your name):</label>
                    <input type='text' id='createdBy' name='createdBy' value={form.createdBy} onChange={handleChange} required />

                    <button type='submit' className='submit-btn'>create ticket</button>
                </div>
            </form>
        </div>
    );
}
export default TicketForm;

