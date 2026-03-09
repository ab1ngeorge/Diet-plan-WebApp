/* ============================================
   NutriPlan - Enhanced Application Logic
   ============================================ */

// MEAL DATABASE (~70+ meals)
const MEALS_DB = {
    breakfast: [
        { name: "Scrambled Eggs & Avocado Toast", desc: "Fluffy eggs on whole grain toast with mashed avocado", ingredients: ["2 eggs", "Whole grain bread", "½ avocado", "Cherry tomatoes"], cal: 420, protein: 22, carbs: 35, fat: 22, fiber: 6, diet: ["non-vegetarian"], prepTime: 10 },
        { name: "Greek Yogurt Protein Bowl", desc: "Creamy yogurt with granola, berries and honey", ingredients: ["Greek yogurt (200g)", "Granola (40g)", "Mixed berries", "Honey drizzle"], cal: 380, protein: 20, carbs: 48, fat: 12, fiber: 4, diet: ["non-vegetarian", "vegetarian"], prepTime: 5 },
        { name: "Chicken Sausage Wrap", desc: "Whole wheat wrap with chicken sausage and veggies", ingredients: ["Whole wheat tortilla", "Chicken sausage (2)", "Bell peppers", "Spinach"], cal: 450, protein: 28, carbs: 38, fat: 18, fiber: 5, diet: ["non-vegetarian"], prepTime: 15 },
        { name: "Smoked Salmon Bagel", desc: "Whole grain bagel with smoked salmon and cream cheese", ingredients: ["Whole grain bagel", "Smoked salmon (60g)", "Light cream cheese", "Capers"], cal: 400, protein: 24, carbs: 42, fat: 14, fiber: 3, diet: ["non-vegetarian"], prepTime: 8 },
        { name: "Turkey & Egg Muffin", desc: "English muffin with turkey, egg, and cheese", ingredients: ["English muffin", "Turkey slice", "Fried egg", "Cheddar slice"], cal: 380, protein: 26, carbs: 32, fat: 16, fiber: 2, diet: ["non-vegetarian"], prepTime: 10 },
        { name: "Overnight Oats", desc: "Chilled oats with chia seeds, almond milk and fruits", ingredients: ["Rolled oats (60g)", "Almond milk", "Chia seeds (15g)", "Banana", "Blueberries"], cal: 360, protein: 12, carbs: 55, fat: 10, fiber: 8, diet: ["vegetarian", "vegan"], prepTime: 5 },
        { name: "Paneer Paratha", desc: "Whole wheat stuffed flatbread with spiced cottage cheese", ingredients: ["Whole wheat flour", "Paneer (80g)", "Spices", "Yogurt (side)"], cal: 440, protein: 18, carbs: 45, fat: 20, fiber: 4, diet: ["vegetarian"], prepTime: 20 },
        { name: "Veggie Omelette", desc: "3-egg omelette with mushrooms, peppers and cheese", ingredients: ["3 eggs", "Mushrooms", "Bell peppers", "Cheese (30g)", "Spinach"], cal: 400, protein: 28, carbs: 8, fat: 28, fiber: 3, diet: ["vegetarian"], prepTime: 10 },
        { name: "Banana Smoothie Bowl", desc: "Thick smoothie topped with granola and seeds", ingredients: ["2 bananas", "Protein powder", "Almond butter", "Granola", "Hemp seeds"], cal: 420, protein: 18, carbs: 58, fat: 14, fiber: 6, diet: ["vegetarian", "vegan"], prepTime: 5 },
        { name: "Idli Sambar", desc: "Steamed rice cakes with lentil soup and chutney", ingredients: ["Idli (4 pcs)", "Sambar", "Coconut chutney", "Ghee"], cal: 350, protein: 10, carbs: 60, fat: 8, fiber: 5, diet: ["vegetarian"], prepTime: 25 },
        { name: "Acai Berry Bowl", desc: "Blended acai with tropical fruits and coconut", ingredients: ["Acai puree", "Mango", "Banana", "Coconut flakes", "Granola"], cal: 380, protein: 8, carbs: 62, fat: 12, fiber: 7, diet: ["vegan"], prepTime: 5 },
        { name: "Tofu Scramble", desc: "Seasoned crumbled tofu with veggies and herbs", ingredients: ["Firm tofu (200g)", "Bell peppers", "Spinach", "Turmeric", "Whole grain toast"], cal: 350, protein: 22, carbs: 30, fat: 16, fiber: 5, diet: ["vegan"], prepTime: 12 },
        { name: "Peanut Butter Banana Toast", desc: "Whole grain toast with PB, banana and chia", ingredients: ["Whole grain bread (2)", "Peanut butter (2 tbsp)", "Banana", "Chia seeds"], cal: 420, protein: 14, carbs: 52, fat: 18, fiber: 7, diet: ["vegan"], prepTime: 5 },
        { name: "Poha with Peanuts", desc: "Flattened rice with peanuts, peas and spices", ingredients: ["Poha (100g)", "Peanuts", "Onion", "Green peas", "Turmeric", "Lemon"], cal: 340, protein: 10, carbs: 52, fat: 10, fiber: 4, diet: ["vegan"], prepTime: 15 },
        { name: "Puttu & Kadala Curry", desc: "Steamed rice cylinders with black chickpea curry and banana", ingredients: ["Rice flour puttu", "Black chickpeas (100g)", "Coconut", "Banana", "Spices"], cal: 380, protein: 14, carbs: 58, fat: 10, fiber: 8, diet: ["vegan"], prepTime: 20 },
        { name: "Appam & Vegetable Stew", desc: "Lace-edged rice hoppers with creamy coconut vegetable stew", ingredients: ["Appam (3 pcs)", "Mixed vegetables", "Coconut milk", "Curry leaves", "Green chili"], cal: 400, protein: 10, carbs: 56, fat: 16, fiber: 5, diet: ["vegetarian"], prepTime: 25 },
        { name: "Dosa & Sambar", desc: "Crispy rice-lentil crepe with lentil soup and coconut chutney", ingredients: ["Dosa (2 pcs)", "Sambar", "Coconut chutney", "Ghee"], cal: 360, protein: 12, carbs: 54, fat: 10, fiber: 6, diet: ["vegetarian", "vegan"], prepTime: 20 },
        { name: "Kerala Parotta & Egg Curry", desc: "Layered flaky flatbread with spiced egg curry", ingredients: ["Kerala parotta (2)", "Eggs (2)", "Coconut milk gravy", "Onion", "Spices"], cal: 480, protein: 18, carbs: 48, fat: 24, fiber: 3, diet: ["non-vegetarian"], prepTime: 25 },
        { name: "Upma & Pazham", desc: "Semolina upma with cashews, curry leaves and ripe banana", ingredients: ["Semolina (80g)", "Cashews", "Curry leaves", "Mustard seeds", "Banana"], cal: 320, protein: 8, carbs: 50, fat: 10, fiber: 4, diet: ["vegetarian"], prepTime: 15 },
    ],
    lunch: [
        { name: "Grilled Chicken Quinoa Bowl", desc: "Herb-grilled chicken breast with quinoa and roasted vegetables", ingredients: ["Chicken breast (150g)", "Quinoa (100g)", "Broccoli", "Sweet potato", "Olive oil"], cal: 550, protein: 42, carbs: 50, fat: 18, fiber: 7, diet: ["non-vegetarian"], prepTime: 25 },
        { name: "Salmon & Brown Rice", desc: "Pan-seared salmon fillet with brown rice and veggies", ingredients: ["Salmon fillet (140g)", "Brown rice (120g)", "Asparagus", "Lemon", "Dill"], cal: 580, protein: 38, carbs: 52, fat: 22, fiber: 5, diet: ["non-vegetarian"], prepTime: 20 },
        { name: "Turkey Lettuce Wraps", desc: "Seasoned ground turkey in crispy lettuce cups", ingredients: ["Ground turkey (150g)", "Lettuce cups", "Water chestnuts", "Soy sauce", "Ginger"], cal: 400, protein: 35, carbs: 18, fat: 20, fiber: 3, diet: ["non-vegetarian"], prepTime: 15 },
        { name: "Chicken Tikka with Roti", desc: "Spiced grilled chicken with whole wheat flatbread", ingredients: ["Chicken thigh (150g)", "Yogurt marinade", "Whole wheat roti (2)", "Onion salad", "Mint chutney"], cal: 520, protein: 38, carbs: 45, fat: 18, fiber: 5, diet: ["non-vegetarian"], prepTime: 30 },
        { name: "Tuna Poke Bowl", desc: "Fresh tuna with rice, edamame and avocado", ingredients: ["Tuna (120g)", "Sushi rice (100g)", "Edamame", "Avocado", "Sesame seeds"], cal: 500, protein: 34, carbs: 48, fat: 18, fiber: 6, diet: ["non-vegetarian"], prepTime: 15 },
        { name: "Egg Fried Rice", desc: "Stir-fried rice with eggs and mixed vegetables", ingredients: ["Brown rice (150g)", "2 eggs", "Mixed veggies", "Soy sauce", "Sesame oil"], cal: 480, protein: 20, carbs: 62, fat: 16, fiber: 4, diet: ["non-vegetarian"], prepTime: 15 },
        { name: "Paneer Butter Masala & Rice", desc: "Rich tomato-based curry with cottage cheese and basmati rice", ingredients: ["Paneer (100g)", "Basmati rice (120g)", "Tomato gravy", "Cream", "Spices"], cal: 560, protein: 22, carbs: 58, fat: 26, fiber: 4, diet: ["vegetarian"], prepTime: 30 },
        { name: "Mediterranean Falafel Bowl", desc: "Crispy falafel with hummus, tabbouleh and pita", ingredients: ["Falafel (4 pcs)", "Hummus", "Tabbouleh", "Pita bread", "Tahini"], cal: 520, protein: 18, carbs: 60, fat: 22, fiber: 9, diet: ["vegetarian", "vegan"], prepTime: 20 },
        { name: "Caprese Pasta", desc: "Whole wheat pasta with fresh mozzarella and tomatoes", ingredients: ["Whole wheat pasta (100g)", "Mozzarella (60g)", "Cherry tomatoes", "Basil", "Olive oil"], cal: 500, protein: 20, carbs: 58, fat: 20, fiber: 6, diet: ["vegetarian"], prepTime: 20 },
        { name: "Dal Tadka & Brown Rice", desc: "Tempered yellow lentils with brown rice", ingredients: ["Yellow dal (80g dry)", "Brown rice (120g)", "Ghee", "Cumin", "Garlic", "Coriander"], cal: 480, protein: 18, carbs: 72, fat: 12, fiber: 10, diet: ["vegetarian"], prepTime: 25 },
        { name: "Black Bean Burrito Bowl", desc: "Spiced black beans with rice, corn, and salsa", ingredients: ["Black beans (120g)", "Brown rice (100g)", "Corn", "Avocado", "Salsa", "Lime"], cal: 520, protein: 20, carbs: 72, fat: 16, fiber: 14, diet: ["vegan"], prepTime: 15 },
        { name: "Tofu Stir-Fry & Noodles", desc: "Crispy tofu with vegetables and rice noodles", ingredients: ["Firm tofu (150g)", "Rice noodles (100g)", "Broccoli", "Bell peppers", "Soy sauce"], cal: 480, protein: 24, carbs: 55, fat: 18, fiber: 6, diet: ["vegan"], prepTime: 20 },
        { name: "Chickpea Curry & Jeera Rice", desc: "Spiced chickpea curry with cumin rice", ingredients: ["Chickpeas (120g)", "Basmati rice (100g)", "Tomato", "Onion", "Cumin", "Spices"], cal: 500, protein: 18, carbs: 70, fat: 14, fiber: 12, diet: ["vegan"], prepTime: 25 },
        { name: "Lentil Soup & Bread", desc: "Hearty red lentil soup with crusty bread", ingredients: ["Red lentils (100g)", "Carrots", "Celery", "Whole grain bread (2)", "Olive oil"], cal: 450, protein: 20, carbs: 65, fat: 12, fiber: 12, diet: ["vegan"], prepTime: 30 },
        { name: "Kerala Fish Curry & Rice", desc: "Fish simmered in tangy coconut-tamarind gravy with matta rice", ingredients: ["Fish (150g)", "Matta rice (120g)", "Coconut milk", "Tamarind", "Curry leaves", "Kodampuli"], cal: 520, protein: 34, carbs: 52, fat: 18, fiber: 4, diet: ["non-vegetarian"], prepTime: 30 },
        { name: "Kerala Chicken Curry & Appam", desc: "Spiced chicken in rich coconut gravy with soft rice hoppers", ingredients: ["Chicken (150g)", "Appam (3 pcs)", "Coconut milk", "Onion", "Ginger", "Garam masala"], cal: 540, protein: 36, carbs: 50, fat: 20, fiber: 3, diet: ["non-vegetarian"], prepTime: 35 },
        { name: "Sambar Rice (Sadya Style)", desc: "Kerala-style rice with lentil-vegetable stew, papad and pickle", ingredients: ["Matta rice (120g)", "Toor dal (60g)", "Drumstick", "Ash gourd", "Papad", "Mango pickle"], cal: 480, protein: 16, carbs: 72, fat: 12, fiber: 10, diet: ["vegetarian"], prepTime: 30 },
        { name: "Avial & Rice", desc: "Mixed vegetables in coconut-yogurt gravy with rice", ingredients: ["Mixed vegetables", "Coconut paste", "Yogurt", "Curry leaves", "Matta rice (120g)", "Coconut oil"], cal: 440, protein: 12, carbs: 62, fat: 16, fiber: 8, diet: ["vegetarian"], prepTime: 30 },
        { name: "Meen Pollichathu", desc: "Fish marinated in spices, wrapped and cooked in banana leaf with rice", ingredients: ["Fish (150g)", "Banana leaf", "Coconut paste", "Matta rice (120g)", "Onion", "Spices"], cal: 500, protein: 32, carbs: 48, fat: 18, fiber: 4, diet: ["non-vegetarian"], prepTime: 35 },
    ],
    dinner: [
        { name: "Herb Roasted Chicken & Veggies", desc: "Oven-roasted chicken thigh with seasonal vegetables", ingredients: ["Chicken thigh (150g)", "Zucchini", "Bell peppers", "Sweet potato", "Rosemary", "Olive oil"], cal: 480, protein: 36, carbs: 32, fat: 22, fiber: 6, diet: ["non-vegetarian"], prepTime: 35 },
        { name: "Grilled Fish Tacos", desc: "Soft tortillas with grilled white fish and slaw", ingredients: ["White fish (140g)", "Corn tortillas (3)", "Cabbage slaw", "Lime crema", "Cilantro"], cal: 440, protein: 32, carbs: 40, fat: 16, fiber: 4, diet: ["non-vegetarian"], prepTime: 20 },
        { name: "Lean Beef Stir-Fry", desc: "Sliced beef with broccoli and brown rice", ingredients: ["Lean beef (130g)", "Broccoli", "Brown rice (100g)", "Ginger", "Garlic", "Soy sauce"], cal: 500, protein: 38, carbs: 45, fat: 18, fiber: 5, diet: ["non-vegetarian"], prepTime: 20 },
        { name: "Chicken Soup & Garlic Bread", desc: "Hearty chicken vegetable soup with toasted garlic bread", ingredients: ["Chicken breast (100g)", "Carrots", "Celery", "Noodles", "Garlic bread (2 slices)"], cal: 420, protein: 28, carbs: 45, fat: 14, fiber: 4, diet: ["non-vegetarian"], prepTime: 30 },
        { name: "Shrimp Pasta", desc: "Garlic shrimp with whole wheat penne in olive oil", ingredients: ["Shrimp (120g)", "Whole wheat penne (100g)", "Garlic", "Cherry tomatoes", "Parsley", "Olive oil"], cal: 460, protein: 30, carbs: 50, fat: 16, fiber: 5, diet: ["non-vegetarian"], prepTime: 20 },
        { name: "Palak Paneer & Naan", desc: "Creamy spinach curry with cottage cheese and naan bread", ingredients: ["Paneer (100g)", "Spinach (200g)", "Cream", "Garlic naan", "Spices"], cal: 500, protein: 22, carbs: 42, fat: 26, fiber: 6, diet: ["vegetarian"], prepTime: 30 },
        { name: "Mushroom Risotto", desc: "Creamy arborio rice with wild mushrooms and parmesan", ingredients: ["Arborio rice (100g)", "Mixed mushrooms", "Parmesan (30g)", "Vegetable broth", "White wine"], cal: 480, protein: 16, carbs: 62, fat: 18, fiber: 3, diet: ["vegetarian"], prepTime: 30 },
        { name: "Veggie Pizza", desc: "Whole wheat crust pizza with vegetables and cheese", ingredients: ["Whole wheat crust", "Mozzarella (80g)", "Bell peppers", "Mushrooms", "Olives", "Tomato sauce"], cal: 500, protein: 20, carbs: 55, fat: 22, fiber: 5, diet: ["vegetarian"], prepTime: 25 },
        { name: "Chole Roti", desc: "Spiced chickpea curry with whole wheat flatbread", ingredients: ["Chickpeas (120g)", "Whole wheat roti (2)", "Onion", "Tomato", "Spices"], cal: 460, protein: 18, carbs: 65, fat: 14, fiber: 12, diet: ["vegetarian", "vegan"], prepTime: 25 },
        { name: "Thai Green Curry & Rice", desc: "Coconut-based green curry with tofu and vegetables", ingredients: ["Tofu (150g)", "Coconut milk", "Green curry paste", "Bamboo shoots", "Jasmine rice (100g)"], cal: 500, protein: 20, carbs: 52, fat: 24, fiber: 5, diet: ["vegan"], prepTime: 25 },
        { name: "Stuffed Bell Peppers", desc: "Peppers filled with quinoa, black beans and corn", ingredients: ["Bell peppers (2)", "Quinoa (80g)", "Black beans", "Corn", "Tomato sauce", "Spices"], cal: 420, protein: 18, carbs: 58, fat: 12, fiber: 12, diet: ["vegan"], prepTime: 35 },
        { name: "Vegetable Biryani", desc: "Aromatic rice with mixed vegetables and spices", ingredients: ["Basmati rice (120g)", "Mixed veggies", "Saffron", "Fried onions", "Mint", "Spices"], cal: 460, protein: 12, carbs: 72, fat: 14, fiber: 6, diet: ["vegan"], prepTime: 40 },
        { name: "Sweet Potato Buddha Bowl", desc: "Roasted sweet potato with greens, avocado and tahini", ingredients: ["Sweet potato (200g)", "Kale", "Avocado", "Chickpeas", "Tahini dressing"], cal: 480, protein: 16, carbs: 60, fat: 20, fiber: 12, diet: ["vegan"], prepTime: 30 },
        { name: "Kerala Prawn Curry & Rice", desc: "Prawns in spiced coconut milk gravy with steamed rice", ingredients: ["Prawns (150g)", "Coconut milk", "Matta rice (120g)", "Curry leaves", "Shallots", "Turmeric"], cal: 480, protein: 30, carbs: 50, fat: 16, fiber: 3, diet: ["non-vegetarian"], prepTime: 25 },
        { name: "Kappa & Fish Curry", desc: "Boiled tapioca with tangy Kerala-style fish curry", ingredients: ["Tapioca (200g)", "Fish (120g)", "Coconut", "Kodampuli", "Curry leaves", "Chili"], cal: 460, protein: 24, carbs: 60, fat: 14, fiber: 4, diet: ["non-vegetarian"], prepTime: 30 },
        { name: "Olan & Rice", desc: "Ash gourd and cowpea in gentle coconut milk curry with rice", ingredients: ["Ash gourd (150g)", "Cowpeas (60g)", "Coconut milk", "Curry leaves", "Matta rice (120g)"], cal: 380, protein: 12, carbs: 58, fat: 10, fiber: 8, diet: ["vegetarian", "vegan"], prepTime: 25 },
        { name: "Thoran & Chapati", desc: "Dry Kerala-style vegetable stir-fry with coconut and chapati", ingredients: ["Cabbage/Beans (200g)", "Coconut (grated)", "Curry leaves", "Mustard seeds", "Chapati (3)"], cal: 400, protein: 12, carbs: 52, fat: 16, fiber: 8, diet: ["vegetarian", "vegan"], prepTime: 20 },
        { name: "Erissery & Rice", desc: "Pumpkin and lentil coconut curry with rice", ingredients: ["Pumpkin (150g)", "Toor dal (60g)", "Coconut paste", "Matta rice (120g)", "Curry leaves"], cal: 420, protein: 14, carbs: 64, fat: 12, fiber: 10, diet: ["vegetarian", "vegan"], prepTime: 30 },
    ],
    snack: [
        { name: "Boiled Eggs & Fruit", desc: "High-protein snack with seasonal fruit", ingredients: ["2 boiled eggs", "Apple or banana"], cal: 220, protein: 14, carbs: 22, fat: 10, fiber: 3, diet: ["non-vegetarian"], prepTime: 10 },
        { name: "Chicken Jerky & Nuts", desc: "Protein-packed jerky with mixed nuts", ingredients: ["Chicken jerky (40g)", "Mixed nuts (25g)"], cal: 240, protein: 20, carbs: 10, fat: 14, fiber: 2, diet: ["non-vegetarian"], prepTime: 0 },
        { name: "Trail Mix & Dark Chocolate", desc: "Almonds, cashews, raisins with dark chocolate", ingredients: ["Mixed nuts (30g)", "Dark chocolate (20g)", "Raisins"], cal: 250, protein: 8, carbs: 24, fat: 16, fiber: 3, diet: ["vegetarian", "vegan"], prepTime: 0 },
        { name: "Cottage Cheese & Berries", desc: "Creamy paneer cubes with fresh berries", ingredients: ["Cottage cheese (80g)", "Blueberries", "Strawberries"], cal: 180, protein: 14, carbs: 16, fat: 6, fiber: 2, diet: ["vegetarian"], prepTime: 5 },
        { name: "Protein Smoothie", desc: "Blended shake with whey protein, banana and milk", ingredients: ["Whey protein (1 scoop)", "Banana", "Milk (200ml)", "Peanut butter (1 tbsp)"], cal: 300, protein: 28, carbs: 30, fat: 10, fiber: 2, diet: ["vegetarian"], prepTime: 5 },
        { name: "Yogurt Parfait", desc: "Layered yogurt with granola and honey", ingredients: ["Greek yogurt (150g)", "Granola (30g)", "Honey", "Mixed berries"], cal: 260, protein: 16, carbs: 34, fat: 6, fiber: 2, diet: ["vegetarian"], prepTime: 5 },
        { name: "Hummus & Veggie Sticks", desc: "Creamy hummus with carrot and cucumber sticks", ingredients: ["Hummus (60g)", "Carrot sticks", "Cucumber", "Bell pepper strips"], cal: 180, protein: 6, carbs: 20, fat: 8, fiber: 5, diet: ["vegan"], prepTime: 5 },
        { name: "Roasted Chickpeas", desc: "Crunchy spiced chickpeas - high fiber snack", ingredients: ["Chickpeas (80g)", "Olive oil", "Paprika", "Garlic powder"], cal: 200, protein: 10, carbs: 28, fat: 6, fiber: 8, diet: ["vegan"], prepTime: 25 },
        { name: "Banana & Almond Butter", desc: "Sliced banana with almond butter drizzle", ingredients: ["Banana", "Almond butter (2 tbsp)"], cal: 280, protein: 7, carbs: 34, fat: 15, fiber: 5, diet: ["vegan"], prepTime: 2 },
        { name: "Energy Date Balls", desc: "No-bake energy bites with dates and oats", ingredients: ["Dates (4)", "Oats (30g)", "Cocoa powder", "Coconut flakes"], cal: 220, protein: 5, carbs: 38, fat: 8, fiber: 4, diet: ["vegan"], prepTime: 10 },
        { name: "Fresh Fruit Plate", desc: "Seasonal fruit mix with lime", ingredients: ["Apple", "Orange", "Grapes", "Pomegranate", "Lime"], cal: 180, protein: 3, carbs: 44, fat: 1, fiber: 6, diet: ["vegan", "vegetarian"], prepTime: 5 },
        { name: "Mixed Sprouts Chaat", desc: "Sprouted moong with onion, tomato and spices", ingredients: ["Sprouted moong (80g)", "Onion", "Tomato", "Lemon", "Chaat masala"], cal: 160, protein: 10, carbs: 24, fat: 2, fiber: 6, diet: ["vegan"], prepTime: 10 },
        { name: "Banana Chips (Ethakka Upperi)", desc: "Crispy thin-sliced raw banana fried in coconut oil", ingredients: ["Raw banana (1)", "Coconut oil", "Turmeric", "Salt"], cal: 200, protein: 2, carbs: 28, fat: 10, fiber: 3, diet: ["vegan"], prepTime: 15 },
        { name: "Parippu Vada", desc: "Crispy lentil fritters with curry leaves and spices", ingredients: ["Chana dal (80g)", "Onion", "Curry leaves", "Green chili", "Ginger"], cal: 220, protein: 12, carbs: 26, fat: 8, fiber: 6, diet: ["vegan"], prepTime: 20 },
        { name: "Unniyappam", desc: "Sweet rice-banana fritters with jaggery and cardamom", ingredients: ["Rice flour (50g)", "Banana", "Jaggery", "Cardamom", "Coconut bits"], cal: 240, protein: 4, carbs: 42, fat: 8, fiber: 2, diet: ["vegetarian"], prepTime: 20 },
        { name: "Kozhukatta", desc: "Steamed rice dumplings with sweet coconut-jaggery filling", ingredients: ["Rice flour (60g)", "Coconut (grated)", "Jaggery", "Cardamom", "Sesame seeds"], cal: 180, protein: 3, carbs: 32, fat: 6, fiber: 2, diet: ["vegetarian"], prepTime: 25 },
        { name: "Pazham Pori", desc: "Golden fried ripe banana fritters — classic Kerala tea-time snack", ingredients: ["Ripe banana (2)", "Maida flour", "Sugar", "Coconut oil"], cal: 260, protein: 4, carbs: 40, fat: 10, fiber: 3, diet: ["vegetarian"], prepTime: 15 },
    ]
};

// FOOD SUGGESTIONS
const FOOD_SUGGESTIONS = [
    { title: "Protein Rich", icon: "💪", desc: "Build & repair muscles", foods: [{ name: "Chicken Breast", emoji: "🍗" }, { name: "Greek Yogurt", emoji: "🥛" }, { name: "Eggs", emoji: "🥚" }, { name: "Salmon", emoji: "🐟" }, { name: "Lentils", emoji: "🫘" }, { name: "Tofu", emoji: "🧈" }, { name: "Cottage Cheese", emoji: "🧀" }, { name: "Almonds", emoji: "🌰" }] },
    { title: "Carbohydrate Rich", icon: "⚡", desc: "Fuel with sustained energy", foods: [{ name: "Brown Rice", emoji: "🍚" }, { name: "Sweet Potato", emoji: "🍠" }, { name: "Oats", emoji: "🥣" }, { name: "Quinoa", emoji: "🌾" }, { name: "Banana", emoji: "🍌" }, { name: "Whole Wheat Bread", emoji: "🍞" }, { name: "Beans", emoji: "🫘" }, { name: "Corn", emoji: "🌽" }] },
    { title: "Healthy Fats", icon: "🥑", desc: "Brain & heart health", foods: [{ name: "Avocado", emoji: "🥑" }, { name: "Olive Oil", emoji: "🫒" }, { name: "Walnuts", emoji: "🌰" }, { name: "Chia Seeds", emoji: "🌱" }, { name: "Dark Chocolate", emoji: "🍫" }, { name: "Coconut", emoji: "🥥" }, { name: "Flaxseeds", emoji: "🌿" }, { name: "Peanut Butter", emoji: "🥜" }] },
    { title: "Fiber Rich", icon: "🥦", desc: "Digestive health & fullness", foods: [{ name: "Broccoli", emoji: "🥦" }, { name: "Chickpeas", emoji: "🫘" }, { name: "Apples", emoji: "🍎" }, { name: "Spinach", emoji: "🥬" }, { name: "Berries", emoji: "🫐" }, { name: "Carrots", emoji: "🥕" }, { name: "Brussels Sprouts", emoji: "🥗" }, { name: "Peas", emoji: "🟢" }] },
    { title: "Kerala Specials", icon: "🥥", desc: "Traditional Kerala superfoods", foods: [{ name: "Coconut", emoji: "🥥" }, { name: "Tapioca", emoji: "🫛" }, { name: "Banana", emoji: "🍌" }, { name: "Jackfruit", emoji: "🍈" }, { name: "Matta Rice", emoji: "🍚" }, { name: "Curry Leaves", emoji: "🌿" }, { name: "Coconut Oil", emoji: "🫒" }, { name: "Jaggery", emoji: "🍬" }] }
];

// HEALTH TIPS
const HEALTH_TIPS = [
    { icon: "💧", title: "Stay Hydrated", text: "Drink water first thing in the morning. It kickstarts your metabolism and helps flush toxins. Aim for at least 8 glasses daily." },
    { icon: "🥗", title: "Eat the Rainbow", text: "Include fruits and vegetables of different colors in your diet. Each color provides unique phytonutrients and antioxidants." },
    { icon: "⏰", title: "Meal Timing Matters", text: "Try to eat your meals at consistent times. Your body's digestive system works best with a regular schedule." },
    { icon: "🏃", title: "Move After Meals", text: "A 15-minute walk after eating can lower blood sugar levels by up to 22%. It also aids digestion and reduces bloating." },
    { icon: "😴", title: "Sleep & Nutrition", text: "Poor sleep increases hunger hormones. Aim for 7-9 hours of quality sleep to support healthy eating patterns." },
    { icon: "🧠", title: "Mindful Eating", text: "Eat slowly and without distractions. It takes 20 minutes for your brain to register fullness. Chew each bite thoroughly." },
    { icon: "🥜", title: "Healthy Snacking", text: "Pre-portion your snacks to avoid overeating. Combine protein with fiber for lasting energy — like apple slices with peanut butter." },
    { icon: "🫒", title: "Good Fats are Essential", text: "Don't avoid all fats! Omega-3 fatty acids from fish, walnuts, and flaxseeds are crucial for brain health and reducing inflammation." },
    { icon: "🌿", title: "Add Herbs & Spices", text: "Turmeric, ginger, cinnamon and garlic have powerful anti-inflammatory properties. Season your food instead of adding extra salt." },
    { icon: "📝", title: "Track Your Intake", text: "Keeping a food diary can increase weight loss by up to 50%. Awareness of what you eat naturally leads to better choices." },
];

// DAILY TIPS (for banner)
const DAILY_TIPS = [
    "🥤 Start your day with a glass of warm lemon water to boost metabolism.",
    "🥑 Avocados contain more potassium than bananas — great for heart health!",
    "🥦 Eating broccoli can boost your immune system thanks to vitamin C.",
    "🫐 Blueberries are one of the highest antioxidant foods in the world.",
    "🥚 Eggs are one of the most nutritious foods — they contain a bit of almost every nutrient.",
    "🌰 A handful of almonds (23 nuts) provides 6g of protein and 3.5g of fiber.",
    "🍠 Sweet potatoes are loaded with beta-carotene, which converts to vitamin A.",
    "🧄 Garlic can combat sickness — it boosts immune cell function.",
    "🍋 Vitamin C helps your body absorb iron better. Pair iron-rich foods with citrus!",
    "🥬 Spinach is incredibly nutrient-dense — loaded with iron, calcium, and vitamins.",
];

// CHATBOT RESPONSES
const CHATBOT_RESPONSES = [
    { patterns: ["protein", "how much protein", "protein need", "daily protein"], response: "Great question! 💪 The general recommendation is **0.8–1g of protein per kg** for average adults. If building muscle, aim for **1.6–2.2g per kg**. Good sources: chicken, fish, eggs, lentils, tofu, Greek yogurt." },
    { patterns: ["water", "hydration", "how much water", "drink water"], response: "Stay hydrated! 💧 Aim for **35ml of water per kg of body weight** daily. So 70kg = ~2.5 liters. Increase during exercise. Herbal teas and water-rich fruits count too!" },
    { patterns: ["weight loss", "lose weight", "fat loss", "burn fat", "slim"], response: "For healthy weight loss: 📉\n• Create a **500 cal/day deficit**\n• Eat **high protein** to preserve muscle\n• Include **fiber-rich** foods for satiety\n• Combine cardio & strength training\n• Avoid crash diets!" },
    { patterns: ["bmi", "body mass index", "what is bmi"], response: "BMI = **weight(kg) / height(m)²** 📊\n• Under 18.5 → Underweight\n• 18.5–24.9 → Normal ✅\n• 25–29.9 → Overweight\n• 30+ → Obese\n\nNote: Doesn't account for muscle mass." },
    { patterns: ["calorie", "calories", "tdee", "bmr"], response: "Your calorie needs = BMR × activity level 🔥\nBMR uses the **Mifflin-St Jeor equation**.\nMultiply by activity factor (1.2–1.9) for total daily needs." },
    { patterns: ["meal timing", "when to eat", "eating schedule"], response: "Meal timing tips: ⏰\n• Eat within 1 hour of waking\n• Space meals 3-4 hours apart\n• Protein before bed if building muscle\n• Consistency matters more than timing!" },
    { patterns: ["muscle", "gain muscle", "build muscle", "bulk"], response: "For muscle gain: 💪\n• Eat at a **200-500 cal surplus**\n• Get **1.6–2.2g protein/kg**\n• Prioritize compound exercises\n• Sleep 7-9 hours for recovery" },
    { patterns: ["vegan", "plant based", "vegan protein"], response: "Thriving vegan! 🌱\n• Combine legumes + grains for complete proteins\n• Take B12 supplement\n• Eat iron-rich foods with vitamin C\n• Sources: tofu, tempeh, lentils, quinoa, hemp seeds" },
    { patterns: ["fiber", "digestion", "gut health"], response: "Fiber goals! 🥦 Aim for **25-30g/day**.\n• Soluble (oats, beans) → lowers cholesterol\n• Insoluble (whole grains) → aids digestion\n• Increase slowly, drink plenty of water!" },
    { patterns: ["snack", "healthy snack"], response: "Smart snacks: 🍎\n• Apple + peanut butter\n• Greek yogurt + berries\n• Hummus + veggies\n• Trail mix\n• Roasted chickpeas\nAim for protein + fiber!" },
    { patterns: ["weight gain", "gain weight", "underweight"], response: "For healthy weight gain: 📈\n• 300-500 cal surplus daily\n• Eat calorie-dense healthy foods\n• 5-6 meals per day\n• Add smoothies between meals\n• Strength train for muscle" },
    { patterns: ["pre workout", "before workout", "before exercise"], response: "Pre-workout nutrition: 🏋️\n• Eat 1-2 hours before training\n• Complex carbs + protein work best\n• Try: banana + PB, oats + whey, rice cakes\n• Stay hydrated before, during & after!" },
    { patterns: ["sugar", "sugar craving", "sweet tooth", "reduce sugar"], response: "Beat sugar cravings: 🍬\n• Eat protein at every meal\n• Choose complex carbs over simple sugars\n• Try fruits when craving sweets\n• Stay hydrated — thirst mimics hunger\n• Get enough sleep — fatigue triggers cravings" },
    { patterns: ["vitamin", "vitamins", "supplement"], response: "Key vitamins: 💊\n• D → Sunlight, fatty fish\n• C → Citrus, bell peppers\n• B12 → Meat, eggs (supplement if vegan)\n• Iron → Spinach, lentils, red meat\n• Omega-3 → Salmon, walnuts, chia" },
    { patterns: ["hello", "hi", "hey", "greetings"], response: "Hello! 👋 I'm NutriBot! Ask me about protein, calories, weight loss/gain, vitamins, meal timing, or anything nutrition-related!" },
    { patterns: ["thank", "thanks"], response: "You're welcome! 😊 Happy to help with your nutrition journey! 💚" },
];

// STATE
let currentPlan = null, weeklyPlan = null, userMetrics = null, currentTipIndex = 0, carouselIndex = 0;

// CALCULATIONS
function calculateBMI(w, h) { return w / ((h / 100) ** 2) }
function getBMICategory(bmi) {
    if (bmi < 18.5) return { label: "Underweight", class: "underweight", color: "#00b4d8", advice: "Your BMI suggests you're underweight. Consider increasing calorie intake with nutrient-dense foods. Focus on healthy fats, nuts, and protein-rich meals." };
    if (bmi < 25) return { label: "Normal", class: "normal", color: "#00d4aa", advice: "Your BMI is in the healthy range! 🎉 Maintain this by eating a balanced diet and staying active. Keep up the great work!" };
    if (bmi < 30) return { label: "Overweight", class: "overweight", color: "#ff8c42", advice: "Your BMI suggests you're slightly overweight. A modest calorie deficit of 300-500 cal/day combined with regular exercise can help reach a healthier weight." };
    return { label: "Obese", class: "obese", color: "#ff4757", advice: "Your BMI indicates obesity. Consider consulting a healthcare professional for personalized guidance. Focus on whole foods, portion control, and gradual lifestyle changes." };
}
function calculateBMR(w, h, a, g) { return g === "male" ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161 }
function adjustCalories(tdee, goal) { return goal === "lose" ? tdee - 500 : goal === "gain" ? tdee + 500 : goal === "muscle" ? tdee + 300 : tdee }
function calculateMacros(cal, goal) {
    let p = .30, c = .40, f = .30;
    if (goal === "lose") { p = .35; c = .35; f = .30 }
    if (goal === "muscle") { p = .35; c = .40; f = .25 }
    return { protein: Math.round(cal * p / 4), carbs: Math.round(cal * c / 4), fat: Math.round(cal * f / 9), fiber: Math.round(cal / 80) };
}
function calculateWater(w) { return (w * 35 / 1000).toFixed(1) }

// MEAL PLAN GENERATION
const MEAL_DIST = { breakfast: .25, lunch: .35, dinner: .30, snack: .10 };
function filterMeals(meals, diet) { return meals.filter(m => diet === "non-vegetarian" || m.diet.includes(diet)) }
function pickBestMeal(meals, targetCal, used = []) {
    if (!meals.length) return null;
    const avail = meals.map((m, i) => ({ ...m, _i: i })).filter(m => !used.includes(m._i));
    const pool = avail.length ? avail : meals.map((m, i) => ({ ...m, _i: i }));
    pool.sort((a, b) => Math.abs(a.cal - targetCal) - Math.abs(b.cal - targetCal));
    return pool[Math.floor(Math.random() * Math.min(3, pool.length))];
}
function generateDailyPlan(cal, diet) {
    const plan = {};
    for (const type of ["breakfast", "lunch", "dinner", "snack"]) {
        const target = Math.round(cal * MEAL_DIST[type]);
        plan[type] = pickBestMeal(filterMeals(MEALS_DB[type], diet), target) || MEALS_DB[type][0];
    }
    return plan;
}
function generateWeeklyPlan(cal, diet) { return Array.from({ length: 7 }, () => generateDailyPlan(cal, diet)) }

// RENDERING
const ICONS = { breakfast: "🌅", lunch: "☀️", dinner: "🌙", snack: "🍪" };
const LABELS = { breakfast: "BREAKFAST", lunch: "LUNCH", dinner: "DINNER", snack: "SNACKS" };

function renderMealCard(type, meal) {
    return `<div class="meal-card" onclick="showRecipeModal('${type}',${JSON.stringify(meal).replace(/'/g, "\\'")})"">
        <div class="meal-header"><div class="meal-type-badge"><span class="meal-type-icon">${ICONS[type]}</span><span>${LABELS[type]}</span></div><span class="meal-calories-badge">${meal.cal} kcal</span></div>
        <div class="meal-body"><h3 class="meal-name">${meal.name}</h3><p class="meal-description">${meal.desc}</p>
        <div class="meal-tags">${meal.diet.map(d => `<span class="meal-tag">${d}</span>`).join('')}</div>
        <ul class="meal-ingredients">${meal.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
        <div class="meal-macros"><div class="meal-macro"><span class="meal-macro-value">${meal.protein}g</span><span class="meal-macro-label">Protein</span></div><div class="meal-macro"><span class="meal-macro-value">${meal.carbs}g</span><span class="meal-macro-label">Carbs</span></div><div class="meal-macro"><span class="meal-macro-value">${meal.fat}g</span><span class="meal-macro-label">Fat</span></div><div class="meal-macro"><span class="meal-macro-value">${meal.fiber}g</span><span class="meal-macro-label">Fiber</span></div></div>
        <div class="meal-prep-time">⏱️ Prep: ${meal.prepTime || 10} min</div></div></div>`;
}

function renderDailyPlan(plan, container) {
    container.innerHTML = '';
    for (const type of ["breakfast", "lunch", "dinner", "snack"]) if (plan[type]) container.innerHTML += renderMealCard(type, plan[type]);
}

function updateDashboard(m) {
    const { bmi, bmiCat, calories, macros, water } = m;
    document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    document.getElementById('bmiStatus').textContent = `BMI • ${bmiCat.label}`;
    document.getElementById('bmiStatus').style.color = bmiCat.color;
    document.getElementById('bmiIndicator').className = 'bmi-indicator ' + bmiCat.class;
    document.getElementById('bmiAdvice').textContent = bmiCat.advice;
    // BMI gauge needle
    const pct = Math.min(Math.max((bmi - 15) / (40 - 15) * 100, 0), 100);
    document.getElementById('gaugeNeedle').style.left = pct + '%';
    animateCounter('totalCalories', calories);
    document.getElementById('totalProtein').textContent = macros.protein + 'g';
    document.getElementById('waterIntake').textContent = water + 'L';
    setTimeout(() => {
        document.getElementById('proteinBarValue').textContent = macros.protein + 'g';
        document.getElementById('carbsBarValue').textContent = macros.carbs + 'g';
        document.getElementById('fatBarValue').textContent = macros.fat + 'g';
        document.getElementById('fiberBarValue').textContent = macros.fiber + 'g';
        document.getElementById('proteinBar').style.width = '30%';
        document.getElementById('carbsBar').style.width = '40%';
        document.getElementById('fatBar').style.width = '30%';
        document.getElementById('fiberBar').style.width = Math.min(macros.fiber / 40 * 100, 100) + '%';
    }, 400);
    updateDonutChart(calories);
}

function animateCounter(id, target) {
    const el = document.getElementById(id); const start = performance.now();
    (function update(t) { const p = Math.min((t - start) / 1000, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(update) })(start);
}

function updateDonutChart(cal) {
    const C = 2 * Math.PI * 80, pcts = [.25, .35, .30, .10], ids = ['segBreakfast', 'segLunch', 'segDinner', 'segSnack'];
    let offset = 0;
    document.getElementById('donutTotal').textContent = cal.toLocaleString();
    setTimeout(() => {
        pcts.forEach((p, i) => {
            const seg = document.getElementById(ids[i]);
            seg.style.strokeDasharray = `${C * p} ${C * (1 - p)}`;
            seg.style.strokeDashoffset = `${-C * offset}`;
            offset += p;
        });
    }, 500);
}

// GROCERY LIST
function renderGroceryList(plan) {
    const allIngredients = new Set();
    for (const type of ["breakfast", "lunch", "dinner", "snack"])
        if (plan[type]) plan[type].ingredients.forEach(i => allIngredients.add(i));
    const list = document.getElementById('groceryList');
    list.innerHTML = [...allIngredients].map(i => `<div class="grocery-item"><span class="grocery-check" onclick="this.classList.toggle('checked');this.textContent=this.classList.contains('checked')?'✓':''"></span><span>${i}</span></div>`).join('');
}

function copyGroceryList() {
    const items = [...document.querySelectorAll('.grocery-item span:last-child')].map(s => s.textContent);
    navigator.clipboard.writeText('🛒 Grocery List:\n' + items.map(i => '• ' + i).join('\n')).then(() => showToast('Grocery list copied! 📋'));
}

// RECIPE MODAL
window.showRecipeModal = function (type, meal) {
    if (typeof meal === 'string') meal = JSON.parse(meal);
    const body = document.getElementById('modalBody');
    body.innerHTML = `<h2>${ICONS[type]} ${meal.name}</h2><p class="modal-desc">${meal.desc}</p>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:1rem">${[{ l: 'Calories', v: meal.cal + 'kcal' }, { l: 'Protein', v: meal.protein + 'g' }, { l: 'Carbs', v: meal.carbs + 'g' }, { l: 'Fat', v: meal.fat + 'g' }, { l: 'Fiber', v: meal.fiber + 'g' }, { l: 'Prep Time', v: (meal.prepTime || 10) + 'min' }].map(x => `<div style="padding:.5rem 1rem;background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:var(--radius-sm);text-align:center"><div style="font-weight:700;font-size:1rem">${x.v}</div><div style="font-size:.7rem;color:var(--text-muted)">${x.l}</div></div>`).join('')}</div>
    <h4>🥘 Ingredients</h4><ul style="list-style:none;margin-bottom:1rem">${meal.ingredients.map(i => `<li style="padding:.3rem 0;color:var(--text-secondary)">• ${i}</li>`).join('')}</ul>
    <h4>🏷️ Diet Tags</h4><div style="display:flex;gap:.4rem;flex-wrap:wrap">${meal.diet.map(d => `<span class="meal-tag" style="font-size:.8rem;padding:.3rem .8rem">${d}</span>`).join('')}</div>`;
    document.getElementById('recipeModal').classList.add('open');
};

// FOOD SUGGESTIONS
function renderFoodSuggestions() {
    document.getElementById('foodGrid').innerHTML = FOOD_SUGGESTIONS.map(c => `<div class="food-category-card reveal-card" style="--delay:${Math.random() * .3}s"><span class="food-category-icon">${c.icon}</span><h3 class="food-category-title">${c.title}</h3><p class="food-category-desc">${c.desc}</p><ul class="food-list">${c.foods.map(f => `<li data-emoji="${f.emoji}">${f.name}</li>`).join('')}</ul></div>`).join('');
}

// TIPS CAROUSEL
function renderTipsCarousel() {
    const track = document.getElementById('tipsTrack');
    track.innerHTML = HEALTH_TIPS.map(t => `<div class="tip-slide"><span class="tip-slide-icon">${t.icon}</span><h3 class="tip-slide-title">${t.title}</h3><p class="tip-slide-text">${t.text}</p></div>`).join('');
    const dots = document.getElementById('tipsDots');
    dots.innerHTML = HEALTH_TIPS.map((_, i) => `<span class="carousel-dot${i === 0 ? ' active' : ''}" data-i="${i}"></span>`).join('');
}
function moveCarousel(dir) {
    carouselIndex = (carouselIndex + dir + HEALTH_TIPS.length) % HEALTH_TIPS.length;
    document.getElementById('tipsTrack').style.transform = `translateX(-${carouselIndex * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === carouselIndex));
}

// PROGRESS
function getProgress() { try { return JSON.parse(localStorage.getItem('np_progress') || '[]') } catch { return [] } }
function saveProgress(w) { const e = getProgress(); e.push({ weight: parseFloat(w), date: new Date().toISOString(), label: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }); if (e.length > 30) e.shift(); localStorage.setItem('np_progress', JSON.stringify(e)); return e }
function renderChart(entries) {
    const c = document.getElementById('chartContainer');
    if (!entries?.length) { c.innerHTML = '<div class="chart-placeholder">No entries yet. Log weight to see progress!</div>'; return }
    const max = Math.max(...entries.map(e => e.weight)), min = Math.min(...entries.map(e => e.weight)), r = max - min || 1;
    c.innerHTML = entries.slice(-14).map(e => { const p = ((e.weight - min) / r) * 70 + 20; return `<div class="chart-bar-wrapper"><span class="chart-bar-value">${e.weight}</span><div class="chart-bar" style="height:${p}%" title="${e.weight}kg"></div><span class="chart-bar-label">${e.label}</span></div>` }).join('');
}
function renderProgressStats(entries) {
    const el = document.getElementById('progressStats'); if (!entries?.length) { el.innerHTML = ''; return }
    const latest = entries[entries.length - 1].weight, first = entries[0].weight, ch = (latest - first).toFixed(1);
    el.innerHTML = `<div class="progress-stat-item"><span class="progress-stat-label">Current</span><span class="progress-stat-value">${latest} kg</span></div><div class="progress-stat-item"><span class="progress-stat-label">Change</span><span class="progress-stat-value" style="color:${ch < 0 ? '#00d4aa' : ch > 0 ? '#ff8c42' : '#a0a0b8'}">${ch >= 0 ? '+' : ''}${ch} kg</span></div><div class="progress-stat-item"><span class="progress-stat-label">Entries</span><span class="progress-stat-value">${entries.length}</span></div>`;
}

// CHATBOT
function getChatResponse(input) {
    const l = input.toLowerCase();
    for (const r of CHATBOT_RESPONSES) for (const p of r.patterns) if (l.includes(p)) return r.response;
    return "I'm not sure about that! 🤔 Try asking about **protein, calories, weight loss, BMI, water, vitamins, or meal timing**!";
}
function addChatMsg(text, isUser = false) {
    const el = document.getElementById('chatMessages'), div = document.createElement('div');
    div.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    div.innerHTML = `<span class="msg-avatar">${isUser ? '👤' : '🤖'}</span><div class="msg-content"><p>${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</p></div>`;
    el.appendChild(div); el.scrollTop = el.scrollHeight;
}
function sendChat() {
    const inp = document.getElementById('chatInput'), t = inp.value.trim(); if (!t) return;
    addChatMsg(t, true); inp.value = '';
    setTimeout(() => addChatMsg(getChatResponse(t)), 500);
}

// SAVE / EXPORT / THEME / TOAST
function savePlan() { if (!currentPlan) return; localStorage.setItem('np_saved', JSON.stringify({ plan: currentPlan, weeklyPlan, metrics: userMetrics, at: new Date().toISOString() })); showToast('Plan saved! ✅') }
function exportPDF() { showToast('Preparing PDF... 📄'); setTimeout(() => window.print(), 500) }
function initTheme() { if (localStorage.getItem('np_theme') === 'light') document.body.classList.add('light-mode') }
function toggleTheme() { document.body.classList.toggle('light-mode'); localStorage.setItem('np_theme', document.body.classList.contains('light-mode') ? 'light' : 'dark') }
function showToast(msg, icon = '✅') { const t = document.getElementById('toast'); document.getElementById('toastMessage').textContent = msg; document.getElementById('toastIcon').textContent = icon; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3000) }

// PARTICLES
function createParticles() { const c = document.getElementById('bgParticles'); for (let i = 0; i < 20; i++) { const p = document.createElement('div'); p.className = 'particle'; p.style.left = Math.random() * 100 + '%'; p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px'; p.style.animationDelay = Math.random() * 15 + 's'; p.style.animationDuration = (Math.random() * 10 + 10) + 's'; c.appendChild(p) } }

// SCROLL REVEAL
function initReveal() {
    const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }) }, { threshold: .1 });
    document.querySelectorAll('.reveal-text,.reveal-card').forEach(el => obs.observe(el));
}

// HERO COUNTERS
function initHeroCounters() {
    const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { const el = e.target, target = parseInt(el.dataset.target); if (!target) return; const start = performance.now(); (function up(t) { const p = Math.min((t - start) / 1500, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(up) })(start); obs.unobserve(el) } }) }, { threshold: .5 });
    document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

// RIPPLE EFFECT
function initRipple() { document.querySelectorAll('.ripple-btn').forEach(btn => { btn.addEventListener('click', function (e) { const r = this.getBoundingClientRect(); const ripple = document.createElement('span'); ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,.3);width:0;height:0;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;transform:translate(-50%,-50%);animation:rippleAnim .6s ease-out forwards;pointer-events:none`; this.appendChild(ripple); setTimeout(() => ripple.remove(), 600) }) }) }
// Add ripple keyframes
const style = document.createElement('style'); style.textContent = '@keyframes rippleAnim{to{width:300px;height:300px;opacity:0}}'; document.head.appendChild(style);

// DAILY TIP
function updateTip() { document.getElementById('tipText').textContent = DAILY_TIPS[currentTipIndex % DAILY_TIPS.length] }
function nextTip() { currentTipIndex++; updateTip() }

// INIT
function initApp() {
    initTheme(); createParticles(); initReveal(); initHeroCounters(); renderFoodSuggestions(); renderTipsCarousel(); initRipple();
    currentTipIndex = Math.floor(Math.random() * DAILY_TIPS.length); updateTip();
    const entries = getProgress(); renderChart(entries); renderProgressStats(entries);

    // Navbar scroll
    window.addEventListener('scroll', () => document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50));

    // Form
    document.getElementById('dietForm').addEventListener('submit', e => { e.preventDefault(); handleSubmit() });

    // Theme
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Plan toggle
    document.getElementById('dailyBtn').addEventListener('click', () => switchView('daily'));
    document.getElementById('weeklyBtn').addEventListener('click', () => switchView('weekly'));

    // Week tabs
    document.getElementById('weekTabs').addEventListener('click', e => { if (e.target.classList.contains('week-tab')) switchDay(parseInt(e.target.dataset.day)) });

    // Actions
    document.getElementById('regenerateBtn').addEventListener('click', regenerate);
    document.getElementById('saveBtn').addEventListener('click', savePlan);
    document.getElementById('exportBtn').addEventListener('click', exportPDF);
    document.getElementById('backBtn').addEventListener('click', () => { document.getElementById('results').style.display = 'none'; document.getElementById('calculator').style.display = ''; document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' }) });

    // Progress
    document.getElementById('addProgressBtn').addEventListener('click', () => { const v = parseFloat(document.getElementById('progressWeight').value); if (v >= 30 && v <= 300) { const e = saveProgress(v); renderChart(e); renderProgressStats(e); document.getElementById('progressWeight').value = ''; showToast('Weight logged! 📊') } });

    // Grocery copy
    document.getElementById('copyGroceryBtn').addEventListener('click', copyGroceryList);

    // Chatbot
    document.getElementById('chatBubble').addEventListener('click', () => document.getElementById('chatPanel').classList.toggle('open'));
    document.getElementById('chatClose').addEventListener('click', () => document.getElementById('chatPanel').classList.remove('open'));
    document.getElementById('chatSend').addEventListener('click', sendChat);
    document.getElementById('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendChat() });
    document.getElementById('chatSuggestions').addEventListener('click', e => { const c = e.target.closest('.suggestion-chip'); if (c) { document.getElementById('chatInput').value = c.dataset.q; sendChat() } });

    // Modal
    document.getElementById('modalClose').addEventListener('click', () => document.getElementById('recipeModal').classList.remove('open'));
    document.getElementById('recipeModal').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.classList.remove('open') });

    // Tips carousel
    document.getElementById('tipsNext').addEventListener('click', () => moveCarousel(1));
    document.getElementById('tipsPrev').addEventListener('click', () => moveCarousel(-1));
    document.getElementById('tipsDots').addEventListener('click', e => { if (e.target.classList.contains('carousel-dot')) { carouselIndex = parseInt(e.target.dataset.i); moveCarousel(0) } });
    document.getElementById('tipNext').addEventListener('click', nextTip);

    // Mobile menu
    document.getElementById('mobileMenuBtn').addEventListener('click', () => { document.getElementById('mobileMenuBtn').classList.toggle('active'); document.getElementById('mobileMenu').classList.toggle('open') });
    document.querySelectorAll('.mobile-nav-links a').forEach(a => a.addEventListener('click', () => { document.getElementById('mobileMenuBtn').classList.remove('active'); document.getElementById('mobileMenu').classList.remove('open') }));

    // Auto-carousel
    setInterval(() => moveCarousel(1), 6000);
}

function handleSubmit() {
    const btn = document.getElementById('submitButton'); btn.classList.add('loading');
    const w = parseFloat(document.getElementById('weight').value), h = parseFloat(document.getElementById('height').value), a = parseInt(document.getElementById('age').value), g = document.querySelector('input[name="gender"]:checked').value, act = parseFloat(document.getElementById('activity').value), diet = document.querySelector('input[name="diet"]:checked').value, goal = document.querySelector('input[name="goal"]:checked').value;
    if (!w || !h || !a || !act) { btn.classList.remove('loading'); showToast('Please fill all fields! ⚠️', '⚠️'); return }
    setTimeout(() => {
        const bmi = calculateBMI(w, h), bmiCat = getBMICategory(bmi), bmr = calculateBMR(w, h, a, g), tdee = Math.round(bmr * act), calories = adjustCalories(tdee, goal), macros = calculateMacros(calories, goal), water = calculateWater(w);
        userMetrics = { bmi, bmiCat, calories, macros, water, weight: w, height: h, age: a, gender: g, diet, goal };
        currentPlan = generateDailyPlan(calories, diet); weeklyPlan = generateWeeklyPlan(calories, diet);
        updateDashboard(userMetrics); renderDailyPlan(currentPlan, document.getElementById('mealsContainer')); renderGroceryList(currentPlan);
        document.getElementById('calculator').style.display = 'none'; document.getElementById('results').style.display = ''; document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
        btn.classList.remove('loading'); switchView('daily');
    }, 900);
}

function switchView(v) {
    document.getElementById('dailyBtn').classList.toggle('active', v === 'daily');
    document.getElementById('weeklyBtn').classList.toggle('active', v === 'weekly');
    document.getElementById('dailyView').style.display = v === 'daily' ? '' : 'none';
    document.getElementById('weeklyView').style.display = v === 'weekly' ? '' : 'none';
    if (v === 'weekly') switchDay(0);
}

function switchDay(d) {
    if (!weeklyPlan?.[d]) return;
    document.querySelectorAll('.week-tab').forEach((t, i) => t.classList.toggle('active', i === d));
    renderDailyPlan(weeklyPlan[d], document.getElementById('weeklyMealsContainer'));
}

function regenerate() {
    if (!userMetrics) return;
    currentPlan = generateDailyPlan(userMetrics.calories, userMetrics.diet); weeklyPlan = generateWeeklyPlan(userMetrics.calories, userMetrics.diet);
    renderDailyPlan(currentPlan, document.getElementById('mealsContainer')); renderGroceryList(currentPlan);
    const tab = document.querySelector('.week-tab.active'); if (tab) switchDay(parseInt(tab.dataset.day));
    showToast('Meals shuffled! 🔀');
}

document.addEventListener('DOMContentLoaded', initApp);
