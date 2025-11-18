const Recipes = require("../models/recipe");
const multer = require("multer");

// Multer Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const fileName = Date.now() + "_" + file.originalname;
    cb(null, fileName);
  }
});

const upload = multer({ storage });

// ===============================
//        GET ALL RECIPES
// ===============================
const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipes.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ===============================
//        GET SINGLE RECIPE
// ===============================
const getRecipe = async (req, res) => {
  try {
    const recipe = await Recipes.findById(req.params.id);
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ===============================
//        ADD RECIPE
// ===============================
const addRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions, time } = req.body;

    if (!title || !ingredients || !instructions || !time) {
      return res.status(400).json({ message: "Required fields cannot be empty" });
    }

    const newRecipe = await Recipes.create({
      title,
      ingredients,
      instructions,
      time,
      coverImage: req.file ? req.file.filename : null,
      createdBy: req.user.id
    });

    res.json(newRecipe);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ===============================// 
//       UPDATE RECIPE
// =============================== // 
const editRecipe = async (req, res) => {
  try {
    const { title, ingredients, instructions, time } = req.body;

    let recipe = await Recipes.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    // If new image is uploaded use it, else keep old one
    const coverImage = req.file ? req.file.filename : recipe.coverImage;

    const updatedRecipe = await Recipes.findByIdAndUpdate(
      req.params.id,
      {
        title,
        ingredients,
        instructions,
        time,
        coverImage
      },
      { new: true }
    );

    res.json(updatedRecipe);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
//         DELETE RECIPE
// ===============================
const deleteRecipe = async (req, res) => {
    try{
           await Recipes.deleteOne({_id:req.params.id})
           res.json({status:"ok"})
    }catch(err){
        return res.status(400).json({message:"error"})
    }
};

module.exports = {
  getRecipes,
  getRecipe,
  addRecipe,
  editRecipe,
  deleteRecipe,
  upload
};
