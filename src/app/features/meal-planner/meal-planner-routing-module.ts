import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MealPlanner } from './meal-planner/meal-planner';

const routes: Routes = [{ path: '', component: MealPlanner }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MealPlannerRoutingModule {}
