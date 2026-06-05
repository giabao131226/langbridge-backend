const mongoose = require("mongoose");
const TestHistorySchema = mongoose.Schema({
    "IDAccount": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users"
    },
    "IDTest": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Test2"
    },
    "testTakenAt": {
        type: Date,
        default: Date.now
    },
    "score": Number,
    "timeTaken": Number
})

const TestHistory = mongoose.model("TestHistory",TestHistorySchema,"TestHistory");

module.exports = TestHistory;