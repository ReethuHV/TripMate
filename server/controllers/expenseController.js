
const Expense = require("../models/Expense");
const Trip = require("../models/Trip");

// 1. Add a new expense
exports.addExpense = async (req, res) => {
    try {
        const {
            trip,
            category,
            amount,
            description,
            date
        } = req.body;

        if (!trip || !category || amount == null || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Please provide valid expense details."
            });
        }

        // Check whether the trip belongs to the logged-in user
        const existingTrip = await Trip.findOne({
            _id: trip,
            user: req.user
        });

        if (!existingTrip) {
            return res.status(404).json({
                message: "Trip not found."
            });
        }

        const expense = await Expense.create({
            user: req.user,
            trip: existingTrip._id,
            category,
            amount: Number(amount),
            description,
            date
        });

        const populatedExpense = await Expense.findById(
            expense._id
        ).populate("trip", "title destination");

        return res.status(201).json({
            message: "Expense added successfully!",
            expense: populatedExpense
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 2. Get expenses belonging to existing trips
exports.getExpenses = async (req, res) => {
    try {
        // Find trips belonging to the logged-in user
        const userTrips = await Trip.find({
            user: req.user
        }).select("_id");

        const tripIds = userTrips.map(
            trip => trip._id
        );

        // Fetch only expenses linked to existing trips
        const expenses = await Expense.find({
            user: req.user,
            trip: { $in: tripIds }
        })
            .populate("trip", "title destination")
            .sort({ createdAt: -1 });

        return res.status(200).json(expenses);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
