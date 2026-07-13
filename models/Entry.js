const mongoose = require("mongoose")

const EntrySchema = new mongoose.Schema({
    title:	{type:String,	Required: true, maxLength: 100},
entryBody:	{type: String,	maxLength: 350},
isPublic:	{type: Boolean,	Default: false},
owner:	    {type: mongoose.Schema.Types.ObjectId,	ref: "User"}
})
const Entry = mongoose.model("Entry", EntrySchema)
module.exports = Entry