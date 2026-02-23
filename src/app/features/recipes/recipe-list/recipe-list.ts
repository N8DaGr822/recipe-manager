import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Recipe, RecipeCategory } from '../../../models/recipe.model';
import { RecipeService } from '../../../services/recipe';
import { SampleRecipesDialog } from '../sample-recipes-dialog/sample-recipes-dialog';

const CATEGORIES: RecipeCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Drink', 'Other'];

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.scss',
})
export class RecipeList implements OnInit {
  recipes: Recipe[] = [];
  categories = CATEGORIES;
  searchControl = new FormControl('');
  categoryControl = new FormControl('');

  constructor(
    private recipeService: RecipeService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadRecipes();
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.loadRecipes());
    this.categoryControl.valueChanges.subscribe(() => this.loadRecipes());
  }

  loadRecipes(): void {
    this.recipes = this.recipeService.search(
      this.searchControl.value ?? '',
      this.categoryControl.value ?? ''
    );
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.categoryControl.setValue('');
  }

  delete(id: string): void {
    this.recipeService.delete(id);
    this.loadRecipes();
  }

  totalTime(r: Recipe): number {
    return r.prepTimeMinutes + r.cookTimeMinutes;
  }

  openSampleRecipes(): void {
    const ref = this.dialog.open(SampleRecipesDialog, {
      width: '900px',
      maxWidth: '95vw',
      maxHeight: '90vh',
    });
    ref.afterClosed().subscribe(anyAdded => {
      if (anyAdded) this.loadRecipes();
    });
  }
}
