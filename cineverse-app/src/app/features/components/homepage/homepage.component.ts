import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticlesService } from '../../../core/services/articles.service';
import { ReviewsService } from '../../../core/services/reviews.service';
import { Article } from '../../../core/model/interfaces';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  template: `
    <div class="h-screen bg-hero flex items-center justify-center">
      <app-navbar></app-navbar>
    </div>
    <div class="bg-hero"></div>
    <!-- ARTICOLI -->
    <h2 class="text-2xl font-bold p-6">Articoli</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <div
        *ngFor="let article of articles"
        class="bg-white shadow-md rounded-lg overflow-hidden"
      >
        <img
          *ngIf="article.coverImage?.url"
          class="w-full h-60 object-cover"
          [src]="'http://localhost:3000' + article.coverImage?.url"
          [alt]="article.coverImage?.alt || 'Cover image'"
        />

        <div class="p-4">
          <h2 class="text-xl font-bold mb-2">{{ article.title }}</h2>
          <p class="text-sm text-gray-600 mb-2">
            Categoria:
            <span class="font-medium">{{ article.articleType }}</span>
          </p>
          <p class="text-gray-700 mb-4">{{ article.content }}</p>

          <div *ngIf="article.writer">
            <p class="font-semibold">Autore: {{ article.writer.name }}</p>
            <p class="text-sm text-gray-500 italic">{{ article.writer.bio }}</p>
          </div>

          <p class="font-semibold">Attori:</p>
          <ul class="list-disc list-inside text-sm">
            <li *ngFor="let actor of article.actors">{{ actor.actorName }}</li>
          </ul>
        </div>

        <div class="mt-3 text-sm text-gray-500 p-4">
          <p>Voti: {{ article.votes }}</p>
          <p>Visualizzazioni: {{ article.views }}</p>
          <p>Pubblicato: {{ article.createdAt | date : 'medium' }}</p>
        </div>
      </div>
    </div>

    <!-- RECENSIONI -->
    <h2 class="text-2xl font-bold p-6">Recensioni</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <div
        *ngFor="let review of reviews"
        class="bg-white shadow-md rounded-lg overflow-hidden"
      >
        <img
          *ngIf="review.coverImage?.url"
          class="w-full h-60 object-cover"
          [src]="'http://localhost:3000' + review.coverImage?.url"
          [alt]="review.coverImage?.alt || 'Cover image'"
        />

        <div class="p-4">
          <h2 class="text-xl font-bold mb-2">{{ review.movieTitle }}</h2>
          <p class="text-sm text-gray-600 mb-2">
            Genere:
            <span class="font-medium">{{ review.genre }}</span>
          </p>
          <p class="text-gray-700 mb-4">{{ review.content }}</p>

          <div *ngIf="review.writer">
            <p class="font-semibold">Scrittore: {{ review.writer.name }}</p>
          </div>

          <div *ngIf="review.actors?.length > 0" class="mt-3">
            <p class="font-semibold">Attori:</p>
            <ul class="list-disc list-inside text-sm">
              <li *ngFor="let actor of review.actors">{{ actor.name }}</li>
            </ul>
          </div>
        </div>

        <div class="mt-3 text-sm text-gray-500 p-4">
          <p>Voti: {{ review.votes }}</p>
          <p>Visualizzazioni: {{ review.views }}</p>
          <p>Pubblicato: {{ review.createdAt | date : 'medium' }}</p>
        </div>
      </div>
    </div>
    <div>{{ reviews | json }}</div>
  `,
  styles: `
.bg-hero {
    background-image: url('/assets/logo-homepage.png');
    background-size: cover;
    background-position: center;
    width: 100%;
  }`,
})
export class HomepageComponent implements OnInit {
  articles: Article[] = [];
  reviews: any[] = [];

  constructor(
    private articlesService: ArticlesService,
    private reviewsService: ReviewsService
  ) {}

  ngOnInit(): void {
    // Chiamata articoli
    this.articlesService.getAllArticles().subscribe((data: any) => {
      this.articles = data.docs;
    });

    // Chiamata recensioni
    this.reviewsService.getAllReviews().subscribe((data: any) => {
      this.reviews = data.docs;
    });
  }
}
