var meals = [
    {
        name: "Classic Beef Burger",
        description : "Juicy homemade burger with all the fixings",
        type : {
            difficulty: "Easy",
            nation : "American",
        },
        image : "img/classic-beef-burger.jpg",
        rate : {
            rate : 4.6,
            reviews : "(421)"
        },
        information : {
            prepTime : "15 mins",
            cookTime : "20 mins",
            servings : "4 people"
        },
        ingredients : [
            "1 lb ground beef",
            "4 burger buns",
            "slices of cheddar cheese",
            "lettuce leaves",
            "sliced tomatoes",
            "sliced onions",
            "pickles",
            "ketchup",
            "mustard"
        ],
        instructions : [
            "1. Preheat the grill to medium-high heat.",
            "2. Season the ground beef with salt and pepper.",
            "3. Form the beef into 4 patties.",
            "4. Grill the patties for 4-5 minutes on each side.",
            "5. Toast the burger buns on the grill.",
            "6. Assemble the burgers with the grilled patties and desired toppings."
        ],
        nutrition : {
            calories : 550,
            fat : "30g",
            protein : "35g",
            carbs : "40g",
            fiber : "3g",
            sodium : "800mg"
        },
        chifTips : [
            "For extra flavor, mix in some Worcestershire sauce or minced garlic into the ground beef before forming the patties.",
            "Let the patties rest for a few minutes after grilling to retain their juices.",
            "Experiment with different cheese varieties and toppings to customize your burger."
        ]
    },
    {
        name: "Creamy Chicken Alfredo",
        description : "Rich and velvety fettuccine pasta with grilled chicken breast",
        type : {
            difficulty: "Medium",
            nation : "Italian",
        },
        image : "img/chicken-alfredo.jpg",
        rate : {
            rate : 4.8,
            reviews : "(312)"
        },
        information : {
            prepTime : "10 mins",
            cookTime : "20 mins",
            servings : "2 people"
        },
        ingredients : [
            "8 oz fettuccine pasta",
            "2 chicken breasts, sliced",
            "1 cup heavy cream",
            "1/2 cup grated parmesan cheese",
            "2 cloves garlic, minced",
            "2 tbsp butter",
            "Salt and black pepper to taste",
            "Fresh parsley for garnish"
        ],
        instructions : [
            "1. Cook the fettuccine pasta according to package instructions.",
            "2. Melt butter in a skillet over medium heat and cook the chicken until golden and done.",
            "3. Remove chicken, then add minced garlic to the same skillet and sauté for 1 minute.",
            "4. Pour in heavy cream and bring to a simmer, then stir in the parmesan cheese until smooth.",
            "5. Toss the drained pasta and cooked chicken into the Alfredo sauce.",
            "6. Garnish with chopped fresh parsley and serve hot."
        ],
        nutrition : {
            calories : 720,
            fat : "42g",
            protein : "48g",
            carbs : "38g",
            fiber : "2g",
            sodium : "650mg"
        },
        chifTips : [
            "Reserve a splash of pasta water before draining; use it to thin out the sauce if it gets too thick.",
            "For a lighter twist, you can substitute half of the heavy cream with whole milk or chicken broth."
        ]
    },
    {
        name: "Classic Margherita Pizza",
        description : "Simple and elegant pizza topped with fresh mozzarella and basil",
        type : {
            difficulty: "Medium",
            nation : "Italian",
        },
        image : "img/margherita-pizza.jpg",
        rate : {
            rate : 4.7,
            reviews : "(185)"
        },
        information : {
            prepTime : "20 mins",
            cookTime : "12 mins",
            servings : "3 people"
        },
        ingredients : [
            "1 pre-made pizza dough ball",
            "1/2 cup tomato sauce",
            "1 cup fresh mozzarella cheese, sliced",
            "Fresh basil leaves",
            "1 tbsp olive oil",
            "Salt to taste"
        ],
        instructions : [
            "1. Preheat your oven to 450°F (230°C) and grease a pizza tray.",
            "2. Roll and stretch out the pizza dough onto the prepared tray.",
            "3. Spread an even layer of tomato sauce over the dough, leaving a small border.",
            "4. Arrange the fresh mozzarella slices evenly on top of the sauce.",
            "5. Bake for 10-12 minutes or until the crust is golden and cheese is bubbly.",
            "6. Top with fresh basil leaves and a drizzle of olive oil right out of the oven."
        ],
        nutrition : {
            calories : 410,
            fat : "14g",
            protein : "16g",
            carbs : "52g",
            fiber : "3g",
            sodium : "710mg"
        },
        chifTips : [
            "Pat the fresh mozzarella dry with a paper towel before adding it to prevent a soggy pizza crust.",
            "Using a preheated pizza stone yields an incredibly crispy, restaurant-quality crust."
        ]
    },
    {
        name: "Spicy Beef Tacos",
        description : "Flavorful Mexican street tacos loaded with seasoned beef and fresh salsa",
        type : {
            difficulty: "Easy",
            nation : "Mexican",
        },
        image : "img/spicy-beef-tacos.jpg",
        rate : {
            rate : 4.9,
            reviews : "(510)"
        },
        information : {
            prepTime : "10 mins",
            cookTime : "15 mins",
            servings : "4 people"
        },
        ingredients : [
            "1 lb ground beef",
            "1 tbsp taco seasoning mix",
            "8 small corn tortillas",
            "1/2 cup diced white onions",
            "1/2 cup fresh cilantro, chopped",
            "Lime wedges for serving",
            "Salsa or hot sauce"
        ],
        instructions : [
            "1. Brown the ground beef in a skillet over medium heat, draining any excess fat.",
            "2. Stir in the taco seasoning and 1/4 cup of water, simmering for 5 minutes.",
            "3. Warm the corn tortillas in a dry skillet for 30 seconds on each side.",
            "4. Fill each tortilla with a generous spoonful of the seasoned beef.",
            "5. Top with diced onions, fresh cilantro, and a drizzle of your favorite salsa.",
            "6. Serve immediately with fresh lime wedges on the side."
        ],
        nutrition : {
            calories : 380,
            fat : "18g",
            protein : "28g",
            carbs : "26g",
            fiber : "4g",
            sodium : "620mg"
        },
        chifTips : [
            "Double up on the tortillas for each taco to prevent them from breaking apart while eating.",
            "Squeeze fresh lime juice directly onto the beef just before serving to brighten up the heavy spices."
        ]
    },
    {
        name: "Vegetarian Stir-Fry Noodles",
        description : "Quick and healthy noodles tossed with crisp vegetables and savory soy sauce",
        type : {
            difficulty: "Easy",
            nation : "Asian",
        },
        image : "img/vegetable-stir-fry.jpg",
        rate : {
            rate : 4.5,
            reviews : "(198)"
        },
        information : {
            prepTime : "15 mins",
            cookTime : "10 mins",
            servings : "2 people"
        },
        ingredients : [
            "6 oz stir-fry or lo mein noodles",
            "1 cup broccoli florets",
            "1 bell pepper, thinly sliced",
            "1 carrot, julienned",
            "3 tbsp soy sauce",
            "1 tbsp sesame oil",
            "1 tbsp honey or maple syrup",
            "1 tsp minced ginger"
        ],
        instructions : [
            "1. Cook noodles according to package instructions, drain and set aside.",
            "2. In a small bowl, whisk together soy sauce, sesame oil, honey, and minced ginger.",
            "3. Heat a large skillet or wok over high heat and add a splash of oil.",
            "4. Stir-fry the broccoli, bell pepper, and carrot for 4-5 minutes until tender-crisp.",
            "5. Add the cooked noodles and the prepared sauce to the pan.",
            "6. Toss everything continuously for 2 minutes until fully coated and steaming hot."
        ],
        nutrition : {
            calories : 340,
            fat : "8g",
            protein : "10g",
            carbs : "58g",
            fiber : "5g",
            sodium : "890mg"
        },
        chifTips : [
            "Make sure your pan is incredibly hot before dropping in the veggies to get that authentic smoky stir-fry flavor.",
            "To add protein, toss in cubed tofu, edamame, or scrambled eggs at the very end."
        ]
    },
    {
        name: "Pan-Seared Salmon",
        description : "Perfectly flaky salmon fillets with a crispy skin and garlic butter glaze",
        type : {
            difficulty: "Medium",
            nation : "Mediterranean",
        },
        image : "img/pan-seared-salmon.jpg",
        rate : {
            rate : 4.9,
            reviews : "(274)"
        },
        information : {
            prepTime : "5 mins",
            cookTime : "10 mins",
            servings : "2 people"
        },
        ingredients : [
            "2 salmon fillets (skin-on)",
            "1 tbsp olive oil",
            "2 tbsp butter",
            "2 cloves garlic, crushed",
            "1 tbsp fresh lemon juice",
            "Salt and pepper to taste"
        ],
        instructions : [
            "1. Pat the salmon fillets completely dry with a paper towel and season with salt and pepper.",
            "2. Heat olive oil in a non-stick skillet over medium-high heat until shimmering.",
            "3. Place salmon skin-side down in the pan and press gently with a spatula for 10 seconds.",
            "4. Cook undisturbed for 4-5 minutes until the skin is exceptionally crispy.",
            "5. Flip the fillets, add butter and crushed garlic to the pan, and spoon the melted butter over the fish.",
            "6. Cook for another 3-4 minutes, remove from heat, and finish with a squeeze of fresh lemon juice."
        ],
        nutrition : {
            calories : 420,
            fat : "28g",
            protein : "34g",
            carbs : "1g",
            fiber : "0g",
            sodium : "310mg"
        },
        chifTips : [
            "Moisture is the enemy of a crispy crust! Ensuring the salmon skin is bone-dry before it hits the oil is key.",
            "Don't play with the fish while it sears skin-side down; letting it sit creates that beautiful, un-broken sear."
        ]
    }
];



var mealName = document.getElementById("recipe-name");
var mealDescription = document.getElementById("recipe-description");
var mealImage = document.getElementById("recipe-image");
var mealDifficulty = document.getElementById("difficulty-badge");
var mealNation = document.getElementById("category-badge");
var rate = document.getElementById("rating-average");
var reviews = document.getElementById("rating-quantity");
var prepTime = document.getElementById("prep-time-display");
var cookTime = document.getElementById("cook-time-display");
var servings = document.getElementById("servings-display");
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instructions-list");
var calories = document.getElementById("calories-value");
var fat = document.getElementById("fat-value");
var protein = document.getElementById("protein-value");
var carbs = document.getElementById("carbs-value");
var chefTipsList = document.getElementById("tips-list");

function displayMeal() {

const randomIndex = Math.floor(Math.random() * meals.length);
const randomMeal = meals[randomIndex];


mealName.innerHTML = randomMeal.name;
mealDescription.innerHTML = randomMeal.description;
mealDifficulty.innerHTML = randomMeal.type.difficulty;
mealNation.innerHTML = randomMeal.type.nation;
mealImage.src = randomMeal.image;
rate.innerHTML = randomMeal.rate.rate;
reviews.innerHTML = randomMeal.rate.reviews;
prepTime.innerHTML = randomMeal.information.prepTime;
cookTime.innerHTML = randomMeal.information.cookTime;
servings.innerHTML = randomMeal.information.servings;

ingredientsList.innerHTML =`` ;
instructionsList.innerHTML = ``;
chefTipsList.innerHTML = ``;

for (var i = 0 ; i < randomMeal.ingredients.length; i++) {
    ingredientsList.innerHTML += `<li class="d-flex align-items-start">
                    <div class="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" style="width: 24px; height: 24px; font-size: 12px; font-weight: bold;">
                      ${i + 1}
                    </div>
                    <span class="text-dark fs-6">${randomMeal.ingredients[i]}</span>
                  </li>`
};

for (var i = 0 ; i < randomMeal.instructions.length; i++) {
    instructionsList.innerHTML += `<div class="d-flex align-items-start">
                  <div class="bg-warning text-white rounded-4 d-flex align-items-center justify-content-center me-4 flex-shrink-0" style="width: 48px; height: 48px; font-size: 20px; font-weight: bold;">
                    ${i + 1}
                  </div>
                  <div class="flex-grow-1 pt-2">
                    <p class="text-dark mb-0 fs-6">${randomMeal.instructions[i]}</p>
                  </div>
                </div>`
};

calories.innerHTML = randomMeal.nutrition.calories;
fat.innerHTML = randomMeal.nutrition.fat;
protein.innerHTML = randomMeal.nutrition.protein;
carbs.innerHTML = randomMeal.nutrition.carbs;

for (var i = 0 ; i < randomMeal.chifTips.length; i++) {
    chefTipsList.innerHTML += `<div class="d-flex align-items-start p-3 bg-warning-subtle bg-opacity-25 rounded-3 border-start border-warning border-4">
                  <i class="fa-solid fa-check-circle text-warning fs-5 me-3 mt-1"></i>
                  <p class="text-dark mb-0 fs-6">${randomMeal.chifTips[i]}</p>
                </div>`

};

}

displayMeal();




