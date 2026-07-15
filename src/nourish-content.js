// Meal templates: protein anchor / plants / fibre source / whole-food carbs
// framework. "gentle" templates use low-residue ingredients suitable for a
// diverticulitis flare (well-cooked, peeled, seedless, refined-grain).
// Each template carries a time estimate, ingredients with amounts, and
// 3-5 short steps for the quick recipe view.

export const MEAL_TEMPLATES = [
  // ---- Breakfast ----
  {
    id: 'b1', mealType: 'breakfast', name: 'Greek Yogurt & Berry Bowl', gentle: false, time: '5 min',
    protein: 'Greek yogurt', plants: 'mixed berries', fibre: 'chia seeds', carbs: 'oats',
    ingredients: [
      { name: 'Greek yogurt', amount: '1 cup', section: 'Dairy & Eggs' },
      { name: 'Mixed berries', amount: '1/2 cup', section: 'Produce' },
      { name: 'Chia seeds', amount: '1 tsp', section: 'Pantry' },
      { name: 'Rolled oats', amount: '2 tbsp', section: 'Pantry' },
    ],
    steps: ['Spoon yogurt into a bowl.', 'Scatter berries over the top.', 'Sprinkle with chia seeds and oats.'],
  },
  {
    id: 'b2', mealType: 'breakfast', name: 'Veggie Scramble', gentle: false, time: '10 min',
    protein: 'eggs', plants: 'spinach & bell pepper', fibre: 'whole grain toast', carbs: 'whole grain toast',
    ingredients: [
      { name: 'Eggs', amount: '2–3', section: 'Dairy & Eggs' },
      { name: 'Spinach', amount: '1 handful', section: 'Produce' },
      { name: 'Bell pepper', amount: '1/4, diced', section: 'Produce' },
      { name: 'Whole grain bread', amount: '1 slice', section: 'Bakery' },
    ],
    steps: ['Whisk eggs in a bowl.', 'Sauté pepper for 2 minutes, add spinach until wilted.', 'Pour in eggs and scramble until just set.', 'Toast the bread and serve alongside.'],
  },
  {
    id: 'b3', mealType: 'breakfast', name: 'Overnight Oats', gentle: false, time: '5 min (+ overnight)',
    protein: 'milk or protein powder', plants: 'banana', fibre: 'oats & flax', carbs: 'oats',
    ingredients: [
      { name: 'Rolled oats', amount: '1/2 cup', section: 'Pantry' },
      { name: 'Milk', amount: '1/2 cup', section: 'Dairy & Eggs' },
      { name: 'Banana', amount: '1/2, sliced', section: 'Produce' },
      { name: 'Ground flaxseed', amount: '1 tbsp', section: 'Pantry' },
    ],
    steps: ['Combine oats, milk, and flax in a jar.', 'Stir well and seal.', 'Refrigerate overnight.', 'Top with sliced banana before eating.'],
  },
  {
    id: 'b4', mealType: 'breakfast', name: 'Avocado Toast & Egg', gentle: false, time: '10 min',
    protein: 'egg', plants: 'avocado', fibre: 'whole grain bread', carbs: 'whole grain bread',
    ingredients: [
      { name: 'Whole grain bread', amount: '1 slice', section: 'Bakery' },
      { name: 'Avocado', amount: '1/2', section: 'Produce' },
      { name: 'Eggs', amount: '1', section: 'Dairy & Eggs' },
    ],
    steps: ['Toast the bread.', 'Mash avocado and spread over toast.', 'Fry or poach the egg.', 'Place the egg on top and season.'],
  },
  {
    id: 'b5', mealType: 'breakfast', name: 'Cottage Cheese & Peach', gentle: true, time: '5 min',
    protein: 'cottage cheese', plants: 'peeled peach', fibre: 'light', carbs: 'none',
    ingredients: [
      { name: 'Cottage cheese', amount: '1 cup', section: 'Dairy & Eggs' },
      { name: 'Peach (peeled or canned)', amount: '1, sliced', section: 'Produce' },
    ],
    steps: ['Spoon cottage cheese into a bowl.', 'Peel and slice the peach.', 'Top the cottage cheese with peach slices.'],
  },
  {
    id: 'b6', mealType: 'breakfast', name: 'Plain Scrambled Eggs & White Toast', gentle: true, time: '10 min',
    protein: 'eggs', plants: 'none', fibre: 'minimal', carbs: 'white toast',
    ingredients: [
      { name: 'Eggs', amount: '2', section: 'Dairy & Eggs' },
      { name: 'White bread', amount: '1 slice', section: 'Bakery' },
    ],
    steps: ['Whisk eggs with a pinch of salt.', 'Scramble gently in a lightly oiled pan.', 'Toast the bread.', 'Serve eggs alongside the toast.'],
  },
  {
    id: 'b7', mealType: 'breakfast', name: 'Banana & Nut Butter Rice Cakes', gentle: true, time: '5 min',
    protein: 'smooth nut butter', plants: 'banana', fibre: 'light', carbs: 'rice cakes',
    ingredients: [
      { name: 'Rice cakes', amount: '2', section: 'Pantry' },
      { name: 'Smooth nut butter', amount: '2 tbsp', section: 'Pantry' },
      { name: 'Banana', amount: '1, sliced', section: 'Produce' },
    ],
    steps: ['Spread nut butter evenly on the rice cakes.', 'Top with banana slices.'],
  },
  {
    id: 'b8', mealType: 'breakfast', name: 'Green Smoothie', gentle: false, time: '5 min',
    protein: 'protein powder', plants: 'spinach & banana', fibre: 'chia seeds', carbs: 'oat milk',
    ingredients: [
      { name: 'Protein powder', amount: '1 scoop', section: 'Pantry' },
      { name: 'Spinach', amount: '1 cup', section: 'Produce' },
      { name: 'Banana', amount: '1', section: 'Produce' },
      { name: 'Oat milk', amount: '1 cup', section: 'Dairy & Eggs' },
      { name: 'Chia seeds', amount: '1 tsp', section: 'Pantry' },
    ],
    steps: ['Add all ingredients to a blender.', 'Blend until smooth.', 'Pour into a glass and serve.'],
  },

  // ---- Lunch ----
  {
    id: 'l1', mealType: 'lunch', name: 'Grilled Chicken Salad', gentle: false, time: '20 min',
    protein: 'chicken breast', plants: 'mixed greens, cucumber, tomato', fibre: 'chickpeas', carbs: 'whole grain roll',
    ingredients: [
      { name: 'Chicken breast', amount: '150g', section: 'Protein' },
      { name: 'Mixed greens', amount: '2 cups', section: 'Produce' },
      { name: 'Cucumber', amount: '1/2, sliced', section: 'Produce' },
      { name: 'Cherry tomatoes', amount: '1/2 cup', section: 'Produce' },
      { name: 'Chickpeas', amount: '1/2 cup', section: 'Pantry' },
      { name: 'Whole grain roll', amount: '1', section: 'Bakery' },
    ],
    steps: ['Season and grill the chicken, about 6–7 min per side.', 'Let it rest, then slice.', 'Toss greens, cucumber, tomato, and chickpeas in a bowl.', 'Top with sliced chicken and serve with the roll.'],
  },
  {
    id: 'l2', mealType: 'lunch', name: 'Turkey & Hummus Wrap', gentle: false, time: '10 min',
    protein: 'turkey', plants: 'lettuce & shredded carrot', fibre: 'hummus', carbs: 'whole wheat wrap',
    ingredients: [
      { name: 'Sliced turkey', amount: '100g', section: 'Protein' },
      { name: 'Whole wheat wrap', amount: '1', section: 'Bakery' },
      { name: 'Hummus', amount: '2 tbsp', section: 'Pantry' },
      { name: 'Lettuce', amount: '1 handful', section: 'Produce' },
      { name: 'Carrot', amount: '1, shredded', section: 'Produce' },
    ],
    steps: ['Spread hummus evenly on the wrap.', 'Layer turkey, lettuce, and shredded carrot.', 'Roll up tightly and slice in half.'],
  },
  {
    id: 'l3', mealType: 'lunch', name: 'Salmon & Quinoa Bowl', gentle: false, time: '25 min',
    protein: 'salmon', plants: 'roasted broccoli', fibre: 'quinoa', carbs: 'quinoa',
    ingredients: [
      { name: 'Salmon fillet', amount: '150g', section: 'Protein' },
      { name: 'Quinoa', amount: '1/2 cup dry', section: 'Pantry' },
      { name: 'Broccoli', amount: '1 cup florets', section: 'Produce' },
    ],
    steps: ['Cook quinoa per package directions.', 'Season salmon and broccoli, roast at 400°F for 12–15 min.', 'Fluff the quinoa.', 'Serve salmon and broccoli over the quinoa.'],
  },
  {
    id: 'l4', mealType: 'lunch', name: 'Lentil Soup & Side Salad', gentle: false, time: '30 min',
    protein: 'lentils', plants: 'mixed greens', fibre: 'lentils & carrots', carbs: 'whole grain crackers',
    ingredients: [
      { name: 'Lentils', amount: '3/4 cup dry', section: 'Pantry' },
      { name: 'Carrots', amount: '2, diced', section: 'Produce' },
      { name: 'Mixed greens', amount: '1 cup', section: 'Produce' },
      { name: 'Whole grain crackers', amount: '6', section: 'Pantry' },
    ],
    steps: ['Simmer lentils and carrots in broth or water for 20 min, until tender.', 'Season to taste.', 'Toss the mixed greens as a side salad.', 'Serve soup with crackers and the salad.'],
  },
  {
    id: 'l5', mealType: 'lunch', name: 'White Rice & Poached Chicken Bowl', gentle: true, time: '25 min',
    protein: 'chicken breast', plants: 'peeled cooked zucchini', fibre: 'minimal', carbs: 'white rice',
    ingredients: [
      { name: 'Chicken breast', amount: '150g', section: 'Protein' },
      { name: 'White rice', amount: '3/4 cup dry', section: 'Pantry' },
      { name: 'Zucchini', amount: '1, peeled', section: 'Produce' },
    ],
    steps: ['Cook rice per package directions.', 'Poach chicken in gently simmering water until cooked through, then shred.', 'Peel zucchini and cook until very soft.', 'Serve chicken and zucchini over rice.'],
  },
  {
    id: 'l6', mealType: 'lunch', name: 'Egg Salad on White Bread', gentle: true, time: '15 min',
    protein: 'eggs', plants: 'none', fibre: 'minimal', carbs: 'white bread',
    ingredients: [
      { name: 'Eggs', amount: '3', section: 'Dairy & Eggs' },
      { name: 'Mayonnaise', amount: '1 tbsp', section: 'Pantry' },
      { name: 'White bread', amount: '2 slices', section: 'Bakery' },
    ],
    steps: ['Boil eggs for 10 minutes, then cool and peel.', 'Mash eggs with mayonnaise and a pinch of salt.', 'Spread on white bread.'],
  },
  {
    id: 'l7', mealType: 'lunch', name: 'Plain Baked Fish & Mashed Potato', gentle: true, time: '25 min',
    protein: 'white fish', plants: 'none', fibre: 'minimal', carbs: 'mashed potato (peeled)',
    ingredients: [
      { name: 'White fish fillet', amount: '150g', section: 'Protein' },
      { name: 'Potatoes', amount: '2, peeled', section: 'Produce' },
      { name: 'Butter', amount: '1 tbsp', section: 'Dairy & Eggs' },
    ],
    steps: ['Bake fish plain at 375°F for 15 min, until flaky.', 'Boil peeled potatoes until soft, about 15 min.', 'Mash potatoes with butter.', 'Serve fish alongside the mashed potato.'],
  },
  {
    id: 'l8', mealType: 'lunch', name: 'Turkey & Cheese Roll-ups with Crackers', gentle: true, time: '5 min',
    protein: 'turkey', plants: 'none', fibre: 'minimal', carbs: 'plain crackers',
    ingredients: [
      { name: 'Sliced turkey', amount: '100g', section: 'Protein' },
      { name: 'Sliced cheese', amount: '2 slices', section: 'Dairy & Eggs' },
      { name: 'Plain crackers', amount: '8', section: 'Pantry' },
    ],
    steps: ['Lay out turkey and cheese slices.', 'Roll each pair up tightly.', 'Serve with plain crackers.'],
  },

  // ---- Dinner ----
  {
    id: 'd1', mealType: 'dinner', name: 'Baked Salmon, Sweet Potato & Asparagus', gentle: false, time: '30 min',
    protein: 'salmon', plants: 'asparagus', fibre: 'sweet potato', carbs: 'sweet potato',
    ingredients: [
      { name: 'Salmon fillet', amount: '150g', section: 'Protein' },
      { name: 'Sweet potato', amount: '1, cubed', section: 'Produce' },
      { name: 'Asparagus', amount: '1 bunch', section: 'Produce' },
    ],
    steps: ['Roast cubed sweet potato at 400°F for 15 min.', 'Add salmon and asparagus to the tray.', 'Bake a further 12–15 min, until salmon flakes easily.', 'Season and serve.'],
  },
  {
    id: 'd2', mealType: 'dinner', name: 'Chicken & Vegetable Stir-Fry over Brown Rice', gentle: false, time: '25 min',
    protein: 'chicken thigh', plants: 'broccoli, bell pepper, carrot', fibre: 'brown rice', carbs: 'brown rice',
    ingredients: [
      { name: 'Chicken thigh', amount: '200g, sliced', section: 'Protein' },
      { name: 'Broccoli', amount: '1 cup florets', section: 'Produce' },
      { name: 'Bell pepper', amount: '1, sliced', section: 'Produce' },
      { name: 'Carrot', amount: '1, sliced', section: 'Produce' },
      { name: 'Brown rice', amount: '3/4 cup dry', section: 'Pantry' },
    ],
    steps: ['Cook brown rice per package directions.', 'Stir-fry chicken until browned, about 5 min.', 'Add vegetables and stir-fry 5–6 min more, until tender-crisp.', 'Serve over the cooked rice.'],
  },
  {
    id: 'd3', mealType: 'dinner', name: 'Turkey Chili', gentle: false, time: '35 min',
    protein: 'ground turkey', plants: 'onion & bell pepper', fibre: 'black beans', carbs: 'cornbread',
    ingredients: [
      { name: 'Ground turkey', amount: '250g', section: 'Protein' },
      { name: 'Black beans', amount: '1 can, drained', section: 'Pantry' },
      { name: 'Onion', amount: '1/2, diced', section: 'Produce' },
      { name: 'Bell pepper', amount: '1, diced', section: 'Produce' },
      { name: 'Cornbread', amount: '1 slice', section: 'Bakery' },
    ],
    steps: ['Brown turkey with onion and pepper, about 8 min.', 'Add black beans and chili spices to taste.', 'Simmer 15 min, stirring occasionally.', 'Serve with a slice of cornbread.'],
  },
  {
    id: 'd4', mealType: 'dinner', name: 'Grilled Steak, Roasted Vegetables & Quinoa', gentle: false, time: '30 min',
    protein: 'lean steak', plants: 'zucchini & carrot', fibre: 'quinoa', carbs: 'quinoa',
    ingredients: [
      { name: 'Lean steak', amount: '180g', section: 'Protein' },
      { name: 'Zucchini', amount: '1, sliced', section: 'Produce' },
      { name: 'Carrot', amount: '2, sliced', section: 'Produce' },
      { name: 'Quinoa', amount: '1/2 cup dry', section: 'Pantry' },
    ],
    steps: ['Cook quinoa per package directions.', 'Roast zucchini and carrot at 400°F for 18–20 min.', 'Grill steak to preference, then rest 5 min before slicing.', 'Plate steak with vegetables and quinoa.'],
  },
  {
    id: 'd5', mealType: 'dinner', name: 'Shrimp & Zucchini Noodle Skillet', gentle: false, time: '15 min',
    protein: 'shrimp', plants: 'zucchini noodles & cherry tomato', fibre: 'light', carbs: 'light',
    ingredients: [
      { name: 'Shrimp', amount: '200g, peeled', section: 'Protein' },
      { name: 'Zucchini', amount: '2, spiralized', section: 'Produce' },
      { name: 'Cherry tomatoes', amount: '1/2 cup, halved', section: 'Produce' },
    ],
    steps: ['Sauté shrimp in a hot skillet until pink, about 3 min.', 'Add zucchini noodles and tomatoes.', 'Toss 2–3 min, just until warmed through.', 'Season and serve immediately.'],
  },
  {
    id: 'd6', mealType: 'dinner', name: 'Plain Grilled Chicken, White Rice & Cooked Carrots', gentle: true, time: '25 min',
    protein: 'chicken breast', plants: 'peeled cooked carrots', fibre: 'minimal', carbs: 'white rice',
    ingredients: [
      { name: 'Chicken breast', amount: '150g', section: 'Protein' },
      { name: 'White rice', amount: '3/4 cup dry', section: 'Pantry' },
      { name: 'Carrots', amount: '2, peeled', section: 'Produce' },
    ],
    steps: ['Cook rice per package directions.', 'Grill or pan-cook chicken plain, about 6–7 min per side.', 'Peel and boil carrots until very soft, about 12 min.', 'Serve chicken with rice and carrots.'],
  },
  {
    id: 'd7', mealType: 'dinner', name: 'Baked White Fish & Mashed Potato', gentle: true, time: '25 min',
    protein: 'white fish', plants: 'none', fibre: 'minimal', carbs: 'mashed potato (peeled)',
    ingredients: [
      { name: 'White fish fillet', amount: '150g', section: 'Protein' },
      { name: 'Potatoes', amount: '2, peeled', section: 'Produce' },
      { name: 'Butter', amount: '1 tbsp', section: 'Dairy & Eggs' },
    ],
    steps: ['Bake fish plain at 375°F for 15 min.', 'Boil peeled potatoes until soft, about 15 min.', 'Mash potatoes with butter.', 'Serve fish alongside the mashed potato.'],
  },
  {
    id: 'd8', mealType: 'dinner', name: 'Turkey Meatballs in Broth with White Pasta', gentle: true, time: '30 min',
    protein: 'ground turkey', plants: 'none', fibre: 'minimal', carbs: 'white pasta',
    ingredients: [
      { name: 'Ground turkey', amount: '250g', section: 'Protein' },
      { name: 'White pasta', amount: '100g dry', section: 'Pantry' },
      { name: 'Broth', amount: '2 cups', section: 'Pantry' },
    ],
    steps: ['Form turkey into small meatballs.', 'Simmer meatballs gently in broth for 15 min, until cooked through.', 'Cook pasta per package directions.', 'Serve meatballs and broth over the pasta.'],
  },
];

export const BUSY_SNACKS = [
  { name: 'Hard-boiled eggs', section: 'Dairy & Eggs' },
  { name: 'Mixed nuts', section: 'Pantry' },
  { name: 'String cheese', section: 'Dairy & Eggs' },
  { name: 'Apple & peanut butter', section: 'Produce' },
  { name: 'Greek yogurt cup', section: 'Dairy & Eggs' },
  { name: 'Baby carrots & hummus cup', section: 'Produce' },
  { name: 'Beef jerky', section: 'Protein' },
  { name: 'Roasted chickpeas', section: 'Pantry' },
];

export const DIVERTICULITIS_INFO = {
  remission:
    'In remission, higher fibre supports gut health — whole grains, legumes, vegetables with skins, nuts, and seeds are generally well tolerated and encouraged.',
  flare:
    'During a flare, a temporary low-residue diet reduces mechanical load on the gut — favor well-cooked, peeled, skinless, seedless foods: white rice, white bread, peeled soft fruit, and plain cooked proteins.',
  disclaimer: 'This is general reference information, not medical advice. Confirm specifics with your doctor, especially during or after a flare.',
};
