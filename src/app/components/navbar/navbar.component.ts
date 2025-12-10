import { Component } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, RouterLink, CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-gradient">
      <div class="container-fluid">
        <!-- Logo/Brand -->
        <a class="navbar-brand fw-bold" [routerLink]="'/'">
          <span style="font-size: 1.5rem;">📰</span> Diario Ciudadano
        </a>

        <!-- Toggle Button -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu Items -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" [routerLink]="'/'">
                📰 Noticias
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" [routerLink]="'/corresponsales'">
                👥 Corresponsales
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link btn btn-warning ms-2 px-3" [routerLink]="'/nueva-noticia'">
                ✏️ Publicar
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .bg-gradient {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .navbar-brand {
      font-size: 1.3rem;
      color: white !important;
    }

    .nav-link {
      color: rgba(255, 255, 255, 0.9) !important;
      transition: color 0.3s ease;
    }

    .nav-link:hover {
      color: white !important;
    }

    .btn-warning {
      background-color: #ffc107 !important;
      color: #333 !important;
      font-weight: 600;
      transition: transform 0.2s ease;
    }

    .btn-warning:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
  `]
})
export class NavbarComponent { }
