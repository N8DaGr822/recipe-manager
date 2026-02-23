import { NgModule } from '@angular/core';
import { MealPlannerRoutingModule } from './meal-planner-routing-module';
import { MealPlanner } from './meal-planner/meal-planner';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [MealPlanner],
  imports: [SharedModule, MealPlannerRoutingModule],
})
export class MealPlannerModule {}
