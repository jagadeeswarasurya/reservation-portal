const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Reservation Portal API is running');
});

const authRoutes = require('./routes/auth.routes');
const reservationRoutes = require('./routes/reservation.routes');

app.use('/api/auth', authRoutes);
app.use('/api/reservations', reservationRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
