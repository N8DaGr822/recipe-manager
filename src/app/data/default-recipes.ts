import { Ingredient, Recipe, RecipeCategory } from '../models/recipe.model';

type SampleRecipe = Omit<Recipe, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

function ing(name: string, quantity: number, unit: string): Ingredient {
  return { id: crypto.randomUUID(), name, quantity, unit };
}

export const DEFAULT_RECIPES: SampleRecipe[] = [
  // ─── Breakfast ─────────────────────────────────────────────────────────────
  {
    title: 'Classic Scrambled Eggs',
    caloriesPerServing: 250,
    description: 'Soft, fluffy scrambled eggs — the perfect quick breakfast.',
    category: 'Breakfast' as RecipeCategory,
    prepTimeMinutes: 2,
    cookTimeMinutes: 5,
    servings: 2,
    ingredients: [
      ing('large eggs', 4, ''),
      ing('butter', 1, 'tbsp'),
      ing('whole milk', 2, 'tbsp'),
      ing('salt', 0.25, 'tsp'),
      ing('black pepper', 0.125, 'tsp'),
      ing('chives (optional)', 1, 'tbsp'),
    ],
    instructions: `1. Crack the eggs into a bowl, add milk, salt and pepper, then whisk until fully combined.
2. Heat a non-stick pan over medium-low heat and melt the butter.
3. Pour in the egg mixture. Using a silicone spatula, gently fold the eggs from the outside in.
4. Remove from heat when eggs are just set but still slightly glossy — they will finish cooking from residual heat.
5. Garnish with chives and serve immediately on toast.`,
  },
  {
    title: 'Avocado Toast with Poached Egg',
    caloriesPerServing: 380,
    description: 'Creamy smashed avocado on sourdough topped with a perfectly poached egg.',
    category: 'Breakfast' as RecipeCategory,
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    servings: 2,
    ingredients: [
      ing('sourdough bread', 2, 'slices'),
      ing('ripe avocado', 1, ''),
      ing('eggs', 2, ''),
      ing('lemon juice', 1, 'tsp'),
      ing('chilli flakes', 0.25, 'tsp'),
      ing('salt & pepper', 1, 'pinch'),
      ing('white vinegar', 1, 'tbsp'),
    ],
    instructions: `1. Toast the sourdough until golden and crisp.
2. Halve and pit the avocado, scoop flesh into a bowl. Add lemon juice, salt, and pepper. Smash to your preferred consistency.
3. Bring a saucepan of water to a gentle simmer. Add vinegar.
4. Crack each egg into a small ramekin, create a swirl in the water, then gently slip in the egg. Cook 3-4 min for a runny yolk.
5. Spread avocado over the toast, top with the poached egg, and sprinkle with chilli flakes.`,
  },
  {
    title: 'Blueberry Buttermilk Pancakes',
    caloriesPerServing: 310,
    description: 'Fluffy, golden pancakes bursting with blueberries — a weekend favourite.',
    category: 'Breakfast' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    ingredients: [
      ing('plain flour', 200, 'g'),
      ing('baking powder', 2, 'tsp'),
      ing('baking soda', 0.5, 'tsp'),
      ing('sugar', 2, 'tbsp'),
      ing('salt', 0.5, 'tsp'),
      ing('buttermilk', 300, 'ml'),
      ing('egg', 1, ''),
      ing('butter (melted)', 30, 'g'),
      ing('blueberries', 150, 'g'),
    ],
    instructions: `1. Whisk together flour, baking powder, baking soda, sugar and salt in a large bowl.
2. In a separate bowl whisk buttermilk, egg and melted butter.
3. Pour wet ingredients into dry and stir until just combined — lumps are fine. Fold in blueberries.
4. Heat a lightly buttered non-stick skillet over medium heat.
5. Pour roughly 1/4 cup batter per pancake. Cook until bubbles form and edges look set, ~2 min. Flip and cook 1-2 min more.
6. Serve stacked with maple syrup and extra berries.`,
  },

  // ─── Lunch ─────────────────────────────────────────────────────────────────
  {
    title: 'Chicken Caesar Salad',
    caloriesPerServing: 420,
    description: 'Crispy romaine, grilled chicken, parmesan and crunchy croutons in a bold Caesar dressing.',
    category: 'Lunch' as RecipeCategory,
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 2,
    ingredients: [
      ing('chicken breast', 2, ''),
      ing('romaine lettuce', 1, 'head'),
      ing('parmesan (grated)', 40, 'g'),
      ing('croutons', 60, 'g'),
      ing('Caesar dressing', 4, 'tbsp'),
      ing('olive oil', 1, 'tbsp'),
      ing('garlic powder', 0.5, 'tsp'),
      ing('salt & pepper', 1, 'pinch'),
    ],
    instructions: `1. Season chicken breasts with olive oil, garlic powder, salt and pepper.
2. Grill or pan-fry over medium-high heat, 6-7 min each side, until cooked through. Rest 5 min, then slice.
3. Chop romaine into bite-sized pieces and place in a large bowl.
4. Add dressing and toss to coat. Top with chicken slices, parmesan and croutons.
5. Serve immediately.`,
  },
  {
    title: 'Tomato Basil Soup',
    caloriesPerServing: 175,
    description: 'A rich, velvety tomato soup with fresh basil — wonderful with crusty bread.',
    category: 'Lunch' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    servings: 4,
    ingredients: [
      ing('canned whole tomatoes', 800, 'g'),
      ing('onion (diced)', 1, ''),
      ing('garlic cloves', 3, ''),
      ing('vegetable stock', 500, 'ml'),
      ing('double cream', 100, 'ml'),
      ing('fresh basil', 20, 'g'),
      ing('olive oil', 2, 'tbsp'),
      ing('sugar', 1, 'tsp'),
      ing('salt & pepper', 1, 'pinch'),
    ],
    instructions: `1. Heat olive oil in a large pot over medium heat. Saute onion until soft, ~5 min. Add garlic and cook 1 min.
2. Pour in tomatoes and stock. Bring to a boil, then reduce heat and simmer 20 min.
3. Add most of the basil, then blend the soup until smooth using a stick blender.
4. Stir in cream and sugar. Season with salt and pepper.
5. Ladle into bowls, drizzle with olive oil and garnish with remaining basil leaves.`,
  },
  {
    title: 'Caprese & Pesto Sandwich',
    caloriesPerServing: 450,
    description: 'Fresh mozzarella, ripe tomatoes and pesto on ciabatta — simple and stunning.',
    category: 'Lunch' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 2,
    ingredients: [
      ing('ciabatta rolls', 2, ''),
      ing('fresh mozzarella', 150, 'g'),
      ing('beef tomatoes', 2, ''),
      ing('fresh basil leaves', 10, ''),
      ing('basil pesto', 3, 'tbsp'),
      ing('balsamic glaze', 1, 'tbsp'),
      ing('salt & pepper', 1, 'pinch'),
    ],
    instructions: `1. Slice the ciabatta rolls in half. Spread pesto generously on both cut sides.
2. Slice mozzarella and tomatoes to similar thickness.
3. Layer mozzarella and tomato slices on the bottom half.
4. Tuck in fresh basil leaves, drizzle with balsamic glaze, season and close.
5. Press gently and serve, or grill in a panini press for 3 min.`,
  },

  // ─── Dinner ────────────────────────────────────────────────────────────────
  {
    title: 'Spaghetti Carbonara',
    caloriesPerServing: 650,
    description: 'A Roman classic — silky egg and pecorino sauce coating al-dente spaghetti with crispy guanciale.',
    category: 'Dinner' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 2,
    ingredients: [
      ing('spaghetti', 200, 'g'),
      ing('guanciale or pancetta', 150, 'g'),
      ing('egg yolks', 3, ''),
      ing('whole egg', 1, ''),
      ing('pecorino romano (grated)', 60, 'g'),
      ing('parmesan (grated)', 20, 'g'),
      ing('black pepper', 1, 'tsp'),
      ing('salt', 1, 'tbsp'),
    ],
    instructions: `1. Bring a large pot of salted water to a boil. Cook spaghetti until al dente; reserve 1 cup pasta water.
2. Cut guanciale into cubes and fry in a cold pan over medium heat until crispy. Remove from heat.
3. Whisk together egg yolks, whole egg, pecorino and parmesan. Season generously with black pepper.
4. Drain pasta and immediately add to the pan with guanciale (off heat). Toss quickly.
5. Pour in the egg mixture, adding splashes of pasta water and stirring constantly to create a creamy sauce.
6. Serve immediately with extra pecorino and black pepper.`,
  },
  {
    title: 'Beef Tacos',
    caloriesPerServing: 480,
    description: 'Spiced ground beef in warm tortillas with all the classic toppings.',
    category: 'Dinner' as RecipeCategory,
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    ingredients: [
      ing('ground beef', 500, 'g'),
      ing('small flour tortillas', 8, ''),
      ing('taco seasoning', 2, 'tbsp'),
      ing('onion (diced)', 1, ''),
      ing('garlic cloves (minced)', 2, ''),
      ing('cheddar cheese (grated)', 100, 'g'),
      ing('sour cream', 4, 'tbsp'),
      ing('iceberg lettuce (shredded)', 100, 'g'),
      ing('cherry tomatoes (halved)', 12, ''),
      ing('lime', 1, ''),
    ],
    instructions: `1. Saute onion in a skillet over medium heat until softened, ~5 min. Add garlic and cook 1 min.
2. Add ground beef and cook, breaking it up, until browned, ~8 min. Drain excess fat.
3. Stir in taco seasoning and 4 tbsp water. Simmer 3 min until sauce thickens.
4. Warm tortillas in a dry pan or microwave.
5. Assemble tacos: beef, cheese, lettuce, tomatoes and sour cream. Squeeze lime over the top.`,
  },
  {
    title: 'Lemon Herb Roast Chicken',
    caloriesPerServing: 375,
    description: 'A whole roast chicken with crispy skin, infused with lemon, garlic and fresh herbs.',
    category: 'Dinner' as RecipeCategory,
    prepTimeMinutes: 20,
    cookTimeMinutes: 90,
    servings: 4,
    ingredients: [
      ing('whole chicken', 1.5, 'kg'),
      ing('butter (softened)', 50, 'g'),
      ing('garlic cloves', 4, ''),
      ing('lemon', 1, ''),
      ing('fresh thyme', 4, 'sprigs'),
      ing('fresh rosemary', 2, 'sprigs'),
      ing('olive oil', 2, 'tbsp'),
      ing('salt', 1.5, 'tsp'),
      ing('black pepper', 0.5, 'tsp'),
    ],
    instructions: `1. Preheat oven to 200°C (180°C fan). Pat the chicken dry with paper towels.
2. Mix butter with minced garlic, lemon zest, chopped thyme and rosemary, salt and pepper.
3. Gently loosen the skin over the breast and push herb butter underneath. Rub remaining butter over the outside.
4. Stuff the cavity with halved lemon and remaining herb sprigs. Tie legs with twine.
5. Drizzle with olive oil, season all over. Place breast-side up in a roasting tin.
6. Roast 1 hr 20-30 min until juices run clear and skin is golden. Rest 15 min before carving.`,
  },
  {
    title: 'Thai Green Curry',
    caloriesPerServing: 520,
    description: 'A fragrant, creamy coconut curry packed with vegetables and your choice of protein.',
    category: 'Dinner' as RecipeCategory,
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    ingredients: [
      ing('chicken thighs (diced) or tofu', 500, 'g'),
      ing('coconut milk', 400, 'ml'),
      ing('green curry paste', 3, 'tbsp'),
      ing('fish sauce or soy sauce', 2, 'tbsp'),
      ing('sugar', 1, 'tsp'),
      ing('lime leaves', 4, ''),
      ing('lemongrass stalk', 1, ''),
      ing('courgette (sliced)', 1, ''),
      ing('red pepper (sliced)', 1, ''),
      ing('baby spinach', 60, 'g'),
      ing('fresh basil', 15, 'g'),
      ing('jasmine rice', 300, 'g'),
    ],
    instructions: `1. Cook jasmine rice according to package instructions.
2. Heat 2 tbsp of thick coconut cream in a wok over high heat. Add curry paste and stir-fry 1 min until fragrant.
3. Add chicken/tofu and cook 5 min, stirring, until sealed.
4. Pour in remaining coconut milk, fish sauce, sugar, bruised lemongrass and lime leaves. Simmer 10 min.
5. Add courgette and pepper; simmer 5 min. Stir in spinach until wilted.
6. Remove lemongrass and lime leaves. Top with fresh basil and serve with rice.`,
  },
  {
    title: 'Mushroom Risotto',
    caloriesPerServing: 485,
    description: 'Creamy, comforting risotto loaded with mixed mushrooms and finished with parmesan.',
    category: 'Dinner' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 35,
    servings: 4,
    ingredients: [
      ing('arborio rice', 320, 'g'),
      ing('mixed mushrooms (sliced)', 400, 'g'),
      ing('shallots (diced)', 2, ''),
      ing('garlic cloves (minced)', 3, ''),
      ing('dry white wine', 150, 'ml'),
      ing('hot vegetable stock', 1200, 'ml'),
      ing('parmesan (grated)', 80, 'g'),
      ing('butter', 40, 'g'),
      ing('olive oil', 2, 'tbsp'),
      ing('fresh thyme', 3, 'sprigs'),
      ing('salt & pepper', 1, 'pinch'),
    ],
    instructions: `1. Heat oil in a wide, heavy-based pan. Saute shallots 3 min. Add garlic and thyme; cook 1 min. Add mushrooms and cook until golden. Set aside half the mushrooms for topping.
2. Add rice to the pan, stir to coat and toast 1 min.
3. Pour in wine and stir until absorbed.
4. Add hot stock one ladleful at a time, stirring constantly and waiting until each addition is absorbed before adding the next (~20-25 min).
5. When rice is al dente and creamy, remove from heat. Stir in butter and parmesan. Season well.
6. Serve topped with reserved mushrooms and extra parmesan.`,
  },

  // ─── Dessert ───────────────────────────────────────────────────────────────
  {
    title: 'Classic Chocolate Chip Cookies',
    caloriesPerServing: 180,
    description: 'Chewy in the middle, crispy on the edges — the perfect chocolate chip cookie.',
    category: 'Dessert' as RecipeCategory,
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 24,
    ingredients: [
      ing('plain flour', 280, 'g'),
      ing('baking soda', 1, 'tsp'),
      ing('salt', 0.5, 'tsp'),
      ing('butter (softened)', 225, 'g'),
      ing('caster sugar', 150, 'g'),
      ing('light brown sugar', 165, 'g'),
      ing('eggs', 2, ''),
      ing('vanilla extract', 2, 'tsp'),
      ing('dark chocolate chips', 340, 'g'),
    ],
    instructions: `1. Preheat oven to 190°C. Line two baking sheets with parchment.
2. Whisk flour, baking soda and salt in a bowl.
3. Beat butter and both sugars until light and fluffy, ~3 min. Beat in eggs one at a time, then vanilla.
4. Fold in the flour mixture until just combined. Stir in chocolate chips.
5. Drop rounded tablespoons of dough onto prepared sheets, spacing 5 cm apart.
6. Bake 10-12 min until edges are golden but centres still look slightly underdone.
7. Cool on the sheet 5 min, then transfer to a wire rack.`,
  },
  {
    title: 'New York Cheesecake',
    caloriesPerServing: 415,
    description: 'Dense, rich and creamy classic New York cheesecake on a buttery biscuit base.',
    category: 'Dessert' as RecipeCategory,
    prepTimeMinutes: 20,
    cookTimeMinutes: 60,
    servings: 10,
    ingredients: [
      ing('digestive biscuits', 200, 'g'),
      ing('butter (melted)', 80, 'g'),
      ing('full-fat cream cheese', 900, 'g'),
      ing('caster sugar', 200, 'g'),
      ing('sour cream', 150, 'g'),
      ing('eggs', 3, ''),
      ing('vanilla extract', 2, 'tsp'),
      ing('lemon zest', 1, 'tsp'),
      ing('cornflour', 2, 'tbsp'),
    ],
    instructions: `1. Preheat oven to 160°C. Wrap the outside of a 23cm springform tin in foil.
2. Blitz biscuits to crumbs, mix with melted butter, press into the base. Chill 10 min.
3. Beat cream cheese until smooth. Add sugar and beat until combined. Mix in sour cream, vanilla, lemon zest and cornflour.
4. Add eggs one at a time, beating on low speed. Pour over the base.
5. Place the tin in a large roasting dish. Pour boiling water into the roasting dish to halfway up the tin (water bath).
6. Bake 55-65 min until set but with a slight wobble in the centre.
7. Turn oven off, open door slightly and leave cheesecake inside for 1 hr. Then cool to room temp before chilling overnight.`,
  },
  {
    title: 'Warm Sticky Toffee Pudding',
    caloriesPerServing: 575,
    description: 'Soft date sponge smothered in a rich, buttery toffee sauce — pure comfort food.',
    category: 'Dessert' as RecipeCategory,
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 6,
    ingredients: [
      ing('Medjool dates (pitted)', 200, 'g'),
      ing('boiling water', 200, 'ml'),
      ing('baking soda', 1, 'tsp'),
      ing('butter (softened)', 60, 'g'),
      ing('caster sugar', 140, 'g'),
      ing('eggs', 2, ''),
      ing('self-raising flour', 175, 'g'),
      ing('vanilla extract', 1, 'tsp'),
      ing('double cream (for sauce)', 250, 'ml'),
      ing('butter (for sauce)', 100, 'g'),
      ing('dark brown sugar (for sauce)', 150, 'g'),
    ],
    instructions: `1. Preheat oven to 180°C. Grease a 20x30cm baking tin.
2. Soak dates in boiling water with baking soda for 10 min, then blitz to a paste.
3. Beat butter and sugar until fluffy. Add eggs one at a time, then fold in flour, date paste and vanilla.
4. Pour into the tin and bake 25-30 min until a skewer comes out clean.
5. For the sauce: melt butter, brown sugar and cream together over low heat, stirring, for 5 min until thickened.
6. Poke holes in the warm sponge, pour over half the sauce and leave to soak 5 min. Serve with the remaining sauce and ice cream.`,
  },

  // ─── Snack ─────────────────────────────────────────────────────────────────
  {
    title: 'Homemade Hummus',
    caloriesPerServing: 120,
    description: 'Silky smooth hummus with a generous drizzle of olive oil and smoked paprika.',
    category: 'Snack' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 6,
    ingredients: [
      ing('canned chickpeas', 400, 'g'),
      ing('tahini', 3, 'tbsp'),
      ing('lemon juice', 3, 'tbsp'),
      ing('garlic clove', 1, ''),
      ing('olive oil', 3, 'tbsp'),
      ing('cold water', 3, 'tbsp'),
      ing('salt', 0.5, 'tsp'),
      ing('smoked paprika', 0.5, 'tsp'),
      ing('cumin', 0.25, 'tsp'),
    ],
    instructions: `1. Drain and rinse the chickpeas, reserving a few for garnish.
2. Blend chickpeas, tahini, lemon juice, garlic, salt and cumin until coarsely blended.
3. With the blender running, drizzle in olive oil and cold water. Blend 3-4 min until very smooth and creamy.
4. Taste and adjust seasoning.
5. Spread into a bowl, make a well in the centre, drizzle with olive oil and dust with smoked paprika. Top with reserved chickpeas and serve with warm pitta.`,
  },
  {
    title: 'Guacamole',
    caloriesPerServing: 90,
    description: 'Fresh, chunky guacamole with lime and jalapeño — best made just before serving.',
    category: 'Snack' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    ingredients: [
      ing('ripe avocados', 3, ''),
      ing('lime', 1, ''),
      ing('red onion (finely diced)', 0.25, ''),
      ing('jalapeno (finely diced)', 1, ''),
      ing('fresh coriander (chopped)', 15, 'g'),
      ing('cherry tomatoes (diced)', 6, ''),
      ing('salt', 0.5, 'tsp'),
      ing('garlic clove (minced)', 1, ''),
    ],
    instructions: `1. Halve and pit the avocados. Scoop flesh into a bowl.
2. Add the juice of the lime and salt. Mash to your preferred texture — leave it a little chunky.
3. Fold in onion, jalapeno, garlic, tomatoes and most of the coriander.
4. Taste and adjust lime, salt and jalapeno to taste.
5. Transfer to a serving bowl, top with remaining coriander and serve immediately with tortilla chips.`,
  },

  // ─── Drink ─────────────────────────────────────────────────────────────────
  {
    title: 'Mango Lassi',
    caloriesPerServing: 210,
    description: 'A cooling Indian-inspired yogurt drink blended with sweet mango and a hint of cardamom.',
    category: 'Drink' as RecipeCategory,
    prepTimeMinutes: 5,
    cookTimeMinutes: 0,
    servings: 2,
    ingredients: [
      ing('ripe mango (diced)', 300, 'g'),
      ing('full-fat yogurt', 200, 'g'),
      ing('whole milk', 100, 'ml'),
      ing('honey', 1, 'tbsp'),
      ing('ground cardamom', 0.25, 'tsp'),
      ing('ice cubes', 4, ''),
      ing('rose water (optional)', 0.5, 'tsp'),
    ],
    instructions: `1. Add all ingredients to a blender.
2. Blend on high for 60 seconds until completely smooth.
3. Taste and adjust sweetness with more honey if needed.
4. Pour into tall glasses over extra ice and serve immediately.
5. Optionally garnish with a pinch of cardamom or dried rose petals.`,
  },
  {
    title: 'Classic Lemonade',
    caloriesPerServing: 115,
    description: 'Bright, tangy and sweet homemade lemonade — refreshing on a warm day.',
    category: 'Drink' as RecipeCategory,
    prepTimeMinutes: 10,
    cookTimeMinutes: 5,
    servings: 6,
    ingredients: [
      ing('lemons', 6, ''),
      ing('caster sugar', 200, 'g'),
      ing('water (for syrup)', 200, 'ml'),
      ing('cold water', 800, 'ml'),
      ing('ice', 1, 'handful'),
      ing('fresh mint (garnish)', 4, 'sprigs'),
    ],
    instructions: `1. Make a simple syrup: combine sugar and 200ml water in a small saucepan. Heat over medium, stirring, until sugar dissolves. Cool completely.
2. Juice all the lemons — you need around 250ml juice.
3. Combine lemon juice, cooled syrup and cold water in a large jug. Stir well.
4. Taste and adjust — add more sugar syrup if too tart, more lemon if too sweet.
5. Serve over ice, garnished with mint sprigs and lemon slices.`,
  },

  // ─── Other ─────────────────────────────────────────────────────────────────
  {
    title: 'Homemade Tomato Pasta Sauce',
    caloriesPerServing: 95,
    description: 'A simple, slow-cooked San Marzano tomato sauce — the foundation of countless dishes.',
    category: 'Other' as RecipeCategory,
    prepTimeMinutes: 5,
    cookTimeMinutes: 45,
    servings: 6,
    ingredients: [
      ing('canned San Marzano tomatoes', 800, 'g'),
      ing('garlic cloves (sliced)', 4, ''),
      ing('olive oil', 4, 'tbsp'),
      ing('fresh basil', 10, 'leaves'),
      ing('sugar', 1, 'tsp'),
      ing('salt', 1, 'tsp'),
      ing('dried oregano', 0.5, 'tsp'),
    ],
    instructions: `1. Heat olive oil in a wide saucepan over medium heat. Add garlic and cook gently until golden and fragrant — do not brown.
2. Add the tomatoes (crush them by hand as you add them) along with their juices.
3. Add sugar, salt and oregano. Stir to combine.
4. Reduce heat to low and simmer uncovered for 40-45 min, stirring occasionally, until the sauce is thick and rich.
5. Tear in the basil leaves in the last 5 min of cooking.
6. Use immediately over pasta, or cool and refrigerate for up to 5 days.`,
  },
  {
    title: 'All-Purpose Vinaigrette',
    caloriesPerServing: 95,
    description: 'A balanced, classic French vinaigrette that works on any salad.',
    category: 'Other' as RecipeCategory,
    prepTimeMinutes: 5,
    cookTimeMinutes: 0,
    servings: 8,
    ingredients: [
      ing('extra virgin olive oil', 6, 'tbsp'),
      ing('red wine vinegar', 2, 'tbsp'),
      ing('Dijon mustard', 1, 'tsp'),
      ing('honey', 0.5, 'tsp'),
      ing('garlic clove (minced)', 1, ''),
      ing('salt', 0.25, 'tsp'),
      ing('black pepper', 0.125, 'tsp'),
    ],
    instructions: `1. Add mustard, vinegar, garlic, honey, salt and pepper to a small jar or bowl.
2. Whisk or shake to combine.
3. Add the olive oil and whisk vigorously (or shake the jar) until the dressing is emulsified and creamy.
4. Taste and adjust seasoning or acidity as desired.
5. Store in a sealed jar in the fridge for up to 1 week. Shake well before each use.`,
  },
];
