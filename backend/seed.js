require('dotenv').config();
const mongoose = require('mongoose');
const Car = require('./src/models/Car');
const User = require('./src/models/User');
const Booking = require('./src/models/Booking');
const Maintenance = require('./src/models/Maintenance');

const Notification = require('./src/models/Notification');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await Car.deleteMany();
        await User.deleteMany();
        await Booking.deleteMany();
        await Maintenance.deleteMany();
        await Notification.deleteMany();

        // Create Admin User
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            role: 'admin',
            phone: '+252 61 0000000',
        });
        console.log('Admin User Created: admin@example.com / password123');

        // Create initial notifications for Admin
        await Notification.create([
            {
                user: admin._id,
                title: 'Welcome to ControlCenter',
                message: 'Your administrative dashboard is ready. Manage your fleet and customers here.',
                type: 'success'
            },
            {
                user: admin._id,
                title: 'System Security Update',
                message: 'Multiple login attempts detected from a new IP. Please review your logs.',
                type: 'warning'
            }
        ]);

        // Create Staff User
        const staff = await User.create({
            name: 'Staff Member',
            email: 'staff@example.com',
            password: 'password123',
            role: 'staff',
            phone: '+252 61 1111111',
        });
        console.log('Staff User Created: staff@example.com / password123');

        const cars = [
            {
                brand: 'Toyota',
                model: 'Camry',
                year: 2023,
                plateNumber: 'ABC-123',
                category: 'Sedan',
                dailyPrice: 50,
                hourlyPrice: 10,
                status: 'available',
                images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1000&auto=format&fit=crop'],
                fuelType: 'Petrol',
                transmission: 'Automatic',
                description: 'Comfortable and reliable sedan for city travel.',
                features: ['Bluetooth', 'Backup Camera', 'Cruise Control'],
            },
            {
                brand: 'Land Rover',
                model: 'Range Rover Sport',
                year: 2024,
                plateNumber: 'LUX-777',
                category: 'Luxury',
                dailyPrice: 250,
                hourlyPrice: 50,
                status: 'available',
                images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=1000&auto=format&fit=crop'],
                fuelType: 'Diesel',
                transmission: 'Automatic',
                description: 'Elite luxury SUV for premium comfort.',
                features: ['Leather Interior', 'Sunroof', 'Premium Sound', 'All-Wheel Drive'],
            },
            {
                brand: 'Ford',
                model: 'F-150',
                year: 2022,
                plateNumber: 'TRK-999',
                category: 'Truck',
                dailyPrice: 80,
                hourlyPrice: 15,
                status: 'available',
                images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1000&auto=format&fit=crop'],
                fuelType: 'Petrol',
                transmission: 'Automatic',
                description: 'Powerful truck for heavy lifting and off-road.',
                features: ['Towing Package', '4x4', 'Payload Assist'],
            },
            {
                brand: 'Honda',
                model: 'CR-V',
                year: 2023,
                plateNumber: 'SUV-456',
                category: 'SUV',
                dailyPrice: 70,
                hourlyPrice: 12,
                status: 'available',
                images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop'],
                fuelType: 'Hybrid',
                transmission: 'Automatic',
                description: 'Spacious SUV perfect for family trips.',
                features: ['Safe Sense', 'Apple CarPlay', 'Spacious Cargo'],
            }
        ];

        const createdCars = await Car.insertMany(cars);
        console.log('Cars Seeded Successfully!');

        // Create a few bookings
        const customer = await User.create({
            name: 'Ahmed Jamac',
            email: 'customer@example.com',
            password: 'password123',
            role: 'customer',
            phone: '+252 61 2222222',
        });

        await Booking.insertMany([
            {
                user: customer._id,
                car: createdCars[0]._id,
                startDate: new Date(),
                endDate: new Date(Date.now() + 86400000 * 3),
                rentalType: 'daily',
                totalCost: 150,
                status: 'Confirmed',
                paymentMethod: 'Card'
            },
            {
                user: customer._id,
                car: createdCars[1]._id,
                startDate: new Date(),
                endDate: new Date(Date.now() + 86400000),
                rentalType: 'daily',
                totalCost: 250,
                status: 'Pending',
                paymentMethod: 'Transfer'
            }
        ]);

        // Create maintenance record
        await Maintenance.create({
            car: createdCars[2]._id,
            description: 'Regular engine oil change and brake inspection.',
            cost: 120,
            scheduledDate: new Date(),
            status: 'Scheduled'
        });

        console.log('Bookings and Maintenance Seeded!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
