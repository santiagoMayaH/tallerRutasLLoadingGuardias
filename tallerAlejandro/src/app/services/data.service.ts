import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user'; 
import { Post } from '../interfaces/post'; 

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private usersUrl = 'https://jsonplaceholder.typicode.com/users';
  private postsUrl = 'https://jsonplaceholder.typicode.com/posts';

  // Inyectamos HttpClient para hacer las petiiones
  constructor(private http: HttpClient) { }

  /**
   * Obtiene la lista de usuarios desde la API.
   * @returns Un Observable que emite un array e objetos User.
   */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.usersUrl);
  }

  /**
   * Obtiene la lista de publicaciones desde la APi
   * @returns Un Observable que emite un array de objetos Post.
   */
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.postsUrl);
  }
}