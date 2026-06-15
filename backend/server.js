const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/ticketDB').then(() => console.log("Database /MongoDb conected")).catch(err => console.log(err));

const ticketRoute = require('./routes/TicketRoutes');
app.use('/api/tickets', ticketRoute);
app.listen(5000, () => console.log("server is running on port 5000"));
