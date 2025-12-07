export class User {
  userID: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;

  constructor(id: string, firstName: string, lastName: string, email: string, password: string) {
    this.userID = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.password = password;
  }
}

export class Food {
  ingredientID: string;
  ingredientName: string;
  ingredientCategory: string;
  createDate: Date;
  expirationDate: Date;
  quantity: number;
  qtyUnit: string;

  constructor(id: string, name: string, category: string, created_at: Date, expire_date: Date, quantity: number, unit: string) {
    this.ingredientID = id;
    this.ingredientName = name;
    this.ingredientCategory = category;
    this.createDate = created_at;
    this.expirationDate = expire_date;
    this.quantity = quantity;
    this.qtyUnit = unit;
  }
}

export class Meal {
  title: string;
  readyInMinutes: number;
  servings: number;
  id: number;
  recipeId: number;


  constructor(title: string, readyInMinutes: number, servings: number, id: number, recipeId: number) {
    this.title = title;
    this.readyInMinutes = readyInMinutes;
    this.servings = servings;
    this.id = id;
    this.recipeId = recipeId;

  }
}

export class APIRecipe {
  recipeId: number;
  title: string;
  image: string;
  usedIngredients: string[];
  missedIngredients: string[];
  source: string;


  constructor(
    recipeId: number,
    title: string,
    image: string,
    usedIngredients: string[],
    missedIngredients: string[],
    source: string
  ) {
    this.recipeId = recipeId;
    this.title = title;
    this.image = image;
    this.usedIngredients = usedIngredients;
    this.missedIngredients = missedIngredients;
    this.source = source
  }
}


export class APIRecipeInstruction {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  summary: string;
  instructions: string;
  steps: string[];

  constructor(
    id: number,
    title: string,
    image: string,
    readyInMinutes: number,
    servings: number,
    summary: string,
    instructions: string,
    steps: string[]
  ) {
    this.id = id;
    this.title = title;
    this.image = image;
    this.readyInMinutes = readyInMinutes;
    this.servings = servings;
    this.summary = summary;
    this.instructions = instructions;
    this.steps = steps;
  }
}


export class DBRecipeInstruction {
  id: number;
  userId: number;
  recipeId: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  summary: string;
  instructions: string[];
  usedIngredients: string[];
  missedIngredients: string[];
  source: string


  constructor(
    id: number,
    userId: number,
    recipeId: number,
    title: string,
    image: string,
    readyInMinutes: number,
    servings: number,
    summary: string,
    instructions: string[],
    usedIngredients: string[],
    missedIngredients: string[],
    source: string
  ) {
    this.id = id;
    this.userId = userId;
    this.recipeId = recipeId;
    this.title = title;
    this.image = image;
    this.readyInMinutes = readyInMinutes;
    this.servings = servings;
    this.summary = summary;
    this.instructions = instructions;
    this.usedIngredients = usedIngredients;
    this.missedIngredients = missedIngredients;
    this.source = source;
  }
}

export class AIRecipe {
  recipeId: number;
  title: string;
  summary: string;
  readyInMinutes: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  missedIngredients: string[];
  source: string;


  constructor(
    recipeId: number,
    title: string,
    summary: string,
    readyInMinutes: number,
    servings: number,
    ingredients: string[],
    instructions: string[],
    missedIngredients: string[],
    source: string
  ) {
    this.recipeId = recipeId;
    this.title = title;
    this.summary = summary;
    this.readyInMinutes = readyInMinutes;
    this.servings = servings;
    this.ingredients = ingredients;
    this.instructions = instructions;
    this.missedIngredients = missedIngredients;
    this.source = source
  }
}