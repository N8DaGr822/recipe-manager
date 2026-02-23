export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export interface MealEntry {
  id: string;
  recipeId: string;
  mealType: MealType;
}

export interface DayPlan {
  date: string; // ISO date string YYYY-MM-DD
  meals: MealEntry[];
}

export interface MealPlan {
  id: string;
  userId: string;
  weekStart: string; // ISO date string for Monday of the week
  days: DayPlan[];
}
