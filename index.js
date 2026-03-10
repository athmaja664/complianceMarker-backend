const express = require('express')
const db = require('./config/db')
const cors = require('cors')
const router = require('./router/route')

const cmmsServer = express()

cmmsServer.use(cors())
cmmsServer.use(express.json())

cmmsServer.use(router)

cmmsServer.use('/uploads', express.static('./uploads'))

const port = 3000

cmmsServer.listen(port, () => {
    console.log(`CMMS server started on port ${port}`)
})