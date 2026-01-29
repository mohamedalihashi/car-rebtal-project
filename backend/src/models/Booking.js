const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
    {
        car: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Car',
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        identityDocument: {
            type: String,
            // required: true, // Made optional to support legacy bookings
        },
        rentalType: {
            type: String,
            enum: ['daily', 'hourly'],
            default: 'daily',
        },
        totalCost: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
            default: 'Pending',
        },
        paymentStatus: {
            type: String,
            enum: ['Unpaid', 'Paid', 'Refunded'],
            default: 'Unpaid',
        },
        paymentMethod: {
            type: String,
        },
        payoutId: {
            type: String,
        },
        notes: {
            type: String,
        },
        cancellationReason: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Booking', bookingSchema);
