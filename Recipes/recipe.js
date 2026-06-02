const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");
console.log(recipeId)
fetch("recipe.json")
.then(res => res.json())
.then(data => {
    console.log(data);
    const recipe = data[recipeId];

    document.getElementById("recipe-title").textContent = recipe.title;

    const list = document.getElementById("ingredients");
    recipe.ingredients.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
    const stepslist = document.getElementById("instructions");
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        stepslist.appendChild(li);
    });
    
    document.getElementById("recipe-video").src = recipe.video; 
    document.getElementById("recipe-vid-title").textContent = recipe.videoTitle; 
    document.getElementById("recipe-image").src= recipe.image;
    console.log(recipe.image)

});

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
console.log("js connected")
