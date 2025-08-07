import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticlesService } from '../../../core/services/articles.service';
import { Article } from '../../../core/model/interfaces';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule],
  template: `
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
            <img
              *ngIf="article.writer.photo?.url"
              class="mt-2 w-16 h-16 object-cover rounded-full"
              [src]="'http://localhost:3000' + article.writer.photo?.url"
              [alt]="article.writer.photo?.alt"
            />
          </div>
          <!-- il controllo sugli attori bugga se lo inserisco -->
          <!-- <div *ngIf="article?.actors?.length > 0"class ="mt-3"> -->
          <p class="font-semibold">Attori:</p>
          <ul class="list-disc list-inside text-sm">
            <li *ngFor="let actor of article.actors">
              {{ actor.actorName }}
            </li>
          </ul>
        </div>

        <div class="mt-3 text-sm text-gray-500">
          <p>Voti: {{ article.votes }}</p>
          <p>Visualizzazioni: {{ article.views }}</p>
          <p>Pubblicato: {{ article.createdAt | date : 'medium' }}</p>
        </div>
      </div>
    </div>
    <!-- </div> -->
  `,
})
export class HomepageComponent implements OnInit {
  articles: Article[] = [];

  constructor(private articlesService: ArticlesService) {}

  ngOnInit(): void {
    this.articlesService.getAllArticles().subscribe((data: any) => {
      this.articles = data.docs;
    });
  }
}
