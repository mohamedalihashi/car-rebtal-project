const express = require('express');
const router = express.Router();
const {
    getMaintenanceRecords,
    createMaintenanceRecord,
    updateMaintenanceStatus,
} = require('../controllers/maintenanceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(protect, authorize('admin', 'staff'), getMaintenanceRecords)
    .post(protect, authorize('admin', 'staff'), createMaintenanceRecord);

router.route('/:id').put(protect, authorize('admin', 'staff'), updateMaintenanceStatus);

module.exports = router;
