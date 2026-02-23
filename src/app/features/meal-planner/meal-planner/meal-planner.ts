import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MealPlan, MealEntry, MealType } from '../../../models/meal-plan.model';
import { Recipe } from '../../../models/recipe.model';
import { MealPlanService } from '../../../services/meal-plan';
import { RecipeService } from '../../../services/recipe';

const MEAL_TYPES: MealType[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

@Component({
  selector: 'app-meal-planner',
  standalone: false,
  templateUrl: './meal-planner.html',
  styleUrl: './meal-planner.scss',
})
export class MealPlanner implements OnInit {
  plan: MealPlan | null = null;
  weekStart = '';
  weekDates: string[] = [];
  dayNames = DAY_NAMES;
  mealTypes = MEAL_TYPES;
  recipes: Recipe[] = [];

  addingFor: { date: string; mealType: MealType } | null = null;
  recipeControl = new FormControl('');
  filteredRecipes: Recipe[] = [];

  constructor(
    private mealPlanService: MealPlanService,
    private recipeService: RecipeService
  ) {}

  ngOnInit(): void {
    this.recipes = this.recipeService.getForCurrentUser();
    this.filteredRecipes = this.recipes;
    this.loadWeek(this.mealPlanService.getWeekStart());

    this.recipeControl.valueChanges.subscribe(q => {
      const query = (q ?? '').toLowerCase();
      this.filteredRecipes = this.recipes.filter(r =>
        r.title.toLowerCase().includes(query)
      );
    });
  }

  loadWeek(weekStart: string): void {
    this.weekStart = weekStart;
    this.weekDates = this.mealPlanService.getWeekDates(weekStart);
    this.plan = this.mealPlanService.getOrCreatePlan(weekStart);
  }

  prevWeek(): void {
    const d = new Date(this.weekStart);
    d.setDate(d.getDate() - 7);
    this.loadWeek(d.toISOString().split('T')[0]);
  }

  nextWeek(): void {
    const d = new Date(this.weekStart);
    d.setDate(d.getDate() + 7);
    this.loadWeek(d.toISOString().split('T')[0]);
  }

  getMealsForSlot(date: string, mealType: MealType): MealEntry[] {
    const day = this.plan?.days.find(d => d.date === date);
    return day?.meals.filter(m => m.mealType === mealType) ?? [];
  }

  getRecipeName(recipeId: string): string {
    return this.recipes.find(r => r.id === recipeId)?.title ?? 'Unknown';
  }

  startAdding(date: string, mealType: MealType): void {
    this.addingFor = { date, mealType };
    this.recipeControl.setValue('');
    this.filteredRecipes = this.recipes;
  }

  addMeal(recipe: Recipe): void {
    if (!this.addingFor) return;
    this.mealPlanService.addMeal(this.weekStart, this.addingFor.date, {
      recipeId: recipe.id,
      mealType: this.addingFor.mealType,
    });
    this.plan = this.mealPlanService.getPlanForWeek(this.weekStart);
    this.addingFor = null;
  }

  removeMeal(date: string, mealId: string): void {
    this.mealPlanService.removeMeal(this.weekStart, date, mealId);
    this.plan = this.mealPlanService.getPlanForWeek(this.weekStart);
  }

  formatDate(iso: string): string {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  cancelAdding(): void {
    this.addingFor = null;
  }

  getDayCalories(date: string): number {
    const day = this.plan?.days.find(d => d.date === date);
    if (!day) return 0;
    return day.meals.reduce((total, entry) => {
      const cal = this.recipes.find(r => r.id === entry.recipeId)?.caloriesPerServing ?? 0;
      return total + cal;
    }, 0);
  }

  hasAnyCalories(): boolean {
    return this.weekDates.some(d => this.getDayCalories(d) > 0);
  }
}
