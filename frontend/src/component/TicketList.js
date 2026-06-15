import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Ticketlist.css';

function TicketList() {
    const [tickets, setTickets] = useState([]);

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/tickets');
            setTickets(response.data);
        } catch (error) {
            console.error(error);
            alert('Error fetching tickets');
        }
    };

    useEffect(() => {
        fetchItems();

        window.addEventListener('ticketCreated', fetchItems);

        return () => {
            window.removeEventListener('ticketCreated', fetchItems);
        };
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/tickets/${id}`, {
                status: newStatus,
            });

            // 1. POP-UP MESSAGE ON SUCCESSFUL UPDATE
            alert(`Ticket updated to "${newStatus}" successfully!`);

            setTickets((prevTickets) =>
                prevTickets.map((ticket) =>
                    ticket._id === id
                        ? { ...ticket, status: newStatus }
                        : ticket
                )
            );
        } catch (error) {
            console.error(error);
            alert('Error updating ticket');
        }
    };

    const deleteTicket = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/tickets/${id}`);

            // 2. POP-UP MESSAGE ON SUCCESSFUL DELETE
            alert('Ticket deleted successfully!');

            setTickets((prevTickets) =>
                prevTickets.filter((ticket) => ticket._id !== id)
            );
        } catch (error) {
            console.error(error);
            alert('Error deleting ticket');
        }
    };

    return (
        <div>
            {tickets.map((ticket) => (
                <div key={ticket._id} className="ticket-card">
                    <h3>{ticket.title}</h3>
                    <p>Status: {ticket.status}</p>

                    <div className="ticket-buttons">
                        <button
                            onClick={() =>
                                updateStatus(ticket._id, 'In Progress')
                            }
                        >
                            In Progress
                        </button>

                        <button
                            onClick={() =>
                                updateStatus(ticket._id, 'Resolved')
                            }
                        >
                            Resolved
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => deleteTicket(ticket._id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TicketList;