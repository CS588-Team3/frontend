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

export class Ingredient {
    ingredientID: string;
    userID: string;
    ingredientName: string;
    ingredientCategory: string;
    purchaseDate: Date;
    expirationDate: Date;
    quantity: number;
    qtyUnit: string;

    constructor(id: string, userID: string, ingredientName: string, ingredientCategory: string, purchaseDate: Date, expirationDate: Date, quantity: number, qtyUnit: string) {
        this.ingredientID = id;
        this.userID = 
        this.ingredientName = ingredientName;
        this.ingredientCategory = ingredientCategory;
        this.purchaseDate = purchaseDate;
        this.expirationDate = expirationDate;
        this.quantity = quantity;
        this.qtyUnit = qtyUnit;
    }
}

export class Recipe {
    recipeID: string;
    recipeName: string;
    recipeDescription: string;
    recipeInstruction: Date;
    ingredient: Ingredient;
    quantity: number;
    qtyUnit: string;

    constructor(id: string, recipeName: string, recipeDescription: string, recipeInstruction: Date, ingredient: Ingredient, quantity: number, qtyUnit: string) {
        this.recipeID = id;
        this.recipeName = recipeName;
        this.recipeDescription = recipeDescription;
        this.recipeInstruction = recipeInstruction;
        this.ingredient = ingredient;
        this.quantity = quantity;
        this.qtyUnit = qtyUnit;
    }
}

