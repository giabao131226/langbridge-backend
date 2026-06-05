const mongoose = require("mongoose");
const roleSchema = mongoose.Schema({
    title: String,
    description: String,
    status: {
        type: String,
        default: "active"
    },
    permissions: Array,
    deleted: {
        type: Boolean,
        default: false
    },
},{
    timestamps: true
})

const Roles = mongoose.model("Roles",roleSchema,"Roles");

module.exports = Roles;