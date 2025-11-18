const express = require("express")
const routeRecipe = require('./routes/recipe')
const app = express()
const dotenv = require("dotenv");
dotenv.config();
const connectDb  =require("./config/connectionDb")
const cors = require("cors")
const routeUser = require("./routes/user")


const PORT = process.env.PORT || 3000
connectDb()
app.use(express.json())
app.use(cors())
app.use(express.static("public"))

app.use("/",routeUser)
app.use("/recipe",routeRecipe)

app.listen(PORT,()=>{
  console.log(`app is listing on port ${PORT}`)
})