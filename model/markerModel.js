const mongoose = require("mongoose")

const markerSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  category:{
    type:String,
    required:true
  },

  description:{
    type:String,
    required:true
  },

  status:{
    type:String,
    default:"Pending"
  }

})

const Markers = mongoose.model("markers", markerSchema)

module.exports = Markers