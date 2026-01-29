const express = require('express');
const router = express.Router();
const {
    createBooking,
    getBookingById,
    updateBookingStatus,
    getMyBookings,
    getBookings,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, authorize('admin', 'staff'), getBookings)
    .post(protect, createBooking);

router.get('/mybookings', protect, getMyBookings);

router.route('/:id')
    .get(protect, getBookingById);

router.put('/:id/status', protect, authorize('admin', 'staff'), updateBookingStatus);

module.exports = router;
