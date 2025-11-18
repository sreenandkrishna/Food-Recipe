const express = require("express")
const {getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe,upload} = require("../controller/recipe")
const verifyToken = require("../middileware/auth")
const router =express.Router()

router.get("/",getRecipes)//get All the recipe
router.get("/:id",getRecipe) //Get recipe by id
router.post("/",verifyToken,upload.single("file"),addRecipe) //add recipe
router.put("/:id", upload.single("file") ,editRecipe)//edit recipe
router.delete("/:id",deleteRecipe)//Delete Recipe
module.exports=router