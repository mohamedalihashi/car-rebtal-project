const mongoose = require('mongoose');

const carSchema = mongoose.Schema(
    {
        brand: {
            type: String,
            required: true,
        },
        model: {
            type: String,
            required: true,
        },
        year: {
            type: Number,
            required: true,
        },
        plateNumber: {
            type: String,
            required: true,
            unique: true,
        },
        category: {
            type: String,
            enum: ['SUV', 'Sedan', 'Truck', 'Luxury'],
            required: true,
        },
        dailyPrice: {
            type: Number,
            required: true,
        },
        hourlyPrice: {
            type: Number,
        },
        status: {
            type: String,
            enum: ['available', 'rented', 'maintenance'],
            default: 'available',
        },
        images: [
            {
                type: String,
            },
        ],
        description: {
            type: String,
        },
        features: [String],
        fuelType: {
            type: String,
            enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
        },
        transmission: {
            type: String,
            enum: ['Manual', 'Automatic'],
        },
        condition: {
            type: String,
            default: 'Good',
        },
        mileage: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Car', carSchema);
