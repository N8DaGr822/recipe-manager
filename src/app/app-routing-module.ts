import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', redirectTo: 'recipes', pathMatch: 'full' },
      {
        path: 'recipes',
        canActivate: [authGuard],
        loadChildren: () =>
          import('./features/recipes/recipes-module').then(m => m.RecipesModule),
      },
      {
        path: 'meal-planner',
        canActivate: [authGuard],
        loadChildren: () =>
          import('./features/meal-planner/meal-planner-module').then(m => m.MealPlannerModule),
      },
    ],
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth-module').then(m => m.AuthModule),
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
