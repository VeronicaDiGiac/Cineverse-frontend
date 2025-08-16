import { Component } from '@angular/core';
import { ReviewsService } from '../../../core/services/reviews.service';
import { JsonPipe } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [JsonPipe, CommonModule],
  template: `
    <div class="p-6">
      <!-- Reviews List -->
      <div
        *ngIf="reviews.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          *ngFor="let review of reviews"
          class="bg-white shadow-md rounded-lg overflow-hidden"
        >
          <img
            *ngIf="review.coverImage?.url"
            [src]="'http://localhost:3000' + review.coverImage.url"
            [alt]="review.coverImage.alt || review.movieTitle"
            class="w-full h-48 object-cover"
          />

          <div class="p-4">
            <h2 class="text-xl font-bold mb-2">{{ review.title }}</h2>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-medium">{{ review.movieTitle }}</span> ({{
                review.releaseYear
              }})
            </p>
            <p class="text-sm text-gray-600 mb-2">Genere: {{ review.genre }}</p>

            <div *ngIf="review.actors?.length" class="mb-2">
              <p class="text-sm font-medium">Attori:</p>
              <ul class="text-sm">
                <li *ngFor="let actor of review.actors">{{ actor.name }}</li>
              </ul>
            </div>

            <p class="text-gray-700 line-clamp-3">{{ review.content }}</p>

            <div class="mt-4 flex justify-between items-center">
              <div>
                <p class="text-sm">Scritto da: {{ review.writer.name }}</p>
                <p class="text-xs text-gray-500">{{ review.writer.bio }}</p>
              </div>
              <img
                *ngIf="review.writer.photo?.url"
                [src]="'http://localhost:3000' + review.writer.photo.url"
                [alt]="review.writer.photo.alt"
                class="w-10 h-10 rounded-full object-cover"
              />
            </div>

            <div class="mt-4 flex justify-between text-sm text-gray-500">
              <span>Voti: {{ review.votes || 0 }}</span>
              <span>Visualizzazioni: {{ review.views || 0 }}</span>
              <span>{{ review.createdAt | date : 'shortDate' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading/Empty States -->
      <div *ngIf="loading" class="text-center p-8">
        <p>Caricamento recensioni in corso...</p>
      </div>

      <div *ngIf="!loading && reviews.length === 0" class="text-center p-8">
        <p>Nessuna recensione trovata</p>
        <button
          (click)="loadAllReviews()"
          class="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Ricarica
        </button>
      </div>

      <!-- Debug JSON (optional) -->
      <pre *ngIf="showDebug" class="mt-6 bg-gray-100 p-4 rounded text-xs">{{
        reviews | json
      }}</pre>
    </div>
  `,
})
export class ReviewsComponent {
  reviews: any[] = [];
  loading: boolean = false;
  showDebug: boolean = true; // Set to true to see the raw JSON

  constructor(private reviewsService: ReviewsService) {}

  ngOnInit(): void {
    this.loadAllReviews();
  }

  loadAllReviews(): void {
    this.loading = true;
    this.reviewsService.getAllReviews().subscribe({
      next: (response: any) => {
        this.reviews = response.docs || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading reviews:', err);
        this.reviews = [];
        this.loading = false;
      },
    });
  }
}
