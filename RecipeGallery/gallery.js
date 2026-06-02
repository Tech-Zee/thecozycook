//  For Menu and Responsiveness

const hamburgerIcon = document.getElementById("hamburgerIcon");
const closeIcon = document.getElementById("closeIcon");
const navLinks = document.getElementById("links");

function toggleMenu() {
  const isOpen = navLinks.style.display === "flex";

  if (isOpen) {
    navLinks.style.display = "none";
    hamburgerIcon.style.display = "inline";
    closeIcon.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    hamburgerIcon.style.display = "none";
    closeIcon.style.display = "inline";
  }
}

hamburgerIcon.addEventListener("click", toggleMenu);
closeIcon.addEventListener("click", toggleMenu);


      // For Gallery and Filter
let recipes = [];
// 1️⃣ Load JSON
fetch('gallery.json')
  .then(res => {
    if (!res.ok) throw new Error("HTTP error " + res.status);
    return res.json();
  })
  .then(data => {
    recipes = data;
    displayRecipes(recipes); // show all recipes initially
  })
  .catch(err => console.error("Error loading gallery.json:", err));

// 2️⃣ Get DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilter = document.getElementById('categoryFilter');
const recipeGallery = document.getElementById('recipeGallery');

// 3️⃣ Display function
function displayRecipes(list) {
  if(list.length === 0){
    recipeGallery.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  recipeGallery.innerHTML = list.map(recipe => `
    <div class="recipe-card">
      <img src="${recipe.image}" alt="${recipe.name}">
      <div class="card-content">
        <h4>${recipe.name}</h4>
        <p><strong>Category:</strong> ${recipe.category}</p>
        <span><strong>Ingredients:</strong> ${recipe.ingredients.join(', ')}</span>
      </div>
    </div>
  `).join('');
}

// 4️⃣ Filter function (search + category)
function filterRecipes() {
  const query = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(query) ||
                          recipe.ingredients.some(i => i.toLowerCase().includes(query));
    const matchesCategory = category === "All" ? true : recipe.category === category;
    return matchesSearch && matchesCategory;
  });

  displayRecipes(filtered);
}

searchBtn.addEventListener('click', filterRecipes);
categoryFilter.addEventListener('change', filterRecipes);


  