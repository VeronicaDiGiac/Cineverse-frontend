import { Routes } from '@angular/router';
import { HomepageComponent } from './features/components/homepage/homepage.component';
import { ArticlesComponent } from './features/components/articles/articles.component';
import { ReviewsComponent } from './features/components/reviews/reviews.component';

export const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'articles', component: ArticlesComponent },
  { path: 'reviews', component: ReviewsComponent },
];
