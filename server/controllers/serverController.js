
const Server = require("../models/Server");

// Get all servers
exports.getServers = async (req, res) => {
    try {
        const servers = await Server.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: servers.length,
            data: servers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create server
exports.createServer = async (req, res) => {
    try {
        const server = await Server.create(req.body);

        res.status(201).json({
            success: true,
            message: "Server created successfully",
            data: server
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update server
exports.updateServer = async (req, res) => {
    try {
        const server = await Server.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!server) {
            return res.status(404).json({
                success: false,
                message: "Server not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Server updated successfully",
            data: server
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete server
exports.deleteServer = async (req, res) => {
    try {
        const server = await Server.findByIdAndDelete(req.params.id);

        if (!server) {
            return res.status(404).json({
                success: false,
                message: "Server not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Server deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Start server
exports.startServer = async (req, res) => {
    try {
        const server = await Server.findByIdAndUpdate(
            req.params.id,
            { status: "Running" },
            { new: true, runValidators: true }
        );

        if (!server) {
            return res.status(404).json({
                success: false,
                message: "Server not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Server started successfully",
            data: server
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Stop server
exports.stopServer = async (req, res) => {
    try {
        const server = await Server.findByIdAndUpdate(
            req.params.id,
            { status: "Stopped" },
            { new: true, runValidators: true }
        );

        if (!server) {
            return res.status(404).json({
                success: false,
                message: "Server not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Server stopped successfully",
            data: server
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
