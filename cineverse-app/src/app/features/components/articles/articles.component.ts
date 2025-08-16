import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArticlesService } from '../../../core/services/articles.service';
import { Article } from '../../../core/model/interfaces';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">
      <!-- Filter Controls -->
      <div class="mb-6 bg-gray-100 p-4 rounded-lg">
        <h2 class="text-xl font-bold mb-4">Filtri Articoli</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Filtro per Attore -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Filtra per Attore</label
            >
            <div class="flex">
              <input
                type="text"
                [(ngModel)]="actorFilter"
                placeholder="Nome attore"
                class="flex-1 p-2 border rounded-l"
              />
              <button
                (click)="applyActorFilter()"
                class="bg-blue-500 text-white p-2 rounded-r hover:bg-blue-600"
              >
                Cerca
              </button>
            </div>
          </div>

          <!-- Filtro per Regista -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Filtra per Regista</label
            >
            <div class="flex">
              <input
                type="text"
                [(ngModel)]="directorFilter"
                placeholder="Nome regista"
                class="flex-1 p-2 border rounded-l"
              />
              <button
                (click)="applyDirectorFilter()"
                class="bg-blue-500 text-white p-2 rounded-r hover:bg-blue-600"
              >
                Cerca
              </button>
            </div>
          </div>

          <!-- Filtro per Genere -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Filtra per Genere</label
            >
            <div class="flex">
              <select
                [(ngModel)]="genreFilter"
                class="flex-1 p-2 border rounded-l"
              >
                <option value="">Tutti i generi</option>
                <option *ngFor="let genre of genres" [value]="genre.value">
                  {{ genre.label }}
                </option>
              </select>
              <button
                (click)="applyGenreFilter()"
                class="bg-blue-500 text-white p-2 rounded-r hover:bg-blue-600"
              >
                Cerca
              </button>
            </div>
          </div>

          <!-- Filtro per Tipo Articolo -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Filtra per Categoria</label
            >
            <div class="flex">
              <select
                [(ngModel)]="typeFilter"
                class="flex-1 p-2 border rounded-l"
              >
                <option value="">Tutte le categorie</option>
                <option *ngFor="let type of types" [value]="type.value">
                  {{ type.label }}
                </option>
              </select>
              <button
                (click)="applyTypeFilter()"
                class="bg-blue-500 text-white p-2 rounded-r hover:bg-blue-600"
              >
                Cerca
              </button>
            </div>
          </div>
        </div>

        <div class="mt-4 flex justify-between">
          <button
            (click)="getTopArticles()"
            class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Articoli più popolari
          </button>

          <button
            (click)="resetFilters()"
            class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Resetta filtri
          </button>
        </div>
      </div>

      <!-- Griglia Articoli -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          *ngFor="let article of articles"
          class="bg-white shadow-md rounded-lg overflow-hidden"
        >
          <img
            *ngIf="article.coverImage?.url"
            class="w-full h-60 object-cover"
            [src]="'http://localhost:3000' + article.coverImage?.url"
            [alt]="article.coverImage?.alt || 'Immagine copertina'"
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
              <p class="text-sm text-gray-500 italic">
                {{ article.writer.bio }}
              </p>
              <img
                *ngIf="article.writer.photo?.url"
                class="mt-2 w-16 h-16 object-cover rounded-full"
                [src]="'http://localhost:3000' + article.writer.photo?.url"
                [alt]="article.writer.photo?.alt"
              />
            </div>
            <div *ngIf="article?.actors as actors">
              <div *ngIf="(article.actors?.length ?? 0) > 0" class="mt-3">
                <p class="font-semibold">Attori:</p>
                <ul class="list-disc list-inside text-sm">
                  <li *ngFor="let actor of actors">
                    {{ actor.actorName }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-3 text-sm text-gray-500">
              <p>Voti: {{ article.votes }}</p>
              <p>Visualizzazioni: {{ article.views }}</p>
              <p>Pubblicato: {{ article.createdAt | date : 'medium' }}</p>
            </div>

            <div class="mt-4 flex justify-between items-center">
              <div class="flex items-center">
                <button
                  *ngFor="let star of [1, 2, 3, 4, 5]"
                  (click)="voteArticle(article.id, star)"
                  class="text-yellow-400 hover:text-yellow-500 mr-1"
                >
                  ★
                </button>
              </div>
              <button
                (click)="incrementView(article.id)"
                class="text-blue-500 hover:text-blue-700 text-sm"
              >
                Vedi articolo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p>{{ articles | json }}</p>
  `,
})
export class ArticlesComponent implements OnInit {
  articles: Article[] = [];
  actorFilter: string = '';
  directorFilter: string = '';
  genreFilter: string = '';
  typeFilter: string = '';

  genres = [
    { label: 'Drammatico', value: 'drammatico' },
    { label: 'Storico', value: 'storico' },
    { label: 'Fantascienza', value: 'fantascienza' },
    { label: 'Commedia', value: 'commedia' },
    { label: 'Azione', value: 'azione' },
    { label: 'Avventura', value: 'avventura' },
    { label: 'Horror', value: 'horror' },
    { label: 'Thriller', value: 'thriller' },
    { label: 'Giallo', value: 'giallo' },
    { label: 'Romantico', value: 'romantico' },
    { label: 'Animazione', value: 'animazione' },
    { label: 'Documentario', value: 'documentario' },
    { label: 'Musicale', value: 'musicale' },
    { label: 'Fantasy', value: 'fantasy' },
    { label: 'Biografico', value: 'biografico' },
    { label: 'Crime', value: 'crime' },
    { label: 'Western', value: 'western' },
    { label: 'Famiglia', value: 'famiglia' },
  ];

  types = [
    { label: 'Cinema', value: 'cinema' },
    { label: 'Gossip', value: 'gossip' },
    { label: 'Attualità', value: 'attualita' },
    { label: 'Premi e Festival', value: 'premi' },
    { label: 'Backstage', value: 'backstage' },
    { label: 'Intervista', value: 'intervista' },
    { label: 'Generale', value: 'generale' },
  ];

  constructor(private articlesService: ArticlesService) {}

  ngOnInit(): void {
    this.loadAllArticles();
    this.applyActorFilter();
    this.applyDirectorFilter();
    this.applyGenreFilter();
    this.applyTypeFilter();
    this.getTopArticles(5); // Carica i primi 5 articoli più letti all'inizio
    this.resetFilters(); // Resetta i filtri all'inizio
  }

  loadAllArticles(): void {
    this.articlesService.getAllArticles().subscribe((data: Article[]) => {
      this.articles = data;
    });
  }

  applyActorFilter(): void {
    if (!this.actorFilter) return;
    this.articlesService
      .getArticlesByActor(this.actorFilter)
      .subscribe((data: any[]) => {
        console.log('Risposta completa dal backend:', data);
        this.articles = data;
      });
  }

  applyDirectorFilter(): void {
    if (!this.directorFilter) return;

    this.articlesService
      .getArticlesByDirector(this.directorFilter)
      .subscribe((data: any) => {
        this.articles = data.docs;
      });
  }

  applyGenreFilter(): void {
    if (!this.genreFilter) return;
    this.articlesService
      .getArticlesByGenre(this.genreFilter)
      .subscribe((data: any) => {
        this.articles = data.docs;
      });
  }

  applyTypeFilter(): void {
    if (!this.typeFilter) return;

    this.articlesService
      .getArticlesByType(this.typeFilter)
      .subscribe((data: any) => {
        console.log('Risposta TYPE:', data);
        this.articles = Array.isArray(data)
          ? data
          : data.docs || data.mostRead || [];
      });
  }

  // TODO: da tipizzare
  getTopArticles(limit: number = 5): void {
    this.articlesService.getTopArticles(limit).subscribe((data: any) => {
      this.articles = data.mostRead;
    });
  }

  voteArticle(articleId: string, voteValue: number): void {
    this.articlesService.voteArticle(articleId, voteValue).subscribe({
      next: () => {
        // Aggiorna i dati locali
        const article = this.articles.find((a) => a.id === articleId);
        if (article) {
          article.votes = (article.votes || 0) + voteValue;
        }
      },
      error: (err) => console.error('Errore nel voto:', err),
    });
  }

  incrementView(articleId: string): void {
    this.articlesService.incrementView(articleId).subscribe({
      next: () => {
        // Aggiorna i dati locali
        const article = this.articles.find((a) => a.id === articleId);
        if (article) {
          article.views = (article.views || 0) + 1;
        }
      },
      error: (err) =>
        console.error("Errore nell'incremento visualizzazioni:", err),
    });
  }

  resetFilters(): void {
    this.actorFilter = '';
    this.directorFilter = '';
    this.genreFilter = '';
    this.typeFilter = '';
    this.loadAllArticles();
  }
}
