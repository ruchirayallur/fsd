import React from 'react';
import TicketForm from './component/TicketForm';
import TicketList from './component/TicketList';

function App() {
  return (
    <div className="App">
      <h1>Ticket Management System</h1>
      <TicketForm />
      <TicketList/>
    </div>
  );
}
export default App;