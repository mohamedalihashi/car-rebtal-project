const Maintenance = require('../models/Maintenance');
const Car = require('../models/Car');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

// @desc    Get all maintenance records
// @route   GET /api/maintenance
// @access  Private/Admin
const getMaintenanceRecords = async (req, res, next) => {
    try {
        const records = await Maintenance.find({}).populate('car');
        res.json(records);
    } catch (error) {
        next(error);
    }
};

// @desc    Create maintenance record
// @route   POST /api/maintenance
// @access  Private/Admin
const createMaintenanceRecord = async (req, res, next) => {
    const { carId, description, cost, scheduledDate } = req.body;

    try {
        const maintenance = await Maintenance.create({
            car: carId,
            description,
            cost,
            scheduledDate,
        });

        if (maintenance) {
            // Update car status to maintenance
            await Car.findByIdAndUpdate(carId, { status: 'maintenance' });

            // Notify Admins and Staff
            const admins = await User.find({ role: { $in: ['admin', 'staff'] } });
            const car = await Car.findById(carId);
            admins.forEach(admin => {
                createNotification(
                    admin._id,
                    'Maintenance Scheduled',
                    `${car.brand} ${car.model} has been scheduled for maintenance.`,
                    'warning',
                    '/admin/maintenance'
                );
            });

            res.status(201).json(maintenance);
        } else {
            res.status(400);
            throw new Error('Invalid maintenance data');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update maintenance record status (e.g., completed)
// @route   PUT /api/maintenance/:id
// @access  Private/Admin
const updateMaintenanceStatus = async (req, res, next) => {
    try {
        const record = await Maintenance.findById(req.params.id);

        if (record) {
            record.status = req.body.status || record.status;
            const updatedRecord = await record.save();

            if (req.body.status === 'Completed') {
                await Car.findByIdAndUpdate(record.car, { status: 'available' });

                // Notify Admins and Staff
                const admins = await User.find({ role: { $in: ['admin', 'staff'] } });
                const car = await Car.findById(record.car);
                admins.forEach(admin => {
                    createNotification(
                        admin._id,
                        'Maintenance Completed',
                        `${car.brand} ${car.model} is now back in service.`,
                        'success',
                        '/admin/maintenance'
                    );
                });
            }

            res.json(updatedRecord);
        } else {
            res.status(404);
            throw new Error('Record not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMaintenanceRecords,
    createMaintenanceRecord,
    updateMaintenanceStatus,
};
