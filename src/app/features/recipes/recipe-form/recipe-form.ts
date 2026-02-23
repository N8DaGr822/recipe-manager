import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RecipeCategory } from '../../../models/recipe.model';
import { RecipeService } from '../../../services/recipe';

const CATEGORIES: RecipeCategory[] = ['Breakfast','Lunch','Dinner','Dessert','Snack','Drink','Other'];

@Component({
  selector: 'app-recipe-form',
  standalone: false,
  templateUrl: './recipe-form.html',
  styleUrl: './recipe-form.scss',
})
export class RecipeForm implements OnInit {
  form!: FormGroup;
  categories = CATEGORIES;
  isEdit = false;
  editId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private recipeService: RecipeService,
    private route: ActivatedRoute,
    public router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      prepTimeMinutes: [0, [Validators.required, Validators.min(0)]],
      cookTimeMinutes: [0, [Validators.required, Validators.min(0)]],
      servings: [2, [Validators.required, Validators.min(1)]],
      caloriesPerServing: [null, [Validators.min(0)]],
      ingredients: this.fb.array([]),
      instructions: ['', Validators.required],
    });

    this.editId = this.route.snapshot.paramMap.get('id');
    if (this.editId) {
      const recipe = this.recipeService.getById(this.editId);
      if (recipe) {
        this.isEdit = true;
        recipe.ingredients.forEach(() => this.addIngredient());
        this.form.patchValue(recipe);
        const ingredientsArray = this.form.get('ingredients') as FormArray;
        recipe.ingredients.forEach((ing, i) => ingredientsArray.at(i).patchValue(ing));
      }
    } else {
      this.addIngredient();
    }
  }

  get ingredientsArray(): FormArray {
    return this.form.get('ingredients') as FormArray;
  }

  addIngredient(): void {
    this.ingredientsArray.push(
      this.fb.group({
        id: [crypto.randomUUID()],
        name: ['', Validators.required],
        quantity: [1, [Validators.required, Validators.min(0)]],
        unit: ['', Validators.required],
      })
    );
  }

  removeIngredient(index: number): void {
    this.ingredientsArray.removeAt(index);
  }

  submit(): void {
    if (this.form.invalid) return;
    const value = this.form.value;

    if (this.isEdit && this.editId) {
      this.recipeService.update(this.editId, value);
      this.snack.open('Recipe updated!', 'Close', { duration: 2000 });
      this.router.navigate(['/recipes', this.editId]);
    } else {
      const recipe = this.recipeService.create(value);
      this.snack.open('Recipe created!', 'Close', { duration: 2000 });
      this.router.navigate(['/recipes', recipe.id]);
    }
  }
}
