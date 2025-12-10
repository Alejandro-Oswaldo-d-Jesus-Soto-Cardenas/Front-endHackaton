import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NoticiaService } from '../../services/noticia.service';
import { Noticia } from '../../models/noticia.model';
import { AppEventsService } from '../../services/app-events.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  noticias: Noticia[] = [];
  loading = true;
  error: string | null = null;

  private eventsSub?: Subscription;

  constructor(private noticiaService: NoticiaService, private events: AppEventsService) {}

  ngOnInit(): void {
    this.cargarNoticias();
    // subscribir a eventos para actualizaciones en tiempo real
    this.eventsSub = this.events.on().subscribe(ev => {
      if (ev.type === 'noticia:created' && ev.payload) {
        // insertar la noticia creada al inicio de la lista
        const created = ev.payload as Noticia;
        // si tenemos paginado con content, insertar directamente en el arreglo
        this.noticias.unshift(created);
        // opcional: recortar a 10
        if (this.noticias.length > 10) this.noticias.pop();
      }
    });
  }

  ngOnDestroy(): void {
    this.eventsSub?.unsubscribe();
  }

  cargarNoticias(): void {
    this.loading = true;
    this.error = null;
    this.noticiaService.obtenerNoticiasPublicadas(0, 10).subscribe({
      next: (data: any) => {
        if (Array.isArray(data)) {
          this.noticias = data;
        } else if (data && data.content) {
          this.noticias = data.content;
        } else {
          this.noticias = [];
        }
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar noticias:', err);
        this.error = 'Error al cargar las noticias';
        this.loading = false;
      }
    });
  }

  eliminarNoticia(idNoticia: number): void {
    const noticia = this.noticias.find(n => n.id_noticia === idNoticia);
    if (noticia && !noticia.status) {
      alert('No se puede eliminar una noticia inactiva. Actívala primero.');
      return;
    }

    if (confirm('¿Estás seguro de que deseas eliminar esta noticia?')) {
      // El backend expone desactivar/activar en lugar de DELETE
      this.noticiaService.desactivarNoticia(idNoticia).subscribe({
        next: () => {
          this.cargarNoticias();
        },
        error: (err: any) => {
          console.error('Error al desactivar noticia:', err);
          alert('Error al eliminar/desactivar la noticia');
        }
      });
    }
  }

  activarNoticia(idNoticia: number): void {
    const noticia = this.noticias.find(n => n.id_noticia === idNoticia);
    if (noticia && noticia.status) {
      alert('La noticia ya está activa.');
      return;
    }

    if (confirm('¿Deseas activar esta noticia?')) {
      this.noticiaService.activarNoticia(idNoticia).subscribe({
        next: () => {
          this.cargarNoticias();
        },
        error: (err: any) => {
          console.error('Error al activar noticia:', err);
          alert('Error al activar la noticia');
        }
      });
    }
  }
}