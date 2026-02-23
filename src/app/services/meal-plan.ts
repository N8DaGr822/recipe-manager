import { Injectable } from '@angular/core';
import { DayPlan, MealEntry, MealPlan } from '../models/meal-plan.model';
import { StorageService } from './storage';
import { AuthService } from './auth';

const MEAL_PLANS_KEY = 'rm_meal_plans';

@Injectable({ providedIn: 'root' })
export class MealPlanService {
  constructor(private storage: StorageService, private auth: AuthService) {}

  private all(): MealPlan[] {
    return this.storage.get<MealPlan[]>(MEAL_PLANS_KEY) ?? [];
  }

  private save(plans: MealPlan[]): void {
    this.storage.set(MEAL_PLANS_KEY, plans);
  }

  /** Returns the Monday ISO date string for a given date. */
  getWeekStart(date: Date = new Date()): string {
    const d = new Date(date);
    const day = d.getDay();
    const diff = (day === 0 ? -6 : 1 - day);
    d.setDate(d.getDate() + diff);
    return d.toISOString().split('T')[0];
  }

  getWeekDates(weekStart: string): string[] {
    const start = new Date(weekStart);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d.toISOString().split('T')[0];
    });
  }

  getPlanForWeek(weekStart: string): MealPlan | null {
    const userId = this.auth.currentUser()?.id;
    return this.all().find(p => p.userId === userId && p.weekStart === weekStart) ?? null;
  }

  getOrCreatePlan(weekStart: string): MealPlan {
    const existing = this.getPlanForWeek(weekStart);
    if (existing) return existing;

    const plan: MealPlan = {
      id: crypto.randomUUID(),
      userId: this.auth.currentUser()!.id,
      weekStart,
      days: this.getWeekDates(weekStart).map(date => ({ date, meals: [] })),
    };
    this.save([...this.all(), plan]);
    return plan;
  }

  addMeal(weekStart: string, date: string, entry: Omit<MealEntry, 'id'>): void {
    const plans = this.all();
    let plan = plans.find(p => p.userId === this.auth.currentUser()?.id && p.weekStart === weekStart);
    if (!plan) {
      plan = this.getOrCreatePlan(weekStart);
      plans.push(plan);
    }
    const day = plan.days.find(d => d.date === date);
    if (day) {
      day.meals.push({ ...entry, id: crypto.randomUUID() });
    }
    this.save(plans);
  }

  removeMeal(weekStart: string, date: string, mealId: string): void {
    const plans = this.all();
    const plan = plans.find(p => p.userId === this.auth.currentUser()?.id && p.weekStart === weekStart);
    if (!plan) return;
    const day = plan.days.find(d => d.date === date);
    if (day) {
      day.meals = day.meals.filter(m => m.id !== mealId);
    }
    this.save(plans);
  }
}
