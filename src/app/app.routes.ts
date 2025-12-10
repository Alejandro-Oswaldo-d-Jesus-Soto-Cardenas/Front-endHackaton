import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NuevaNoticiaComponent } from './pages/nueva-noticia/nueva-noticia.component';
import { CorresponsalesComponent } from './pages/corresponsales/corresponsales.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'nueva-noticia', component: NuevaNoticiaComponent },
  { path: 'corresponsales', component: CorresponsalesComponent },
  { path: '**', redirectTo: '' }
];