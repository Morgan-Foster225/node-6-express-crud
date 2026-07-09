// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
// import node modules
import express from "express";
import fs from "fs/promises";

// app instance of express
const app = express();

// port
const port = 3000;

// middleware for using JSON
app.use(express.json());

// start server!
app.listen(port, () => {
  console.log(`it's going on port: ${port}`);
});


// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllRecipes()
// Reads and returns all recipes
async function getAllRecipes() {
 const data = await fs.readFile("./recipes-data.json", "utf8");
  return JSON.parse(data);
}

// 2. getOneRecipe(index)
// Returns one recipe by its index

// Returns one recipe based on the index given
async function getOneRecipe(index) {
  // Get the full list of recipes
  const recipes = await getAllRecipes();

  // Return the recipe at the specified index
  return recipes[index];
}


// 3. getAllRecipeNames()
// Returns an array of recipe names
async function getAllRecipeNames() {
  const recipes = await getAllRecipes();

  return recipes.map((recipe) => recipe.name);
}


// 4. getRecipesCount()
// Returns the total number of recipes
async function getRecipesCount() {
  const recipes = await getAllRecipes();

  return recipes.length;
}

// ---------------------------------
// API Endpoints
// ---------------------------------

// 1. GET /get-all-recipes
app.get("/get-all-recipes", async (req, res) => {
  // Call the helper function to get all recipes
  const recipes = await getAllRecipes();

  // Send the recipes back as a JSON response
  res.json(recipes);
});

// 2. GET /get-one-recipe/:index

app.get("/get-one-recipe/:index", async (req, res) => {
  // Get the index from the URL and convert it to a number
  const index = parseInt(req.params.index);

  // Call the helper function to get the recipe at that index
  const recipe = await getOneRecipe(index);

  // Send the recipe back as a JSON response
  res.json(recipe);
});
// 3. GET /get-all-recipe-names
app.get("/get-all-recipe-names", async (req, res) => {
  const recipeNames = await getAllRecipeNames();
  res.json(recipeNames);
});
// 4. GET /get-recipes-count
app.get("/get-recipes-count", async (req, res) => {
  const count = await getRecipesCount();
  res.json({ count });
});
