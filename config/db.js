require('dotenv').config()

const mongoose = require('mongoose')

const dbString = process.env.connectionString

mongoose.connect(dbString).then(() => {
    console.log("MongoDB connected successfully")
})
.catch((err) => {
    console.log("MongoDB connection error:", err)
})

module.exports = mongoose