const express = require('express');
const router = express.Router();
const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
} = require('../controllers/carController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(getCars)
    .post(protect, authorize('admin', 'staff'), createCar);

router.route('/:id')
    .get(getCarById)
    .put(protect, authorize('admin', 'staff'), updateCar)
    .delete(protect, authorize('admin'), deleteCar);

module.exports = router;
