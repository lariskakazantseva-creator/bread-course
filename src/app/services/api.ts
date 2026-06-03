import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Модель ответа от API 
export interface ApiPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Модель для отображения в компоненте 
export interface BreadItem {
  id: string;
  name: string;
  description: string;
  price: number;
  country: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  
  constructor(private http: HttpClient) { }
  
  // получить все посты (GET)(превращаем в рецепт хлеба)
  getAllBreads(): Observable<BreadItem[]> {
    return this.http.get<ApiPost[]>(this.apiUrl).pipe(
      map((posts: ApiPost[]) => {
        // Преобразуем posts в наши BreadItem
        return posts.slice(0, 10).map((post: ApiPost) => ({
          id: post.id.toString(),
          name: post.title.substring(0, 30),  // название из title
          description: post.body,              // описание из body
          price: Math.floor(Math.random() * 500) + 100, // случайная цена от 100 до 600
          country: this.getRandomCountry(),    // случайная страна
          imageUrl: ''
        }));
      })
    );
  }

  addBread(bread: Omit<BreadItem, 'id'>): Observable<any> {
    const requestBody = {
      title: bread.name,
      body: bread.description,
      userId: 1
    };
    return this.http.post(this.apiUrl, requestBody);
  }

  deleteBread(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
  // Вспомогательный метод для случайной страны
  private getRandomCountry(): string {
    const countries = ['Франция', 'Италия', 'Германия', 'США', 'Россия', 'Испания', 'Греция', 'Турция'];
    return countries[Math.floor(Math.random() * countries.length)];
  }
}