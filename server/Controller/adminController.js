import admin from "../models/admin.js";

export const addMovie = async (req, res) => {
  try {
    const { name, duration,imdb,  genre,language,timings,release,description } = req.body;
     const { userid } = req.params;

    const product = await admin.create({
      name,
      duration,
      imdb,
       genre,language,timings,release, description,
      image: req.file?.path || null,
      userid: userid
    });
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const viewMovie = async (req, res) => {
  try {
    const response = await admin.find().populate("userid", "name email");

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const adminView = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await admin
      .find({ userid: id })
      .populate("userid", "name email");

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      name: req.body.name,
      duration: req.body.duration,
      imdb: req.body.imdb,
      genre: req.body.genre,
      language: req.body.language,
      release: req.body.release,
      timings: req.body.timings,
      description:req.body.description,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedMovie = await admin.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      updatedMovie,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMovie = await admin.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

