import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function AddFoodRecipe() {
    const [recipeData,setRecipeData]= useState({})
      const navigate=useNavigate()   
    
   const onHandleChange = (e) => {
  const { name, value, files } = e.target;

  // If the input is a file input
  if (files && files.length > 0) {
    setRecipeData((prev) => ({
      ...prev,
      file: files[0],
    }));
    return;
  }

  // If ingredients → split into array
  if (name === "ingredients") {
    setRecipeData((prev) => ({
      ...prev,
      ingredients: value.split(","),
    }));
    return;
  }

  // Normal text inputs
  setRecipeData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const onHandleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", recipeData.title);
  formData.append("time", recipeData.time);
  formData.append("instructions", recipeData.instructions);
  formData.append("file", recipeData.file);

  recipeData.ingredients.forEach((item) => {
    formData.append("ingredients", item);
  });

  try {
    const response = await axios.post("http://localhost:5000/recipe", formData, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      }
    });

    console.log("Recipe added:", response.data);
    navigate("/");
  } catch (err) {
    console.log(err);
  }
};

      
  return (
    <div>
      <div className='container'>
                <form className='form' onSubmit={onHandleSubmit}>
                    <div className='form-control'>
                        <label>Title</label>
                        <input type="text" className='input' name="title" onChange={onHandleChange}></input>
                    </div>
                    <div className='form-control'>
                        <label>Time</label>
                        <input type="text" className='input' name="time" onChange={onHandleChange}></input>
                    </div>
                    <div className='form-control'>
                        <label>Ingredients</label>
                        <textarea type="text" className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Instructions</label>
                        <textarea type="text" className='input-textarea' name="instructions" rows="5" onChange={onHandleChange}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Recipe Image</label>
                        <input type="file" className='input' name="file" onChange={onHandleChange}></input>
                    </div>
                    <button type="submit"  onChange={onHandleChange}>Add Recipe</button>
                </form>
            </div>
    </div>
  )
}

export default AddFoodRecipe
