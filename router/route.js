const express = require('express')
const router = express.Router()
const markerController=require('../controller/markerController')
const documentController=require('../controller/documentController')
// router.get('/', (req, res) => {
//     res.send("CMMS Backend Working")
// })


//add marker
router.post('/api/add-marker',markerController.addMarker)
//get marker
router.get('/api/get-markers', markerController.getMarkers);
//udate marker
router.patch('/api/update-marker/:id', markerController.updateMarkerStatus);
// Create document
router.post("/api/add-document", documentController.createDocument);
// Get all documents
router.get("/api/get-documents", documentController.getDocuments);

module.exports = router