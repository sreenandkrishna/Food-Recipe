import React from 'react';
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import MainNavigation from './components/MainNavigation';
import axios from "axios"
import AddFoodRecipe from "./pages/AddFoodRecipe"
import EditRecipe from './pages/EditRecipe';
// import user from '../../../backend/models/user';


const getAllRecipes=async()=>{
  let allRecipes=[]
  await axios.get('http://localhost:5000/recipe').then(res=>{
    allRecipes=res.data
  })
  return allRecipes
}

const getMyRecipes = async () => {
  const userData = localStorage.getItem("user");

  // If no user in localStorage → return empty array
  if (!userData) {
    return [];
  }

  // Now parse safely
  const user = JSON.parse(userData);

  // Still check again (extra safety)
  if (!user || !user._id) {
    return [];
  }

  // Now safe to call API
  const allRecipes = await getAllRecipes();

  // Filter safely
  return allRecipes.filter(item => item.createdBy === user._id);
};

const getFavRecipes=()=>{
  return JSON.parse(localStorage.getItem("fav"))
}

const router = createBrowserRouter([
  {path:"/", element:<MainNavigation/>,children:[
       {path:"/", element:<Home/>,loader:getAllRecipes},
       {path:"/myRecipe", element:<Home/>,loader:getMyRecipes},
       {path:"/favRecipe", element:<Home/>,loader:getFavRecipes},
       {path:"/addRecipe", element:<AddFoodRecipe/>},

       { path: "/editRecipe/:id", element: <EditRecipe /> },


  ]}
])
 

function App() {
  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  );
}

export default App;
