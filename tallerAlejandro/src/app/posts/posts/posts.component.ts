import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common'; // Necesario para *ngIf y pipes
import { DataService } from '../../services/data.service';
import { Post } from '../../interfaces/post';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, TitleCasePipe], // Importamos CommonModule y TitleCasePipe
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css']
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  // Inyectamos el servicio de datos
  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.loadPosts();
  }

  /**
   * Carga la lista de publicaciones desde el DataService.
   */
  loadPosts(): void {
    this.isLoading = true;
    this.error = null;

    this.dataService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al obtener publicaciones:', err);
        this.error = 'No se pudieron cargar las publicaciones. Intente de nuevo más tarde.';
        this.isLoading = false;
      }
    });
  }
}