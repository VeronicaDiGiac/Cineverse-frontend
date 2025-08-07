import { Routes } from '@angular/router';
import { HomepageComponent } from './features/components/homepage/homepage.component';
import { ArticlesComponent } from './features/components/articles/articles.component';

export const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'article', component: ArticlesComponent },
];
