const User = require('../models/userModel');
const Tour = require('../models/tourModel');
const catchAsync = require('../utils/catchAsync');

exports.getDashboardStats = catchAsync(async (req, res) => {
  const totalUsers = await User.countDocuments();

  const totalTours = await Tour.countDocuments();

  res.status(200).json({
    status: 'success',
    data: {
      totalUsers,
      totalTours,
    },
  });
});
