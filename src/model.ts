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

    constructor(id: string,  name: string, category: string, created_at: Date, expire_date: Date, quantity: number, unit: string) {
        this.ingredientID = id;
        this.ingredientName = name;
        this.ingredientCategory = category;
        this.createDate = created_at;
        this.expirationDate = expire_date;
        this.quantity = quantity;
        this.qtyUnit = unit;
    }
}

export class Recipe {
    recipeID: string;
    recipeName: string;
    recipeDescription: string;
    recipeInstruction: Date;
    ingredient: Food;
    quantity: number;
    qtyUnit: string;

    constructor(id: string, recipeName: string, recipeDescription: string, recipeInstruction: Date, ingredient: Food, quantity: number, qtyUnit: string) {
        this.recipeID = id;
        this.recipeName = recipeName;
        this.recipeDescription = recipeDescription;
        this.recipeInstruction = recipeInstruction;
        this.ingredient = ingredient;
        this.quantity = quantity;
        this.qtyUnit = qtyUnit;
    }
}

