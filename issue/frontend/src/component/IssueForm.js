import React, { useState } from "react";
import axios from 'axios';

function IssueForm() {
    const [form, setForm] = useState({
        title: '',
        issueid: '',
        owner: '',
        createdBy: '',
        status:'',
        effort:'',
        due:'',
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/tickets', form);
            alert("ticket created");
            setForm({ title: '', issueid: '',  createdBy: '',owner: '',status:'',
        effort:'',
        due:'', });
            window.dispatchEvent(new Event('ticketCreated'));
        } catch (error) {
            alert("Error in creating ticket.Please try again ");
            console.error(error);
        }
    };
    return (
        <div className="IssueForm">
            <h2>Issue form</h2>
            <form onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='title'>Title:</label>
                    <input type='text' id='tile' name='title' value={form.title} onChange={handleChange} required />

                    <label htmlFor='issueid'>issueid:</label>
                    <input type='text' id='issueid' name='issueid' value={form.issueid} onChange={handleChange} required />

                    <label htmlFor='status'>status:</label>
                    <select name='status' value={form.status} onChange={handleChange}>
                        <option value="Open">Open</option>
                        <option value="Progress">Progress</option>
                        <option value="Resolved">Resolved</option>
                
                    </select>
                    <label htmlFor='createdBy'>createdBy(Your name):</label>
                    <input type='text' id='createdBy' name='createdBy' value={form.createdBy} onChange={handleChange} required />

                    <label htmlFor='owner'>owner</label>
                    <input type='text' id='owner' name='owner' value={form.owner} onChange={handleChange} required />

                    

                    <label htmlFor='effort'>effort</label>
                    <input type='text' id='effort' name='effort' value={form.effort} onChange={handleChange} required />

                     <label htmlFor='due'>due</label>
                    <input type='text' id='due' name='due' value={form.due} onChange={handleChange} required />




                    <button type='submit' className='submit-btn'>create ticket</button>
                </div>
            </form>
        </div>
    );
}
export default IssueForm;

