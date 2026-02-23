import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DEFAULT_RECIPES } from '../../../data/default-recipes';
import { Recipe, RecipeCategory } from '../../../models/recipe.model';
import { RecipeService } from '../../../services/recipe';

type SampleRecipe = Omit<Recipe, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

const CATEGORIES: RecipeCategory[] = [
  'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Drink', 'Other',
];

@Component({
  selector: 'app-sample-recipes-dialog',
  standalone: false,
  templateUrl: './sample-recipes-dialog.html',
  styleUrl: './sample-recipes-dialog.scss',
})
export class SampleRecipesDialog implements OnInit {
  allRecipes: SampleRecipe[] = DEFAULT_RECIPES;
  filteredRecipes: SampleRecipe[] = DEFAULT_RECIPES;
  categories = CATEGORIES;

  categoryControl = new FormControl<RecipeCategory | ''>('');
  addedTitles = new Set<string>();
  addedCount = 0;

  constructor(
    private dialogRef: MatDialogRef<SampleRecipesDialog>,
    private recipeService: RecipeService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.categoryControl.valueChanges.subscribe(cat => {
      this.filteredRecipes = cat
        ? this.allRecipes.filter(r => r.category === cat)
        : this.allRecipes;
    });
  }

  isAdded(recipe: SampleRecipe): boolean {
    return this.addedTitles.has(recipe.title);
  }

  addRecipe(recipe: SampleRecipe): void {
    if (this.isAdded(recipe)) return;
    this.recipeService.create(recipe);
    this.addedTitles.add(recipe.title);
    this.addedCount++;
  }

  addAll(): void {
    const toAdd = this.filteredRecipes.filter(r => !this.isAdded(r));
    toAdd.forEach(r => this.addRecipe(r));
    if (toAdd.length > 0) {
      this.snack.open(`${toAdd.length} recipe${toAdd.length > 1 ? 's' : ''} added!`, 'Close', {
        duration: 2500,
      });
    }
  }

  totalTime(recipe: SampleRecipe): number {
    return recipe.prepTimeMinutes + recipe.cookTimeMinutes;
  }

  close(): void {
    this.dialogRef.close(this.addedCount > 0);
  }
}
