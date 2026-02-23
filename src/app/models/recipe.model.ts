export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export type RecipeCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Dessert'
  | 'Snack'
  | 'Drink'
  | 'Other';

export interface Recipe {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: RecipeCategory;
  ingredients: Ingredient[];
  instructions: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing?: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}
