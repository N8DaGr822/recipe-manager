import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Recipe } from '../../../models/recipe.model';
import { RecipeService } from '../../../services/recipe';

@Component({
  selector: 'app-recipe-detail',
  standalone: false,
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetail implements OnInit {
  recipe: Recipe | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.recipe = this.recipeService.getById(id) ?? null;
    if (!this.recipe) {
      this.snack.open('Recipe not found.', 'Close', { duration: 3000 });
      this.router.navigate(['/recipes']);
    }
  }

  delete(): void {
    if (!this.recipe) return;
    this.recipeService.delete(this.recipe.id);
    this.snack.open('Recipe deleted.', 'Close', { duration: 2000 });
    this.router.navigate(['/recipes']);
  }

  totalTime(): number {
    return (this.recipe?.prepTimeMinutes ?? 0) + (this.recipe?.cookTimeMinutes ?? 0);
  }
}
