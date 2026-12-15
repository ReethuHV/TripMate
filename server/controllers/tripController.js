
const Trip = require("../models/Trip");
const Expense = require("../models/Expense");

// 1. Create a new trip
const createTrip = async (req, res) => {
    try {
        const {
            title,
            destination,
            startDate,
            endDate,
            budget,
            description
        } = req.body;

        if (!title || !destination || !startDate || !endDate || budget == null) {
            return res.status(400).json({
                message: "Please provide all required trip details."
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date."
            });
        }

        const trip = await Trip.create({
            user: req.user,
            title,
            destination,
            startDate,
            endDate,
            budget,
            description
        });

        return res.status(201).json({
            message: "Trip created successfully!",
            trip
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 2. Get all trips of logged-in user
const getMyTrips = async (req, res) => {
    try {
        const trips = await Trip.find({
            user: req.user
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Trips fetched successfully!",
            trips
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 3. Update an existing trip
const updateTrip = async (req, res) => {
    try {
        const {
            title,
            destination,
            startDate,
            endDate,
            budget,
            description
        } = req.body;

        if (!title || !destination || !startDate || !endDate || budget == null) {
            return res.status(400).json({
                message: "Please provide all required trip details."
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date."
            });
        }

        const trip = await Trip.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user
            },
            {
                title,
                destination,
                startDate,
                endDate,
                budget,
                description
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        return res.status(200).json({
            message: "Trip updated successfully!",
            trip
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// 4. Delete a trip and its expenses
const deleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            _id: req.params.id,
            user: req.user
        });

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        // Delete expenses linked to this trip and user
        await Expense.deleteMany({
            trip: trip._id,
            user: req.user
        });

        // Delete the trip
        await Trip.findOneAndDelete({
            _id: trip._id,
            user: req.user
        });

        return res.status(200).json({
            message: "Trip and its associated expenses deleted successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Export all functions
module.exports = {
    createTrip,
    getMyTrips,
    updateTrip,
    deleteTrip
};
