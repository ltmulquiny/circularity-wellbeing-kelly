// Meal templates: protein anchor / plants / fibre source / whole-food carbs
// framework. "gentle" templates use low-residue ingredients suitable for a
// diverticulitis flare (well-cooked, peeled, seedless, refined-grain).

export const MEAL_TEMPLATES = [
  // ---- Breakfast ----
  {
    id: 'b1', mealType: 'breakfast', name: 'Greek Yogurt & Berry Bowl', gentle: false,
    protein: 'Greek yogurt', plants: 'mixed berries', fibre: 'chia seeds', carbs: 'oats',
    ingredients: [
      { name: 'Greek yogurt', section: 'Dairy & Eggs' },
      { name: 'Mixed berries', section: 'Produce' },
      { name: 'Chia seeds', section: 'Pantry' },
      { name: 'Rolled oats', section: 'Pantry' },
    ],
    steps: ['Spoon yogurt into a bowl.', 'Top with berries, chia, and a handful of oats.'],
  },
  {
    id: 'b2', mealType: 'breakfast', name: 'Veggie Scramble', gentle: false,
    protein: 'eggs', plants: 'spinach & bell pepper', fibre: 'whole grain toast', carbs: 'whole grain toast',
    ingredients: [
      { name: 'Eggs', section: 'Dairy & Eggs' },
      { name: 'Spinach', section: 'Produce' },
      { name: 'Bell pepper', section: 'Produce' },
      { name: 'Whole grain bread', section: 'Bakery' },
    ],
    steps: ['Scramble eggs with chopped spinach and pepper.', 'Serve with a slice of toast.'],
  },
  {
    id: 'b3', mealType: 'breakfast', name: 'Overnight Oats', gentle: false,
    protein: 'milk or protein powder', plants: 'banana', fibre: 'oats & flax', carbs: 'oats',
    ingredients: [
      { name: 'Rolled oats', section: 'Pantry' },
      { name: 'Milk', section: 'Dairy & Eggs' },
      { name: 'Banana', section: 'Produce' },
      { name: 'Ground flaxseed', section: 'Pantry' },
    ],
    steps: ['Combine oats, milk, and flax in a jar.', 'Refrigerate overnight, top with banana.'],
  },
  {
    id: 'b4', mealType: 'breakfast', name: 'Avocado Toast & Egg', gentle: false,
    protein: 'egg', plants: 'avocado', fibre: 'whole grain bread', carbs: 'whole grain bread',
    ingredients: [
      { name: 'Whole grain bread', section: 'Bakery' },
      { name: 'Avocado', section: 'Produce' },
      { name: 'Eggs', section: 'Dairy & Eggs' },
    ],
    steps: ['Toast bread, mash avocado on top.', 'Add a fried or poached egg.'],
  },
  {
    id: 'b5', mealType: 'breakfast', name: 'Cottage Cheese & Peach', gentle: true,
    protein: 'cottage cheese', plants: 'peeled peach', fibre: 'light', carbs: 'none',
    ingredients: [
      { name: 'Cottage cheese', section: 'Dairy & Eggs' },
      { name: 'Peach (peeled or canned)', section: 'Produce' },
    ],
    steps: ['Spoon cottage cheese into a bowl.', 'Top with sliced peeled peach.'],
  },
  {
    id: 'b6', mealType: 'breakfast', name: 'Plain Scrambled Eggs & White Toast', gentle: true,
    protein: 'eggs', plants: 'none', fibre: 'minimal', carbs: 'white toast',
    ingredients: [
      { name: 'Eggs', section: 'Dairy & Eggs' },
      { name: 'White bread', section: 'Bakery' },
    ],
    steps: ['Scramble eggs plain.', 'Serve with a slice of white toast.'],
  },
  {
    id: 'b7', mealType: 'breakfast', name: 'Banana & Nut Butter Rice Cakes', gentle: true,
    protein: 'smooth nut butter', plants: 'banana', fibre: 'light', carbs: 'rice cakes',
    ingredients: [
      { name: 'Rice cakes', section: 'Pantry' },
      { name: 'Smooth nut butter', section: 'Pantry' },
      { name: 'Banana', section: 'Produce' },
    ],
    steps: ['Spread nut butter on rice cakes.', 'Top with banana slices.'],
  },
  {
    id: 'b8', mealType: 'breakfast', name: 'Green Smoothie', gentle: false,
    protein: 'protein powder', plants: 'spinach & banana', fibre: 'chia seeds', carbs: 'oat milk',
    ingredients: [
      { name: 'Protein powder', section: 'Pantry' },
      { name: 'Spinach', section: 'Produce' },
      { name: 'Banana', section: 'Produce' },
      { name: 'Oat milk', section: 'Dairy & Eggs' },
      { name: 'Chia seeds', section: 'Pantry' },
    ],
    steps: ['Blend everything until smooth.'],
  },

  // ---- Lunch ----
  {
    id: 'l1', mealType: 'lunch', name: 'Grilled Chicken Salad', gentle: false,
    protein: 'chicken breast', plants: 'mixed greens, cucumber, tomato', fibre: 'chickpeas', carbs: 'whole grain roll',
    ingredients: [
      { name: 'Chicken breast', section: 'Protein' },
      { name: 'Mixed greens', section: 'Produce' },
      { name: 'Cucumber', section: 'Produce' },
      { name: 'Cherry tomatoes', section: 'Produce' },
      { name: 'Chickpeas', section: 'Pantry' },
      { name: 'Whole grain roll', section: 'Bakery' },
    ],
    steps: ['Grill chicken, slice.', 'Toss with greens, veg, and chickpeas.'],
  },
  {
    id: 'l2', mealType: 'lunch', name: 'Turkey & Hummus Wrap', gentle: false,
    protein: 'turkey', plants: 'lettuce & shredded carrot', fibre: 'hummus', carbs: 'whole wheat wrap',
    ingredients: [
      { name: 'Sliced turkey', section: 'Protein' },
      { name: 'Whole wheat wrap', section: 'Bakery' },
      { name: 'Hummus', section: 'Pantry' },
      { name: 'Lettuce', section: 'Produce' },
      { name: 'Carrot', section: 'Produce' },
    ],
    steps: ['Spread hummus on wrap.', 'Layer turkey, lettuce, and shredded carrot, roll up.'],
  },
  {
    id: 'l3', mealType: 'lunch', name: 'Salmon & Quinoa Bowl', gentle: false,
    protein: 'salmon', plants: 'roasted broccoli', fibre: 'quinoa', carbs: 'quinoa',
    ingredients: [
      { name: 'Salmon fillet', section: 'Protein' },
      { name: 'Quinoa', section: 'Pantry' },
      { name: 'Broccoli', section: 'Produce' },
    ],
    steps: ['Roast salmon and broccoli.', 'Serve over cooked quinoa.'],
  },
  {
    id: 'l4', mealType: 'lunch', name: 'Lentil Soup & Side Salad', gentle: false,
    protein: 'lentils', plants: 'mixed greens', fibre: 'lentils & carrots', carbs: 'whole grain crackers',
    ingredients: [
      { name: 'Lentils', section: 'Pantry' },
      { name: 'Carrots', section: 'Produce' },
      { name: 'Mixed greens', section: 'Produce' },
      { name: 'Whole grain crackers', section: 'Pantry' },
    ],
    steps: ['Simmer lentils and carrots into a soup.', 'Serve with a side salad and crackers.'],
  },
  {
    id: 'l5', mealType: 'lunch', name: 'White Rice & Poached Chicken Bowl', gentle: true,
    protein: 'chicken breast', plants: 'peeled cooked zucchini', fibre: 'minimal', carbs: 'white rice',
    ingredients: [
      { name: 'Chicken breast', section: 'Protein' },
      { name: 'White rice', section: 'Pantry' },
      { name: 'Zucchini', section: 'Produce' },
    ],
    steps: ['Poach chicken until tender, shred.', 'Serve over white rice with peeled, cooked zucchini.'],
  },
  {
    id: 'l6', mealType: 'lunch', name: 'Egg Salad on White Bread', gentle: true,
    protein: 'eggs', plants: 'none', fibre: 'minimal', carbs: 'white bread',
    ingredients: [
      { name: 'Eggs', section: 'Dairy & Eggs' },
      { name: 'Mayonnaise', section: 'Pantry' },
      { name: 'White bread', section: 'Bakery' },
    ],
    steps: ['Mash boiled eggs with a little mayonnaise.', 'Spread on white bread.'],
  },
  {
    id: 'l7', mealType: 'lunch', name: 'Plain Baked Fish & Mashed Potato', gentle: true,
    protein: 'white fish', plants: 'none', fibre: 'minimal', carbs: 'mashed potato (peeled)',
    ingredients: [
      { name: 'White fish fillet', section: 'Protein' },
      { name: 'Potatoes', section: 'Produce' },
      { name: 'Butter', section: 'Dairy & Eggs' },
    ],
    steps: ['Bake fish plain with a little butter.', 'Serve with peeled mashed potato.'],
  },
  {
    id: 'l8', mealType: 'lunch', name: 'Turkey & Cheese Roll-ups with Crackers', gentle: true,
    protein: 'turkey', plants: 'none', fibre: 'minimal', carbs: 'plain crackers',
    ingredients: [
      { name: 'Sliced turkey', section: 'Protein' },
      { name: 'Sliced cheese', section: 'Dairy & Eggs' },
      { name: 'Plain crackers', section: 'Pantry' },
    ],
    steps: ['Roll turkey and cheese slices together.', 'Serve with plain crackers.'],
  },

  // ---- Dinner ----
  {
    id: 'd1', mealType: 'dinner', name: 'Baked Salmon, Sweet Potato & Asparagus', gentle: false,
    protein: 'salmon', plants: 'asparagus', fibre: 'sweet potato', carbs: 'sweet potato',
    ingredients: [
      { name: 'Salmon fillet', section: 'Protein' },
      { name: 'Sweet potato', section: 'Produce' },
      { name: 'Asparagus', section: 'Produce' },
    ],
    steps: ['Roast sweet potato until soft.', 'Bake salmon and asparagus alongside.'],
  },
  {
    id: 'd2', mealType: 'dinner', name: 'Chicken & Vegetable Stir-Fry over Brown Rice', gentle: false,
    protein: 'chicken thigh', plants: 'broccoli, bell pepper, carrot', fibre: 'brown rice', carbs: 'brown rice',
    ingredients: [
      { name: 'Chicken thigh', section: 'Protein' },
      { name: 'Broccoli', section: 'Produce' },
      { name: 'Bell pepper', section: 'Produce' },
      { name: 'Carrot', section: 'Produce' },
      { name: 'Brown rice', section: 'Pantry' },
    ],
    steps: ['Stir-fry chicken and vegetables.', 'Serve over cooked brown rice.'],
  },
  {
    id: 'd3', mealType: 'dinner', name: 'Turkey Chili', gentle: false,
    protein: 'ground turkey', plants: 'onion & bell pepper', fibre: 'black beans', carbs: 'cornbread',
    ingredients: [
      { name: 'Ground turkey', section: 'Protein' },
      { name: 'Black beans', section: 'Pantry' },
      { name: 'Onion', section: 'Produce' },
      { name: 'Bell pepper', section: 'Produce' },
      { name: 'Cornbread', section: 'Bakery' },
    ],
    steps: ['Brown turkey with onion and pepper.', 'Add beans and simmer, serve with cornbread.'],
  },
  {
    id: 'd4', mealType: 'dinner', name: 'Grilled Steak, Roasted Vegetables & Quinoa', gentle: false,
    protein: 'lean steak', plants: 'zucchini & carrot', fibre: 'quinoa', carbs: 'quinoa',
    ingredients: [
      { name: 'Lean steak', section: 'Protein' },
      { name: 'Zucchini', section: 'Produce' },
      { name: 'Carrot', section: 'Produce' },
      { name: 'Quinoa', section: 'Pantry' },
    ],
    steps: ['Grill steak to preference.', 'Roast vegetables, serve with cooked quinoa.'],
  },
  {
    id: 'd5', mealType: 'dinner', name: 'Shrimp & Zucchini Noodle Skillet', gentle: false,
    protein: 'shrimp', plants: 'zucchini noodles & cherry tomato', fibre: 'light', carbs: 'light',
    ingredients: [
      { name: 'Shrimp', section: 'Protein' },
      { name: 'Zucchini', section: 'Produce' },
      { name: 'Cherry tomatoes', section: 'Produce' },
    ],
    steps: ['Sauté shrimp until pink.', 'Add spiralized zucchini and tomatoes, toss briefly.'],
  },
  {
    id: 'd6', mealType: 'dinner', name: 'Plain Grilled Chicken, White Rice & Cooked Carrots', gentle: true,
    protein: 'chicken breast', plants: 'peeled cooked carrots', fibre: 'minimal', carbs: 'white rice',
    ingredients: [
      { name: 'Chicken breast', section: 'Protein' },
      { name: 'White rice', section: 'Pantry' },
      { name: 'Carrots', section: 'Produce' },
    ],
    steps: ['Grill chicken plain.', 'Serve with white rice and peeled, well-cooked carrots.'],
  },
  {
    id: 'd7', mealType: 'dinner', name: 'Baked White Fish & Mashed Potato', gentle: true,
    protein: 'white fish', plants: 'none', fibre: 'minimal', carbs: 'mashed potato (peeled)',
    ingredients: [
      { name: 'White fish fillet', section: 'Protein' },
      { name: 'Potatoes', section: 'Produce' },
      { name: 'Butter', section: 'Dairy & Eggs' },
    ],
    steps: ['Bake fish plain.', 'Serve with peeled mashed potato.'],
  },
  {
    id: 'd8', mealType: 'dinner', name: 'Turkey Meatballs in Broth with White Pasta', gentle: true,
    protein: 'ground turkey', plants: 'none', fibre: 'minimal', carbs: 'white pasta',
    ingredients: [
      { name: 'Ground turkey', section: 'Protein' },
      { name: 'White pasta', section: 'Pantry' },
      { name: 'Broth', section: 'Pantry' },
    ],
    steps: ['Form and simmer meatballs in broth.', 'Serve over plain white pasta.'],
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
