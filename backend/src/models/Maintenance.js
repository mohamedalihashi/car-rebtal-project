const mongoose = require('mongoose');

const maintenanceSchema = mongoose.Schema(
    {
        car: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Car',
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        scheduledDate: {
            type: Date,
            required: true,
        },
        completionDate: {
            type: Date,
        },
        cost: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['Scheduled', 'In-Progress', 'Completed'],
            default: 'Scheduled',
        },
        technician: {
            type: String,
        },
        notes: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Maintenance', maintenanceSchema);
