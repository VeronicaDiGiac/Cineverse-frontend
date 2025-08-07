import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Article } from '../model/interfaces';

const API_URL = 'http://localhost:3000/api/articles';

@Injectable({
  providedIn: 'root',
})
export class ArticlesService {
  constructor(private http: HttpClient) {}

  getAllArticles(): Observable<Article[]> {
    return this.http.get<Article[]>(API_URL);
  }

  getArticlesByActor(actorName: string): Observable<Article[]> {
    const params = new HttpParams().set('actorName', actorName);
    return this.http.get<Article[]>(`${API_URL}/byActor`, { params });
  }

  getArticlesByDirector(director: string): Observable<Article[]> {
    const params = new HttpParams().set('director', director);
    return this.http.get<Article[]>(`${API_URL}/byDirector`, { params });
  }

  getArticlesByGenre(genre: string): Observable<Article[]> {
    const params = new HttpParams().set('genre', genre);
    return this.http.get<Article[]>(`${API_URL}/byGenre`, { params });
  }

  getArticlesByType(type: string): Observable<Article[]> {
    const params = new HttpParams().set('type', type);
    return this.http.get<Article[]>(`${API_URL}/byType`, { params });
  }

  voteArticle(id: string, voteValue: number): Observable<Article[]> {
    return this.http.post<Article[]>(`${API_URL}/vote`, { id, voteValue });
  }

  incrementView(id: string): Observable<Article[]> {
    const params = new HttpParams().set('id', id);
    return this.http.post<Article[]>(`${API_URL}/view`, {}, { params });
  }

  getTopArticles(limit: number = 5): Observable<Article[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<Article[]>(`${API_URL}/top`, { params });
  }
}
