// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
// Import the Express framework
import express from "express";
// Import the file system module with promise support
import fs from "fs/promises";

// Create an Express application
const app = express();

// Set the port number the server will run on
const port = 3000;

// Enable the server to receive and parse JSON data
app.use(express.json());

// Start the server and listen for incoming requests
app.listen(port, () => {
  console.log(`it's going on port: ${port}`);
});


// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllRecipes()

// Reads the JSON file and returns all recipes
async function getAllRecipes() {
  // Read the recipes-data.json file as text
  const data = await fs.readFile("./recipes-data.json", "utf8");

  // Convert the JSON string into a JavaScript array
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
// Returns an array containing only the recipe names
async function getAllRecipeNames() {
  // Get all recipes
  const recipes = await getAllRecipes();

  // Create a new array with only the name of each recipe
  return recipes.map((recipe) => recipe.name);
}

// 4. getRecipesCount()

// Returns the total number of recipes
async function getRecipesCount() {
  // Get all recipes
  const recipes = await getAllRecipes();

  // Return the number of recipes in the array
  return recipes.length;
}


// ---------------------------------
// API Endpoints
// ---------------------------------

// 1. GET /get-all-recipes
// Returns every recipe in the JSON file
app.get("/get-all-recipes", async (req, res) => {
  // Get all recipes
  const recipes = await getAllRecipes();

  // Send the recipes back as JSON
  res.json(recipes);
});

// 2. GET /get-one-recipe/:index

// Returns one recipe by its index
app.get("/get-one-recipe/:index", async (req, res) => {
  // Get the index from the URL and convert it to a number
  const index = parseInt(req.params.index);

  // Call the helper function to get the recipe at that index
  const recipe = await getOneRecipe(index);

  // Send the recipe back as a JSON response
  res.json(recipe);
});

// 3. GET /get-all-recipe-names
// Returns an array of recipe names
app.get("/get-all-recipe-names", async (req, res) => {
  // Get all recipe names
  const recipeNames = await getAllRecipeNames();

  // Send the names as JSON
  res.json(recipeNames);
});

// 4. GET /get-recipes-count

// Returns the total number of recipes
app.get("/get-recipes-count", async (req, res) => {
  // Get the total count of recipes
  const count = await getRecipesCount();

  // Send the count as a JSON object
  res.json({ count });
});
