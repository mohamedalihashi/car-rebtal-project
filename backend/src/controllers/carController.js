const Car = require('../models/Car');

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res, next) => {
    try {
        const { category, status, brand } = req.query;
        let query = {};

        if (category) query.category = category;
        if (status) query.status = status;
        if (brand) query.brand = brand;

        const cars = await Car.find(query);
        res.json(cars);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            res.json(car);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private/Admin/Staff
const createCar = async (req, res, next) => {
    try {
        const car = new Car({
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            plateNumber: req.body.plateNumber,
            category: req.body.category,
            dailyPrice: req.body.dailyPrice,
            hourlyPrice: req.body.hourlyPrice,
            description: req.body.description,
            features: req.body.features,
            fuelType: req.body.fuelType,
            transmission: req.body.transmission,
            images: req.body.images || [],
        });

        const createdCar = await car.save();
        res.status(201).json(createdCar);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private/Admin/Staff
const updateCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            car.brand = req.body.brand || car.brand;
            car.model = req.body.model || car.model;
            car.year = req.body.year || car.year;
            car.plateNumber = req.body.plateNumber || car.plateNumber;
            car.category = req.body.category || car.category;
            car.dailyPrice = req.body.dailyPrice || car.dailyPrice;
            car.hourlyPrice = req.body.hourlyPrice || car.hourlyPrice;
            car.description = req.body.description || car.description;
            car.features = req.body.features || car.features;
            car.status = req.body.status || car.status;
            car.images = req.body.images || car.images;

            const updatedCar = await car.save();
            res.json(updatedCar);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            await car.deleteOne();
            res.json({ message: 'Car removed' });
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
};
