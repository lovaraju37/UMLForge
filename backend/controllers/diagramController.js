import Diagram from "../models/Diagram.js";

export const createDiagram = async (req, res) => {
  try {
    const { title, type, data } = req.body;

    if (!title || !type) {
      return res.status(400).json({ message: "Title and type are required" });
    }

    const diagram = await Diagram.create({
      userId: req.user._id,
      title,
      type,
      data: data || {}
    });

    return res.status(201).json({
      message: "Diagram created successfully",
      diagram
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create diagram", error: error.message });
  }
};

export const getDiagrams = async (req, res) => {
  try {
    const diagrams = await Diagram.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ diagrams });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch diagrams", error: error.message });
  }
};

export const getDiagramById = async (req, res) => {
  try {
    const { id } = req.params;
    const diagram = await Diagram.findOne({ _id: id, userId: req.user._id });

    if (!diagram) {
      return res.status(404).json({ message: "Diagram not found" });
    }

    return res.status(200).json({ diagram });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch diagram", error: error.message });
  }
};

export const updateDiagram = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, data } = req.body;

    const diagram = await Diagram.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      { title, type, data },
      { new: true, runValidators: true }
    );

    if (!diagram) {
      return res.status(404).json({ message: "Diagram not found" });
    }

    return res.status(200).json({
      message: "Diagram updated successfully",
      diagram
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update diagram", error: error.message });
  }
};

export const deleteDiagram = async (req, res) => {
  try {
    const { id } = req.params;
    const diagram = await Diagram.findOneAndDelete({ _id: id, userId: req.user._id });

    if (!diagram) {
      return res.status(404).json({ message: "Diagram not found" });
    }

    return res.status(200).json({ message: "Diagram deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete diagram", error: error.message });
  }
};
