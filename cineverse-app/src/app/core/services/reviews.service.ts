import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieReview } from '../model/interfaces';

const API_URL = 'http://localhost:3000/api/review';

@Injectable({
  providedIn: 'root',
})
export class ReviewsService {
  constructor(private http: HttpClient) {}

  // Tutte le recensioni
  getAllReviews(): Observable<any> {
    return this.http.get<any>(API_URL);
  }

  // Filtra per attore
  getReviewsByActor(actor: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('actor', actor);
    return this.http.get<MovieReview[]>(`${API_URL}/byActor`, { params });
  }

  // Filtra per scrittore
  getReviewsByWriter(writerId: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('writerId', writerId);
    return this.http.get<MovieReview[]>(`${API_URL}/byWriter`, { params });
  }

  // Filtra per titolo
  getReviewsByTitle(title: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('title', title);
    return this.http.get<MovieReview[]>(`${API_URL}/byTitle`, { params });
  }

  // Filtra per genere
  getReviewsByGenre(genre: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('genre', genre);
    return this.http.get<MovieReview[]>(`${API_URL}/byGenre`, { params });
  }

  // Filtra per anno
  getReviewsByYear(year: number): Observable<MovieReview[]> {
    const params = new HttpParams().set('year', year.toString());
    return this.http.get<MovieReview[]>(`${API_URL}/byYear`, { params });
  }

  // Voto anonimo
  voteReview(id: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('id', id);
    return this.http.post<MovieReview[]>(`${API_URL}/vote`, {}, { params });
  }

  // Incrementa visualizzazioni
  incrementView(id: string): Observable<MovieReview[]> {
    const params = new HttpParams().set('id', id);
    return this.http.post<MovieReview[]>(`${API_URL}/view`, {}, { params });
  }

  // Top recensioni
  getTopReviews(limit: number = 5): Observable<MovieReview[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<MovieReview[]>(`${API_URL}/top`, { params });
  }
}
