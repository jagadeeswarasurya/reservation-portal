const prisma = require('../prisma/client');

const getReservations = async (req, res) => {
    try {
        const reservations = await prisma.reservation.findMany({
            where: { userId: req.user.userId },
            orderBy: { reservationDate: 'desc' },
        });
        res.json(reservations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const createReservation = async (req, res) => {
    const { customerName, customerEmail, customerPhone, reservationDate, status } = req.body;

    if (!customerName || !customerEmail || !reservationDate) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        const reservation = await prisma.reservation.create({
            data: {
                userId: req.user.userId,
                customerName,
                customerEmail,
                customerPhone,
                reservationDate: new Date(reservationDate),
                status: status || 'Active',
            },
        });
        res.status(201).json(reservation);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const updateReservation = async (req, res) => {
    const { id } = req.params;
    const { customerName, customerEmail, customerPhone, reservationDate, status } = req.body;

    try {
        const reservation = await prisma.reservation.findUnique({
            where: { id: parseInt(id) },
        });

        if (!reservation || reservation.userId !== req.user.userId) {
            return res.status(404).json({ message: 'Reservation not found' });
        }

        const updatedReservation = await prisma.reservation.update({
            where: { id: parseInt(id) },
            data: {
                customerName,
                customerEmail,
                customerPhone,
                reservationDate: new Date(reservationDate),
                status,
            },
        });

        res.json(updatedReservation);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteReservation = async (req, res) => {
    const { id } = req.params;

    try {
        const reservation = await prisma.reservation.findUnique({
            where: { id: parseInt(id) },
        });

        if (!reservation || reservation.userId !== req.user.userId) {
            return res.status(404).json({ message: 'Reservation not found' });
        }

        await prisma.reservation.delete({
            where: { id: parseInt(id) },
        });

        res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = { getReservations, createReservation, updateReservation, deleteReservation };
