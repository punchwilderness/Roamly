const express = require('express');

const authController = require('../controllers/authController');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(authController.protect, authController.restrictTo('admin'));

router.get('/stats', adminController.getDashboardStats);

module.exports = router;
