const Booking = require('../models/Booking');
const Car = require('../models/Car');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res, next) => {
    try {
        const {
            carId,
            startDate,
            endDate,
            rentalType,
            totalCost,
            paymentMethod,
            identityDocument,
        } = req.body;

        const car = await Car.findById(carId);

        if (!car) {
            res.status(404);
            throw new Error('Car not found');
        }

        if (car.status !== 'available') {
            res.status(400);
            throw new Error('Car is not available for booking');
        }

        // Check for double booking
        const overlappingBooking = await Booking.findOne({
            car: carId,
            status: { $in: ['Pending', 'Confirmed'] },
            $or: [
                { startDate: { $lte: endDate }, endDate: { $gte: startDate } },
            ],
        });

        if (overlappingBooking) {
            res.status(400);
            throw new Error('Car is already booked for these dates');
        }

        const booking = await Booking.create({
            user: req.user._id,
            car: carId,
            startDate,
            endDate,
            rentalType,
            totalCost,
            paymentMethod,
            identityDocument,
        });

        // Notify Admins and Staff
        const admins = await User.find({ role: { $in: ['admin', 'staff'] } });
        admins.forEach(admin => {
            createNotification(
                admin._id,
                'New Booking Request',
                `A new booking for ${car.brand} ${car.model} has been requested by ${req.user.name}.`,
                'info',
                '/admin/bookings'
            );
        });

        res.status(201).json(booking);
    } catch (error) {
        next(error);
    }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email')
            .populate('car');

        if (booking) {
            // Only user who booked or admin/staff can see it
            if (booking.user._id.toString() !== req.user._id.toString() && req.user.role === 'customer') {
                res.status(403);
                throw new Error('Not authorized to view this booking');
            }
            res.json(booking);
        } else {
            res.status(404);
            throw new Error('Booking not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin/Staff
const updateBookingStatus = async (req, res, next) => {
    try {
        console.log(`Updating booking status for ID: ${req.params.id} to ${req.body.status}`);
        const booking = await Booking.findById(req.params.id);

        if (booking) {
            console.log('Booking found:', booking._id);
            booking.status = req.body.status || booking.status;

            if (req.body.status === 'Confirmed') {
                console.log(`Marking car ${booking.car} as rented`);
                // Mark car as rented when booking is confirmed
                await Car.findByIdAndUpdate(booking.car, { status: 'rented' });
            } else if (req.body.status === 'Completed' || req.body.status === 'Cancelled') {
                console.log(`Marking car ${booking.car} as available`);
                // Mark car as available when booking is completed or cancelled
                await Car.findByIdAndUpdate(booking.car, { status: 'available' });
            }

            console.log('Saving booking...');
            const updatedBooking = await booking.save();
            console.log('Booking saved.');

            // Notify User
            try {
                console.log(`Notifying user ${booking.user}`);
                createNotification(
                    booking.user,
                    `Booking ${req.body.status}`,
                    `Your booking for the car has been ${req.body.status.toLowerCase()}.`,
                    req.body.status === 'Confirmed' ? 'success' : req.body.status === 'Cancelled' ? 'danger' : 'info'
                );
            } catch (notifyError) {
                console.error('Notification error (non-fatal):', notifyError);
            }

            res.json(updatedBooking);
        } else {
            res.status(404);
            throw new Error('Booking not found');
        }
    } catch (error) {
        console.error('Error in updateBookingStatus:', error);
        next(error);
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('car');
        res.json(bookings);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin/Staff
const getBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'name email').populate('car');
        res.json(bookings);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBooking,
    getBookingById,
    updateBookingStatus,
    getMyBookings,
    getBookings,
};
