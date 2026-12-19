
const mongoose = require("mongoose");

const serverSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Server name is required"],
            trim: true,
            maxlength: 50
        },

        provider: {
            type: String,
            required: true,
            enum: ["AWS", "Azure", "Google Cloud", "Other"]
        },

        region: {
            type: String,
            required: true,
            trim: true
        },

        instanceType: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Running", "Stopped"],
            default: "Stopped"
        },

        cpuUsage: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },

        memoryUsage: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },

        storageUsage: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Server", serverSchema);
