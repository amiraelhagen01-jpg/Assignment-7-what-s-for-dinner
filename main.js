var currentRecipeIndex = 0;
var activeTab = "ingredients";

var recipesList = [
  {
    title: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    rating: 4.8,
    reviews: 445,
    level: "Intermediate",
    cuisine: "Asian",
    image: "./images/photo-1559314809-0d155014e29e.avif",
    timing: {
      prep: 20,
      cook: 15,
      servings: 2
    },
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and fresh cilantro."
    ],
    nutrition: {
      Calories: "540 kcal",
      Protein: "32g",
      Carbohydrates: "62g",
      Fat: "16g",
      Fiber: "4g",
      Sodium: "1120mg"
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ]
  },
  {
    title: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    rating: 4.4,
    reviews: 198,
    level: "Easy",
    cuisine: "Mediterranean",
    image: "./images/photo-1546793665-c74683f339c1.avif",
    timing: {
      prep: 15,
      cook: 0,
      servings: 2
    },
    ingredients: [
      "2 heads crisp romaine lettuce, chopped",
      "1 cup homemade garlic croutons",
      "1/2 cup shaved parmesan cheese",
      "1/3 cup creamy Caesar dressing",
      "1 tablespoon fresh lemon juice",
      "1 teaspoon Worcestershire sauce",
      "Freshly cracked black pepper"
    ],
    instructions: [
      "Wash and thoroughly dry the romaine lettuce leaves, then tear into bite-sized pieces.",
      "Whisk together Caesar dressing, fresh lemon juice, and Worcestershire sauce in a large bowl.",
      "Add the chilled lettuce to the bowl and toss gently until evenly coated.",
      "Fold in half of the shaved parmesan cheese and crunchy croutons.",
      "Plate immediately and top with remaining parmesan and freshly cracked black pepper."
    ],
    nutrition: {
      Calories: "340 kcal",
      Protein: "12g",
      Carbohydrates: "19g",
      Fat: "24g",
      Fiber: "4g",
      Sodium: "640mg"
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    title: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    rating: 4.8,
    reviews: 234,
    level: "Intermediate",
    cuisine: "Mediterranean",
    image: "./images/photo-1601050690597-df0568f70950.avif",
    timing: {
      prep: 30,
      cook: 60,
      servings: 4
    },
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Salt the eggplant slices and let them sit for 20 minutes to remove bitterness, then rinse and pat dry.",
      "Brush eggplant slices with olive oil and bake or grill until tender and lightly browned.",
      "Sauté onion and garlic, add ground lamb, tomatoes, cinnamon, and oregano, and simmer for 25 minutes.",
      "Layer half the eggplants in a baking dish, top with the lamb mixture, then the remaining eggplants.",
      "Pour béchamel sauce evenly on top and sprinkle with parmesan cheese.",
      "Bake at 180°C (350°F) for 45 minutes until golden brown. Rest before slicing."
    ],
    nutrition: {
      Calories: "620 kcal",
      Protein: "35g",
      Carbohydrates: "42g",
      Fat: "34g",
      Fiber: "9g",
      Sodium: "840mg"
    },
    tips: [
      "Salting the eggplants prevents them from absorbing too much oil",
      "Let the moussaka rest for 15 minutes after baking so the layers hold together",
      "A pinch of nutmeg in the béchamel enhances the traditional Greek flavor",
      "Serve with a simple Greek cucumber and tomato salad"
    ]
  },
  {
    title: "Chicken Tikka Masala",
    description: "Tender spiced chicken chunks in a creamy tomato curry sauce",
    rating: 4.9,
    reviews: 512,
    level: "Intermediate",
    cuisine: "Indian",
    image: "./images/photo-1565557623262-b51c2513a641.avif",
    timing: {
      prep: 25,
      cook: 35,
      servings: 4
    },
    ingredients: [
      "600g boneless chicken thighs, cubed",
      "1 cup plain yogurt",
      "2 tablespoons garam masala",
      "1 can crushed tomatoes",
      "1/2 cup heavy cream",
      "1 large onion, finely chopped",
      "4 cloves garlic and fresh ginger",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken pieces in yogurt, garam masala, garlic, and ginger for at least 20 minutes.",
      "Sear marinated chicken in a hot skillet until lightly charred, then set aside.",
      "In the same pan, sauté chopped onion until golden and add crushed tomatoes.",
      "Simmer the sauce for 15 minutes, then stir in heavy cream until smooth.",
      "Return chicken to the sauce and simmer for 10 minutes until cooked through.",
      "Garnish with fresh cilantro and serve with steamed basmati rice or naan."
    ],
    nutrition: {
      Calories: "540 kcal",
      Protein: "41g",
      Carbohydrates: "18g",
      Fat: "32g",
      Fiber: "4g",
      Sodium: "690mg"
    },
    tips: [
      "Marinating the chicken longer makes it extra juicy and flavorful",
      "Add the cream over low heat so it does not curdle",
      "Toast whole spices briefly for a deeper aroma",
      "Pair with warm garlic naan to scoop up the rich sauce"
    ]
  }
];






var buildIngredientsHTML = function (itemsArray) {
  var htmlOutput = `<div class="ingredients-box">`;
  var i = 0;

  while (i < itemsArray.length) {
    var badgeNumber = i + 1;
    htmlOutput += `
      <div class="list-item">
        <span class="step-badge">${badgeNumber}</span>
        <span>${itemsArray[i]}</span>
      </div>
    `;
    i++;
  }

  htmlOutput += `</div>`;
  return htmlOutput;
};

var buildInstructionsHTML = function (stepsArray) {
  var htmlOutput = `<div class="instructions-box">`;

  for (var i = 0; i < stepsArray.length; i++) {
    var stepNumber = i + 1;
    htmlOutput += `
      <div class="instruction-item">
        <span class="instruction-badge">${stepNumber}</span>
        <span>${stepsArray[i]}</span>
      </div>
    `;
  }

  htmlOutput += `</div>`;
  return htmlOutput;
};





var buildNutritionHTML = (nutritionObj) => {
  var htmlOutput = `<div class="nutrition-grid">`;
  var keys = Object.keys(nutritionObj);

  var iconsMap = {
    Calories: { icon: "🔥", bg: "#ffedd5" },
    Protein: { icon: "🏋️", bg: "#dbeafe" },
    Carbohydrates: { icon: "🌾", bg: "#fef3c7" },
    Fat: { icon: "💧", bg: "#fee2e2" },
    Fiber: { icon: "🌱", bg: "#dcfce7" },
    Sodium: { icon: "🧊", bg: "#fce7f3" }
  };

  for (var i = 0; i < keys.length; i++) {
    var currentKey = keys[i];
    var currentValue = nutritionObj[currentKey];
    var iconInfo = iconsMap[currentKey];

    htmlOutput += `
      <div class="nutri-card">
        <div class="nutri-left">
          <span class="nutri-icon" style="background-color: ${iconInfo.bg};">${iconInfo.icon}</span>
          <span>${currentKey}</span>
        </div>
        <strong>${currentValue}</strong>
      </div>
    `;
  }

  htmlOutput += `</div>`;
  return htmlOutput;
};

var buildTipsHTML = (tipsArray) => {
  var htmlOutput = `<div class="tips-box">`;

  for (var i = 0; i < tipsArray.length; i++) {
    htmlOutput += `
      <div class="tip-card">
        <span class="tip-check">✔</span>
        <span>${tipsArray[i]}</span>
      </div>
    `;
  }

  htmlOutput += `</div>`;
  return htmlOutput;
};





function renderRecipe(index) {
  var recipe = recipesList[index];

  document.getElementById("recipe-title").innerHTML = recipe.title;
  document.getElementById("recipe-desc").innerHTML = recipe.description;
  document.getElementById("recipe-rating").innerHTML = `
    <span class="star-icon">★</span>
    <strong>${recipe.rating}</strong>
    <span class="reviews-count">(${recipe.reviews} reviews)</span>
  `;
  document.getElementById("recipe-level").innerHTML = recipe.level;
  document.getElementById("recipe-cuisine").innerHTML = recipe.cuisine;
  document.getElementById("recipe-image").src = recipe.image;
  document.getElementById("recipe-image").alt = recipe.title;

  document.getElementById("prep-time").innerHTML = `${recipe.timing.prep} min`;
  document.getElementById("cook-time").innerHTML = `${recipe.timing.cook} min`;
  document.getElementById("servings").innerHTML = `${recipe.timing.servings} people`;

  var warningBox = document.getElementById("time-warning");
  var totalTime = Number(recipe.timing.prep) + Number(recipe.timing.cook);

  if (recipe.timing.prep > 45 || totalTime > 60) {
    warningBox.style.height = "auto";
    warningBox.style.padding = "14px 18px";
    warningBox.style.overflow = "visible";
  } else {
    warningBox.style.height = "0px";
    warningBox.style.padding = "0px";
    warningBox.style.overflow = "hidden";
  }

  switchTab(activeTab);
}

function switchTab(tabName) {
  activeTab = tabName;
  var recipe = recipesList[currentRecipeIndex];
  var contentArea = document.getElementById("tab-content-area");

  var allTabBtns = document.querySelectorAll(".tab-btn");
  for (var i = 0; i < allTabBtns.length; i++) {
    allTabBtns[i].classList.remove("active");
  }

  var selectedBtn = document.getElementById("btn-" + tabName);
  if (selectedBtn) {
    selectedBtn.classList.add("active");
  }

  switch (tabName) {
    case "ingredients":
      contentArea.innerHTML = buildIngredientsHTML(recipe.ingredients);
      break;

    case "instructions":
      contentArea.innerHTML = buildInstructionsHTML(recipe.instructions);
      break;

    case "nutrition":
      contentArea.innerHTML = buildNutritionHTML(recipe.nutrition);
      break;

    case "tips":
      contentArea.innerHTML = buildTipsHTML(recipe.tips);
      break;

    default:
      contentArea.innerHTML = buildIngredientsHTML(recipe.ingredients);
  }
}

function getRandomRecipe() {
  var newIndex;

  do {
    newIndex = Math.floor(Math.random() * recipesList.length);
  } while (newIndex === currentRecipeIndex && recipesList.length > 1);

  currentRecipeIndex = newIndex;
  renderRecipe(currentRecipeIndex);
}





function setupEvents() {
  var tabButtons = document.querySelectorAll(".tab-btn");
  for (var i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener("click", function () {
      var targetTab = this.getAttribute("data-tab");
      switchTab(targetTab);
    });
  }

  var tryBtn = document.getElementById("try-another-btn");
  if (tryBtn) {
    tryBtn.addEventListener("click", function () {
      getRandomRecipe();
    });
  }
}

setupEvents();
renderRecipe(currentRecipeIndex);