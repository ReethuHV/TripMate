
const Trip = require("../models/Trip");

// Create a new trip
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

        // Validate required fields
        if (
            !title ||
            !destination ||
            !startDate ||
            !endDate ||
            budget == null
        ) {
            return res.status(400).json({
                message: "Please provide all required trip details."
            });
        }

        // Validate dates
        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date."
            });
        }

        // Save trip in MongoDB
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


// Get all trips of logged-in user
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


// Delete a trip belonging to logged-in user
const deleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        return res.status(200).json({
            message: "Trip deleted successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Export all controller functions
module.exports = {
    createTrip,
    getMyTrips,
    deleteTrip
};
