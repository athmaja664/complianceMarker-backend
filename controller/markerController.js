const Markers = require('../model/markerModel')

//to add the marker
exports.addMarker = async (req,res)=>{
  try{
 const {name,category,description} = req.body
 const newMarker = new Markers({name,category,description})
 await newMarker.save()
res.status(200).json(newMarker)
  }
  catch(err){
    res.status(500).json(err)
  }
}

//get the marker
exports.getMarkers = async (req, res) => {
  try {
    const allMarkers = await Markers.find();
    res.status(200).json(allMarkers);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Update marker status
exports.updateMarkerStatus = async (req, res) => {
  try {
    const { id } = req.params;//marker id from url
    const { status } = req.body;//new status from frontend
    const updatedMarker = await Markers.findByIdAndUpdate(
      id,{ status },{ new: true }
    );

    if (!updatedMarker) {
      return res.status(404).json({ message: "Marker not found" });
    }

    res.status(200).json(updatedMarker);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};