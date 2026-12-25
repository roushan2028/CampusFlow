
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

const Resource = mongoose.model("Resource", resourceSchema);

module.exports = Resource;
