import { Injectable } from '@angular/core';
import { Recipe } from '../models/recipe.model';
import { StorageService } from './storage';
import { AuthService } from './auth';

const RECIPES_KEY = 'rm_recipes';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  constructor(private storage: StorageService, private auth: AuthService) {}

  private all(): Recipe[] {
    return this.storage.get<Recipe[]>(RECIPES_KEY) ?? [];
  }

  private save(recipes: Recipe[]): void {
    this.storage.set(RECIPES_KEY, recipes);
  }

  getForCurrentUser(): Recipe[] {
    const userId = this.auth.currentUser()?.id;
    if (!userId) return [];
    return this.all().filter(r => r.userId === userId);
  }

  getById(id: string): Recipe | undefined {
    return this.all().find(r => r.id === id);
  }

  create(data: Omit<Recipe, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Recipe {
    const now = new Date().toISOString();
    const recipe: Recipe = {
      ...data,
      id: crypto.randomUUID(),
      userId: this.auth.currentUser()!.id,
      createdAt: now,
      updatedAt: now,
    };
    this.save([...this.all(), recipe]);
    return recipe;
  }

  update(id: string, data: Partial<Omit<Recipe, 'id' | 'userId' | 'createdAt'>>): Recipe | null {
    const recipes = this.all();
    const idx = recipes.findIndex(r => r.id === id);
    if (idx === -1) return null;
    const updated: Recipe = { ...recipes[idx], ...data, updatedAt: new Date().toISOString() };
    recipes[idx] = updated;
    this.save(recipes);
    return updated;
  }

  delete(id: string): void {
    this.save(this.all().filter(r => r.id !== id));
  }

  search(query: string, category?: string): Recipe[] {
    const q = query.toLowerCase();
    return this.getForCurrentUser().filter(r => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.ingredients.some(i => i.name.toLowerCase().includes(q));
      const matchesCategory = !category || r.category === category;
      return matchesQuery && matchesCategory;
    });
  }
}
