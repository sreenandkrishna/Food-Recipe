import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart, FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios";

function RecipeItem() {
  const allRecipes = useLoaderData();
  const [allRecipe, setAllRecipe] = useState([]);
  const [favoriteList, setFavoriteList] = useState([]);

  const path = window.location.pathname === "/myRecipe";

  // Load favorites from localStorage on mount
  useEffect(() => {
    setAllRecipe(allRecipes);

    const fav = JSON.parse(localStorage.getItem("fav")) || [];
    setFavoriteList(fav);
  }, [allRecipes]);

  // Toggle favorite
  const favRecipe = (item) => {
    let updatedFav = [];

    if (favoriteList.some((f) => f._id === item._id)) {
      updatedFav = favoriteList.filter((f) => f._id !== item._id); // Remove
    } else {
      updatedFav = [...favoriteList, item]; // Add
    }

    setFavoriteList(updatedFav);
    localStorage.setItem("fav", JSON.stringify(updatedFav));
  };

  // Delete Recipe
  const onDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/recipe/${id}`);

      setAllRecipe((prev) => prev.filter((r) => r._id !== id));

      const updatedFav = favoriteList.filter((f) => f._id !== id);
    setFavoriteList(updatedFav);
    localStorage.setItem("fav", JSON.stringify(updatedFav));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="card-container">
      {allRecipe?.map((item) => (
        <div className="card" key={item._id}>
          <img
            src={`http://localhost:5000/images/${item.coverImage}`}
            alt=""
            style={{ width: "120px", height: "100px" }}
          />
          <div className="card-body">
            <div className="title">{item.title}</div>

            <div className="icons">
              <div className="timer">
                <BsStopwatchFill /> {item.time}
              </div>

              {/* If not in /myRecipe → show heart */}
              {!path ? (
                <FaHeart
                  onClick={() => favRecipe(item)}
                  style={{
                    cursor: "pointer",
                    color: favoriteList.some((fav) => fav._id === item._id)
                      ? "red"
                      : "",
                  }}
                />
              ) : (
                <div className="action">
                  <Link to={`/editRecipe/${item._id}`}>
                    <FaEdit />
                  </Link>
                  <MdDelete
                    onClick={() => onDelete(item._id)}
                    className="deleteIcon"
                    style={{ cursor: "pointer" }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecipeItem;
