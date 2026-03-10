const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
},
  owner: { 
    type: String, 
    required: true 
},
  assignedMarkers: [
    { type: mongoose.Schema.Types.ObjectId, ref: "markers" } 
  ],
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

const Documents = mongoose.model("documents", documentSchema);
module.exports = Documents;