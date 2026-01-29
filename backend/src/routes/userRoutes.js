const express = require('express');
const router = express.Router();
const {
    authUser,
    registerUser,
    getUserProfile,
    updateUserProfile,
    getUsers,
    deleteUser,
    updateUserRole,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router
    .route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);
router.route('/').get(protect, authorize('admin'), getUsers);
router
    .route('/:id')
    .delete(protect, authorize('admin'), deleteUser)
    .put(protect, authorize('admin'), updateUserRole);

module.exports = router;
