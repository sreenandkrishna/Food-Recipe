import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditRecipe() {
  const [recipeData, setRecipeData] = useState({
    title: "",
    ingredients: "",   // <-- always string in React
    instructions: "",
    time: "",
    file: null
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(`http://localhost:5000/recipe/${id}`);
      const res = response.data;

      setRecipeData({
        title: res.title,
        ingredients: Array.isArray(res.ingredients) ? res.ingredients.join(",") : res.ingredients,
        instructions: res.instructions,
        time: res.time,
        file: null
      });
    };
    getData();
  }, [id]);

  const onHandleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files.length > 0) {
      setRecipeData((prev) => ({
        ...prev,
        file: files[0],
      }));
      return;
    }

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

    // convert ingredients string → array
    recipeData.ingredients.split(",").forEach((item) => {
      formData.append("ingredients", item.trim());
    });

    if (recipeData.file) {
      formData.append("file", recipeData.file);
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/recipe/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      console.log("Recipe updated:", response.data);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className='container'>
      <form className='form' onSubmit={onHandleSubmit}>
        <div className='form-control'>
          <label>Title</label>
          <input
            type="text"
            className='input'
            name="title"
            onChange={onHandleChange}
            value={recipeData.title}
          />
        </div>

        <div className='form-control'>
          <label>Time</label>
          <input
            type="text"
            className='input'
            name="time"
            onChange={onHandleChange}
            value={recipeData.time}
          />
        </div>

        <div className='form-control'>
          <label>Ingredients</label>
          <textarea
            className='input-textarea'
            name="ingredients"
            rows="5"
            onChange={onHandleChange}
            value={recipeData.ingredients}
          />
        </div>

        <div className='form-control'>
          <label>Instructions</label>
          <textarea
            className='input-textarea'
            name="instructions"
            rows="5"
            onChange={onHandleChange}
            value={recipeData.instructions}
          />
        </div>

        <div className='form-control'>
          <label>Recipe Image</label>
          <input
            type="file"
            className='input'
            name="file"
            onChange={onHandleChange}
          />
        </div>

        <button type="submit">Edit Recipe</button>
      </form>
    </div>
  );
}

export default EditRecipe;
