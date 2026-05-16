const mongoose = require("mongoose");
const AnswerSelectedSchema = mongoose.Schema({
    "IDQuestion": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
    },
    "testHistoryID": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TestHistory"
    },
    "IDSelectedAnswer": {
        type: mongoose.Schema.Types.ObjectId,
    }
})

const AnswerSelected = mongoose.model("AnswerSelected",AnswerSelectedSchema,"AnswerSelected");
module.exports = AnswerSelected;