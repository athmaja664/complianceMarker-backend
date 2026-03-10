const Documents = require("../model/documentModel");

// Create a new document
exports.createDocument = async (req, res) => {
  try {
    const { name, owner, assignedMarkers } = req.body;
    const newDocument = new Documents({ name, owner, assignedMarkers });
    await newDocument.save();
    res.status(200).json(newDocument);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all documents
exports.getDocuments = async (req, res) => {
  try {
    const allDocuments = await Documents.find().populate("assignedMarkers");
    res.status(200).json(allDocuments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
