import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { App } from './app';
import { Home } from './home/home';
import { Course } from './course/course';
import { About } from './about/about';
import { CoursesList } from './courses-list/courses-list';
import { RecipeComponent } from './recipe/recipe';
import { IngredientsComponent } from './ingredients/ingredients';
import { InstructionsComponent } from './instructions/instructions';
import { BreadComments } from './bread-comments/bread-comments';
import { BreadProcessComponent } from './bread-process/bread-process';
import { CourseCatalogComponent } from './course-catalog/course-catalog';
import { AuthFormComponent } from './auth-form/auth-form';
import { BreadCrudComponent } from './bread-crud/bread-crud';
import { RatingStarsPipe } from './pipes/rating-stars-pipe';

const routes = [
  { path: '', component: Home },
  { path: 'course', component: Course },
  { path: 'about', component: About },
  { path: 'comments', component: BreadComments },
  { path: 'courses-list', component: CoursesList },
  { path: 'recipe', component: RecipeComponent },
  { path: 'bread-process', component: BreadProcessComponent },
  { path: 'catalog', component: CourseCatalogComponent },
  { path: 'auth', component: AuthFormComponent },
  { path: 'bread-crud', component: BreadCrudComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    App,
    Home,
    Course,
    About,
    BreadComments,
    CoursesList,
    RecipeComponent,
    IngredientsComponent,
    InstructionsComponent,
    BreadProcessComponent,
    CourseCatalogComponent,
    AuthFormComponent,
    BreadCrudComponent,
    RatingStarsPipe,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    provideHttpClient(),
  ],
  bootstrap: [App]
})
export class AppModule { }