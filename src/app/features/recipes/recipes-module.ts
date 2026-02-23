import { NgModule } from '@angular/core';
import { RecipesRoutingModule } from './recipes-routing-module';
import { RecipeList } from './recipe-list/recipe-list';
import { RecipeDetail } from './recipe-detail/recipe-detail';
import { RecipeForm } from './recipe-form/recipe-form';
import { SampleRecipesDialog } from './sample-recipes-dialog/sample-recipes-dialog';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [RecipeList, RecipeDetail, RecipeForm, SampleRecipesDialog],
  imports: [SharedModule, RecipesRoutingModule],
})
export class RecipesModule {}
