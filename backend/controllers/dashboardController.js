const Service = require('../models/Service');
const Vehicle = require('../models/Vehicle');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalVehicles = await Vehicle.countDocuments();
    const totalServices = await Service.countDocuments();

    // Aggregation for total money spent (sum of all service costs)
    const totalSpentAggr = await Service.aggregate([
      {
        $group: {
          _id: null,
          totalMoneySpent: { $sum: "$cost" }
        }
      }
    ]);
    const totalMoneySpent = totalSpentAggr.length > 0 ? totalSpentAggr[0].totalMoneySpent : 0;

    const recentServices = await Service.find().sort('-sdt').limit(5).populate('vid', 'name');

    res.status(200).json({
      success: true,
      data: {
        totalVehicles,
        totalServices,
        totalMoneySpent,
        recentServices
      }
    });

  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get cost trends per vehicle (Aggregation)
// @route   GET /api/dashboard/vehicle-costs
exports.getVehicleCosts = async (req, res) => {
  try {
    // Advanced Query for Viva: Total expense per vehicle
    const expenses = await Service.aggregate([
      {
        $group: {
          _id: "$vid",
          totalCost: { $sum: "$cost" },
          serviceCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'vehicles',
          localField: '_id',
          foreignField: '_id',
          as: 'vehicleDetails'
        }
      },
      {
        $unwind: '$vehicleDetails'
      },
      {
        $project: {
          _id: 1,
          totalCost: 1,
          serviceCount: 1,
          name: '$vehicleDetails.name',
          regno: '$vehicleDetails.regno'
        }
      },
      {
        $sort: { totalCost: -1 } // Sort by cost
      }
    ]);

    res.status(200).json({ success: true, data: expenses });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
